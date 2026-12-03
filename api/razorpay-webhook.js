import crypto from 'crypto';
import { applySecurityHeaders, timingSafeEqualStr } from './_lib/security.js';
import { logWebhookEvent, markOrderFailed, markOrderPaid } from './_lib/db.js';

export const config = {
  api: {
    bodyParser: false,
  },
};

async function readRawBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

export default async function handler(req, res) {
  applySecurityHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || '';
  if (!webhookSecret) {
    return res.status(503).json({
      success: false,
      error: 'RAZORPAY_WEBHOOK_SECRET is not configured.',
    });
  }

  const rawBody = await readRawBody(req);
  const signature = req.headers['x-razorpay-signature'];

  if (!signature || typeof signature !== 'string') {
    return res.status(400).json({ success: false, error: 'Missing webhook signature header.' });
  }

  const expectedSignature = crypto
    .createHmac('sha256', webhookSecret)
    .update(rawBody)
    .digest('hex');

  if (!timingSafeEqualStr(expectedSignature, signature)) {
    await logWebhookEvent({
      event: 'signature_mismatch',
      verified: false,
    });
    return res.status(401).json({ success: false, error: 'Invalid webhook signature.' });
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return res.status(400).json({ success: false, error: 'Invalid JSON payload.' });
  }

  const eventName = payload?.event || 'unknown';
  const paymentEntity = payload?.payload?.payment?.entity;
  const orderEntity = payload?.payload?.order?.entity;

  const orderId = paymentEntity?.order_id || orderEntity?.id || '';
  const paymentId = paymentEntity?.id || '';

  await logWebhookEvent({
    event: eventName,
    orderId,
    paymentId,
    amountInr: paymentEntity?.amount ? Math.round(paymentEntity.amount / 100) : null,
    method: paymentEntity?.method || '',
    verified: true,
  });

  if ((eventName === 'payment.captured' || eventName === 'order.paid') && orderId) {
    await markOrderPaid({
      orderId,
      paymentId,
      signatureVerified: true,
      source: `webhook:${eventName}`,
      customerDetails: {
        customerEmail: paymentEntity?.email || '',
        customerPhone: paymentEntity?.contact || '',
        paymentMethod: paymentEntity?.method || '',
      },
    });
  } else if (eventName === 'payment.failed' && orderId) {
    await markOrderFailed({
      orderId,
      paymentId,
      errorReason: paymentEntity?.error_description || 'Payment failed',
    });
  }

  return res.status(200).json({ success: true, received: eventName });
}
