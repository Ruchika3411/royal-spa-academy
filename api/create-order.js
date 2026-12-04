import Razorpay from 'razorpay';
import { applySecurityHeaders, getClientIp, isRateLimited, sanitizeText } from './_lib/security.js';
import { saveOrderCreated } from './_lib/db.js';

const BASE_EBOOK_PRICE_INR = 199;
const PROMO_DISCOUNTS = {
  ROYAL10: 10,
};

export default async function handler(req, res) {
  applySecurityHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  if (process.env.SITE_PAUSED === 'true') {
    return res.status(503).json({
      success: false,
      error: 'Checkout is temporarily paused for scheduled maintenance.',
    });
  }

  const ip = getClientIp(req);
  if (isRateLimited(`create_order_${ip}`, 25, 10 * 60 * 1000)) {
    return res.status(429).json({ success: false, error: 'Too many requests. Please wait a moment.' });
  }

  const { promoCode, notes, receipt } = req.body || {};

  // Server-side price enforcement (prevents client-side price tampering)
  const normalizedPromo = sanitizeText(promoCode, 20).toUpperCase();
  const discountPct = PROMO_DISCOUNTS[normalizedPromo] || 0;
  const finalPriceInr = BASE_EBOOK_PRICE_INR - Math.round((BASE_EBOOK_PRICE_INR * discountPct) / 100);
  const amountInPaise = finalPriceInr * 100;

  const customerName = sanitizeText(notes?.customerName, 80) || 'Student';
  const customerPhone = sanitizeText(notes?.customerPhone, 25);
  const customerEmail = sanitizeText(notes?.customerEmail, 100);
  const serviceName = 'Professional Massage Career & Client Guide (E-Book)';
  const orderReceipt = sanitizeText(receipt, 40) || `rcpt_${Date.now()}`;

  const keyId = process.env.RAZORPAY_KEY_ID || 'rzp_test_samplekey123';
  const keySecret = process.env.RAZORPAY_KEY_SECRET || 'sample_secret_key_456';
  const isCustomKey = Boolean(
    process.env.RAZORPAY_KEY_ID && !process.env.RAZORPAY_KEY_ID.includes('samplekey')
  );

  if (isCustomKey) {
    try {
      const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
      const order = await razorpay.orders.create({
        amount: amountInPaise,
        currency: 'INR',
        receipt: orderReceipt,
        notes: {
          serviceName,
          customerName,
          customerPhone,
          customerEmail,
          promoApplied: discountPct > 0 ? normalizedPromo : 'NONE',
        },
      });

      await saveOrderCreated({
        orderId: order.id,
        receipt: orderReceipt,
        serviceName,
        amount: finalPriceInr,
        currency: 'INR',
        customerName,
        customerPhone,
        customerEmail,
        promoCode: discountPct > 0 ? normalizedPromo : '',
        status: 'PENDING',
        paymentStatus: 'CREATED',
        mode: keyId.startsWith('rzp_live_') ? 'LIVE' : 'TEST',
      });

      return res.status(200).json({
        success: true,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId,
      });
    } catch (err) {
      console.error('Razorpay order creation error:', err);
      return res.status(500).json({ success: false, error: err.message || 'Failed to create order' });
    }
  }

  // Simulation fallback if custom Razorpay keys are not configured
  const simulatedOrderId = `order_sim_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  await saveOrderCreated({
    orderId: simulatedOrderId,
    receipt: orderReceipt,
    serviceName,
    amount: finalPriceInr,
    currency: 'INR',
    customerName,
    customerPhone,
    customerEmail,
    status: 'PENDING',
    paymentStatus: 'SIMULATED_CREATED',
    mode: 'SIMULATION',
  });

  return res.status(200).json({
    success: true,
    isSimulated: true,
    orderId: simulatedOrderId,
    amount: amountInPaise,
    currency: 'INR',
    keyId,
  });
}
