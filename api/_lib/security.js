import crypto from 'crypto';

const DEFAULT_ALLOWED_ORIGINS = [
  'https://royal-spa-academy.vercel.app',
  'http://localhost:5173',
  'http://localhost:5000',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5000',
];

/**
 * Applies strict CORS and security headers based on allowed origin configuration.
 */
export function applySecurityHeaders(req, res) {
  const envOrigins = (process.env.ALLOWED_ORIGINS || process.env.ALLOWED_ORIGIN || '')
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  const allowedSet = new Set([...DEFAULT_ALLOWED_ORIGINS, ...envOrigins]);
  const origin = (req.headers.origin || '').replace(/\/+$/, '');

  // Allow same-origin requests (no Origin header) or explicitly whitelisted origins
  if (origin && (allowedSet.has(origin) || origin.endsWith('.vercel.app'))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  } else if (!origin) {
    res.setHeader('Access-Control-Allow-Origin', DEFAULT_ALLOWED_ORIGINS[0]);
  }

  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type, X-Requested-With, X-Razorpay-Signature'
  );
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
}

/**
 * Constant-time string comparison to prevent timing attacks on tokens/secrets.
 */
export function timingSafeEqualStr(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Strips HTML brackets and trims input length safely.
 */
export function sanitizeText(value, maxLen = 160) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

/**
 * Masks sensitive keys so only non-sensitive prefix/suffix is shown in diagnostics.
 */
export function maskKey(value) {
  if (!value || typeof value !== 'string') return 'Not Configured';
  if (value.length <= 8) return '********';
  return `${value.slice(0, 8)}****${value.slice(-4)}`;
}

// Lightweight per-instance rate limiter for brute-force protection
const rateLimitBuckets = new Map();

/**
 * Returns true if the caller exceeds maxAttempts within windowMs.
 */
export function isRateLimited(bucketKey, maxAttempts = 10, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const entry = rateLimitBuckets.get(bucketKey);

  if (!entry || now - entry.windowStart > windowMs) {
    rateLimitBuckets.set(bucketKey, { count: 1, windowStart: now });
    return false;
  }

  entry.count += 1;
  return entry.count > maxAttempts;
}

export function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}
