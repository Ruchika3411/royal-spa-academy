import crypto from 'crypto';
import { timingSafeEqualStr } from './security.js';

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const SESSION_COOKIE_NAME = 'rsa_admin_session';

/**
 * Generates a cryptographically random Base32 TOTP secret (compatible with Google Authenticator).
 */
export function generateBase32Secret(byteLength = 20) {
  const bytes = crypto.randomBytes(byteLength);
  let bits = 0;
  let value = 0;
  let output = '';

  for (let i = 0; i < bytes.length; i += 1) {
    value = (value << 8) | bytes[i];
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }
  return output;
}

function base32ToBuffer(base32) {
  const cleaned = String(base32 || '').toUpperCase().replace(/[^A-Z2-7]/g, '');
  let bits = 0;
  let value = 0;
  const output = [];

  for (let i = 0; i < cleaned.length; i += 1) {
    const idx = BASE32_ALPHABET.indexOf(cleaned[i]);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      output.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(output);
}

/**
 * Generates an RFC 6238 6-digit TOTP code for a given Base32 secret and counter.
 */
export function generateTotpCode(secretBase32, timeStepOffset = 0) {
  const key = base32ToBuffer(secretBase32);
  const counter = Math.floor(Date.now() / 1000 / 30) + timeStepOffset;
  const counterBuf = Buffer.alloc(8);
  counterBuf.writeUInt32BE(Math.floor(counter / 0x100000000), 0);
  counterBuf.writeUInt32BE(counter >>> 0, 4);

  const hmac = crypto.createHmac('sha1', key).update(counterBuf).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);

  const otp = binary % 1000000;
  return String(otp).padStart(6, '0');
}

/**
 * Verifies a 6-digit Google Authenticator TOTP code (+/- 1 time window = +/- 30s tolerance).
 */
export function verifyTotp(secretBase32, userCode) {
  const code = String(userCode || '').replace(/\s+/g, '');
  if (!/^\d{6}$/.test(code) || !secretBase32) return false;

  for (const offset of [-1, 0, 1]) {
    const expected = generateTotpCode(secretBase32, offset);
    if (timingSafeEqualStr(expected, code)) {
      return true;
    }
  }
  return false;
}

export function buildOtpAuthUri(secretBase32, accountLabel = 'Owner', issuer = 'Royal Spa Academy') {
  const encodedIssuer = encodeURIComponent(issuer);
  const encodedAccount = encodeURIComponent(accountLabel);
  return `otpauth://totp/${encodedIssuer}:${encodedAccount}?secret=${secretBase32}&issuer=${encodedIssuer}&algorithm=SHA1&digits=6&period=30`;
}

function getSigningKey() {
  // Derives signing key from ADMIN_SESSION_SECRET, JWT_SECRET, or RAZORPAY_KEY_SECRET
  const raw =
    process.env.ADMIN_SESSION_SECRET ||
    process.env.JWT_SECRET ||
    process.env.RAZORPAY_KEY_SECRET ||
    '';
  if (!raw || raw.includes('sample_secret')) return null;
  return crypto.createHash('sha256').update(`rsa_auth_${raw}`).digest();
}

export function signToken(payload, ttlSeconds = 3600) {
  const signingKey = getSigningKey();
  if (!signingKey) return null;

  const data = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(data), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', signingKey).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyToken(token) {
  const signingKey = getSigningKey();
  if (!signingKey || !token || typeof token !== 'string') return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', signingKey).update(encoded).digest('base64url');
  if (!timingSafeEqualStr(sig, expectedSig)) return null;

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function parseCookies(req) {
  const header = req.headers.cookie || '';
  const result = {};
  header.split(';').forEach((pair) => {
    const idx = pair.indexOf('=');
    if (idx > 0) {
      const k = pair.slice(0, idx).trim();
      const v = pair.slice(idx + 1).trim();
      result[k] = decodeURIComponent(v);
    }
  });
  return result;
}

export function setSessionCookie(res, token, maxAgeSeconds = 60 * 60 * 6) {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Strict',
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function clearSessionCookie(res) {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    'HttpOnly',
    'Path=/',
    'SameSite=Strict',
    'Max-Age=0',
  ];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function getAuthenticatedAdmin(req) {
  const cookies = parseCookies(req);
  const token = cookies[SESSION_COOKIE_NAME];
  const payload = verifyToken(token);
  if (!payload || payload.role !== 'admin') return null;
  return payload;
}

export function verifyAdminCredentials(username, password) {
  const expectedUser = (process.env.ADMIN_USERNAME || '').trim();
  const expectedPass = process.env.ADMIN_PASSWORD || '';
  const expectedHash = process.env.ADMIN_PASSWORD_HASH || '';

  if (!expectedUser || (!expectedPass && !expectedHash)) {
    return { configured: false, valid: false };
  }

  const userOk = timingSafeEqualStr((username || '').trim(), expectedUser);
  let passOk = false;

  if (expectedHash) {
    const inputHash = crypto.createHash('sha256').update(String(password || '')).digest('hex');
    passOk = timingSafeEqualStr(inputHash, expectedHash.trim().toLowerCase());
  } else {
    passOk = timingSafeEqualStr(String(password || ''), expectedPass);
  }

  return { configured: true, valid: userOk && passOk };
}
