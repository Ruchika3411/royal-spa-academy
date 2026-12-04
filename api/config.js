import { applySecurityHeaders } from './_lib/security.js';
import { getSiteSettings } from './_lib/db.js';

export default async function handler(req, res) {
  applySecurityHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const keyId = process.env.RAZORPAY_KEY_ID || 'rzp_test_samplekey123';
  const isCustomKey = Boolean(
    process.env.RAZORPAY_KEY_ID && !process.env.RAZORPAY_KEY_ID.includes('samplekey')
  );
  const sitePaused = process.env.SITE_PAUSED === 'true';
  const settings = sitePaused ? { metaPixelId: '', metaPixelEnabled: false } : await getSiteSettings();

  res.status(200).json({
    keyId,
    isCustomKey,
    currency: 'INR',
    businessName: 'Royal Spa Academy',
    adminTitle: process.env.ADMIN_PANEL_TITLE || 'Royal Control Desk',
    adminPath: process.env.ADMIN_PANEL_PATH || '/rsa-control-desk',
    sitePaused,
    metaPixelId: settings.metaPixelEnabled ? settings.metaPixelId : '',
    metaPixelEnabled: Boolean(settings.metaPixelEnabled && settings.metaPixelId),
  });
}
