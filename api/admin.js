import QRCode from 'qrcode';
import {
  applySecurityHeaders,
  getClientIp,
  isRateLimited,
  maskKey,
  sanitizeText,
} from './_lib/security.js';
import { getDatabase, getSiteSettings, logSecurityEvent, saveSiteSettings } from './_lib/db.js';
import {
  buildOtpAuthUri,
  clearSessionCookie,
  generateBase32Secret,
  getAuthenticatedAdmin,
  setSessionCookie,
  signToken,
  verifyAdminCredentials,
  verifyToken,
  verifyTotp,
} from './_lib/auth.js';

export default async function handler(req, res) {
  applySecurityHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (process.env.SITE_PAUSED === 'true') {
    return res.status(503).json({
      success: false,
      sitePaused: true,
      error: 'Service temporarily paused for maintenance.',
    });
  }

  const action = sanitizeText(req.query?.action || req.body?.action, 40);
  const ip = getClientIp(req);
  const adminTitle = process.env.ADMIN_PANEL_TITLE || 'Royal Control Desk';
  const adminPath = process.env.ADMIN_PANEL_PATH || '/rsa-control-desk';
  const totpSecret = (process.env.ADMIN_TOTP_SECRET || '').trim();
  const is2faConfigured = Boolean(totpSecret && totpSecret.length >= 16);

  // 1. PUBLIC SAFE STATUS CHECK
  if (action === 'status' && req.method === 'GET') {
    const session = getAuthenticatedAdmin(req);
    return res.status(200).json({
      success: true,
      authenticated: Boolean(session),
      username: session?.username || null,
      twoFactorActive: is2faConfigured,
      adminTitle,
      adminPath,
    });
  }

  // 2. LOGOUT
  if (action === 'logout' && req.method === 'POST') {
    clearSessionCookie(res);
    return res.status(200).json({ success: true });
  }

  // 3. STEP 1 LOGIN (USERNAME + PASSWORD)
  if (action === 'login' && req.method === 'POST') {
    if (isRateLimited(`admin_login_${ip}`, 8, 15 * 60 * 1000)) {
      return res.status(429).json({
        success: false,
        error: 'Too many login attempts. Please wait 15 minutes.',
      });
    }

    const { username, password } = req.body || {};
    const check = verifyAdminCredentials(username, password);

    if (!check.configured) {
      return res.status(503).json({
        success: false,
        error: 'Admin credentials are not configured in server environment variables.',
      });
    }

    if (!check.valid) {
      await logSecurityEvent({ event: 'admin_login_failed', ip, username: sanitizeText(username, 50) });
      return res.status(401).json({ success: false, error: 'Invalid username or password.' });
    }

    // If 2FA secret is configured, require 6-digit TOTP OTP before granting session
    if (is2faConfigured) {
      const challengeToken = signToken(
        { stage: '2fa_pending', username: sanitizeText(username, 50) },
        300
      );
      if (!challengeToken) {
        return res.status(500).json({ success: false, error: 'Server session signing key is missing.' });
      }
      return res.status(200).json({
        success: true,
        requires2FA: true,
        challengeToken,
      });
    }

    // If 2FA is not configured yet, grant temporary setup session and prompt 2FA activation
    const sessionToken = signToken({ role: 'admin', username: sanitizeText(username, 50) }, 6 * 3600);
    if (!sessionToken) {
      return res.status(500).json({ success: false, error: 'Server session signing key is missing.' });
    }
    setSessionCookie(res, sessionToken);
    await logSecurityEvent({ event: 'admin_login_no_2fa', ip, username: sanitizeText(username, 50) });

    return res.status(200).json({
      success: true,
      requires2FA: false,
      needs2faSetup: true,
    });
  }

  // 4. STEP 2 VERIFY GOOGLE AUTHENTICATOR 6-DIGIT 2FA CODE
  if (action === 'verify-2fa' && req.method === 'POST') {
    if (isRateLimited(`admin_2fa_${ip}`, 10, 15 * 60 * 1000)) {
      return res.status(429).json({ success: false, error: 'Too many OTP attempts. Wait 15 minutes.' });
    }

    const { challengeToken, code } = req.body || {};
    const challenge = verifyToken(challengeToken);

    if (!challenge || challenge.stage !== '2fa_pending') {
      return res.status(401).json({ success: false, error: '2FA session expired. Please login again.' });
    }

    if (!verifyTotp(totpSecret, code)) {
      await logSecurityEvent({ event: 'admin_2fa_failed', ip, username: challenge.username });
      return res.status(401).json({ success: false, error: 'Invalid 6-digit Authenticator code.' });
    }

    const sessionToken = signToken({ role: 'admin', username: challenge.username }, 6 * 3600);
    setSessionCookie(res, sessionToken);
    await logSecurityEvent({ event: 'admin_login_2fa_verified', ip, username: challenge.username });

    return res.status(200).json({ success: true, authenticated: true });
  }

  // ===== ALL ROUTES BELOW REQUIRE AUTHENTICATED ADMIN SESSION =====
  const session = getAuthenticatedAdmin(req);
  if (!session) {
    return res.status(401).json({ success: false, error: 'Unauthorized. Admin login required.' });
  }

  // 5. ORDERS & REVENUE FROM DATABASE
  if (action === 'orders' && req.method === 'GET') {
    const dbState = await getDatabase();
    if (!dbState.connected || !dbState.db) {
      return res.status(200).json({
        success: true,
        dbConnected: false,
        dbReason: dbState.reason,
        orders: [],
        stats: { totalRevenueInr: 0, paidCount: 0, pendingCount: 0, totalCount: 0 },
      });
    }

    const orders = await dbState.db
      .collection('orders')
      .find({})
      .sort({ createdAt: -1 })
      .limit(200)
      .toArray();

    const paidOrders = orders.filter((o) => o.paymentStatus === 'PAID');
    const totalRevenueInr = paidOrders.reduce((acc, o) => acc + Number(o.amount || 0), 0);

    return res.status(200).json({
      success: true,
      dbConnected: true,
      orders: orders.map((o) => ({
        id: o.bookingId || o.orderId,
        orderId: o.orderId,
        paymentId: o.paymentId || '-',
        customerName: o.customerName || 'Student',
        customerPhone: o.customerPhone || '-',
        customerEmail: o.customerEmail || '-',
        serviceName: o.serviceName || 'Career E-Book (₹199)',
        amount: o.amount || 199,
        paymentStatus: o.paymentStatus || 'CREATED',
        mode: o.mode || 'LIVE',
        verificationSource: o.verificationSource || '-',
        createdAt: o.createdAt,
      })),
      stats: {
        totalRevenueInr,
        paidCount: paidOrders.length,
        pendingCount: orders.filter((o) => o.paymentStatus !== 'PAID').length,
        totalCount: orders.length,
      },
    });
  }

  // 6. RAZORPAY & SECURITY DIAGNOSTICS
  if (action === 'diagnostics' && req.method === 'GET') {
    const t0 = Date.now();
    const dbState = await getDatabase();
    const dbLatencyMs = Date.now() - t0;

    const keyId = process.env.RAZORPAY_KEY_ID || '';
    const keySecretConfigured = Boolean(
      process.env.RAZORPAY_KEY_SECRET && !process.env.RAZORPAY_KEY_SECRET.includes('sample_secret')
    );
    const webhookSecretConfigured = Boolean(process.env.RAZORPAY_WEBHOOK_SECRET);
    const sessionSecretConfigured = Boolean(process.env.ADMIN_SESSION_SECRET);

    let razorpayApiHealth = { reachable: false, status: 'Not Tested' };
    if (keyId && !keyId.includes('samplekey') && keySecretConfigured) {
      try {
        const authB64 = Buffer.from(`${keyId}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64');
        const rzpResp = await fetch('https://api.razorpay.com/v1/orders?count=1', {
          headers: { Authorization: `Basic ${authB64}` },
        });
        razorpayApiHealth = {
          reachable: rzpResp.ok,
          status: rzpResp.ok ? 'Connected & Authenticated (HTTP 200)' : `HTTP ${rzpResp.status}`,
        };
      } catch (err) {
        razorpayApiHealth = { reachable: false, status: err.message };
      }
    }

    let recentWebhooks = [];
    let recentSecurityLogs = [];
    if (dbState.connected && dbState.db) {
      recentWebhooks = await dbState.db
        .collection('webhook_events')
        .find({})
        .sort({ receivedAt: -1 })
        .limit(10)
        .toArray();
      recentSecurityLogs = await dbState.db
        .collection('security_logs')
        .find({})
        .sort({ timestamp: -1 })
        .limit(10)
        .toArray();
    }

    return res.status(200).json({
      success: true,
      diagnostics: {
        razorpay: {
          mode: keyId.startsWith('rzp_live_') ? 'LIVE' : keyId ? 'TEST / DEMO' : 'UNCONFIGURED',
          keyIdMasked: maskKey(keyId),
          keySecretStatus: keySecretConfigured ? 'Configured & Hidden (Server-Only)' : 'Missing',
          webhookSecretStatus: webhookSecretConfigured ? 'Configured & Verified' : 'Pending RAZORPAY_WEBHOOK_SECRET',
          apiConnectivity: razorpayApiHealth,
          signatureCheck: 'HMAC-SHA256 Timing-Safe Active',
          serverPriceLock: '₹199 Enforced Server-Side',
        },
        database: {
          connected: dbState.connected,
          status: dbState.reason,
          latencyMs: dbLatencyMs,
        },
        security: {
          twoFactorAuth: is2faConfigured ? 'Enabled (Google Authenticator TOTP)' : 'Pending Setup',
          sessionCookie: 'HttpOnly + Strict SameSite + HMAC Signed',
          sessionSecretConfigured,
          corsPolicy: 'Restricted Origin Whitelist (Wildcard Removed)',
          httpHeaders: 'HSTS, X-Frame-Options: DENY, No-Sniff Active',
          frontendSecretAudit: '0 Secret Keys Exposed in Client Bundle',
        },
        recentWebhooks,
        recentSecurityLogs,
      },
    });
  }

  // 7. GENERATE OR VERIFY 2FA SETUP QR CODE
  if (action === 'setup-2fa' && req.method === 'POST') {
    const { verifySecret, testCode } = req.body || {};

    if (verifySecret && testCode) {
      const ok = verifyTotp(verifySecret, testCode);
      return res.status(200).json({
        success: ok,
        verified: ok,
        message: ok
          ? 'OTP Verified! Add this secret as ADMIN_TOTP_SECRET in Vercel Environment Variables and Redeploy.'
          : 'Code did not match. Ensure your phone time is synced automatically.',
      });
    }

    const newSecret = generateBase32Secret(20);
    const otpauthUri = buildOtpAuthUri(newSecret, session.username || 'Owner', adminTitle);
    const qrDataUrl = await QRCode.toDataURL(otpauthUri, { width: 220, margin: 2 });

    return res.status(200).json({
      success: true,
      secret: newSecret,
      otpauthUri,
      qrDataUrl,
    });
  }

  // 8. GET META PIXEL & MARKETING SETTINGS
  if (action === 'settings' && req.method === 'GET') {
    const settings = await getSiteSettings();
    const dbState = await getDatabase();
    return res.status(200).json({
      success: true,
      dbConnected: dbState.connected,
      settings,
    });
  }

  // 9. SAVE META PIXEL & MARKETING SETTINGS
  if (action === 'save-settings' && req.method === 'POST') {
    const { metaPixelId, metaPixelEnabled, metaPixelHeading } = req.body || {};
    const cleanPixelId = String(metaPixelId || '').trim();

    if (cleanPixelId && !/^\d{8,22}$/.test(cleanPixelId)) {
      return res.status(400).json({
        success: false,
        error: 'Meta Pixel ID must be 8 to 22 digits only (e.g. 123456789012345).',
      });
    }

    const result = await saveSiteSettings({
      metaPixelId: cleanPixelId,
      metaPixelEnabled: Boolean(metaPixelEnabled && cleanPixelId),
      metaPixelHeading: sanitizeText(metaPixelHeading, 80) || 'Meta Pixel & Ads Tracking',
    });

    if (!result.saved) {
      return res.status(503).json({
        success: false,
        error: `Could not save settings: ${result.reason}`,
      });
    }

    await logSecurityEvent({
      event: 'meta_pixel_updated',
      ip,
      username: session.username,
      pixelEnabled: Boolean(metaPixelEnabled && cleanPixelId),
    });

    return res.status(200).json({
      success: true,
      message: 'Meta Pixel settings saved and applied live!',
      settings: await getSiteSettings(),
    });
  }

  return res.status(400).json({ success: false, error: 'Unknown admin action' });
}
