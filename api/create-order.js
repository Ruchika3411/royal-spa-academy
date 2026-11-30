import Razorpay from 'razorpay';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { amount, currency = 'INR', receipt, notes } = req.body || {};
  const keyId = process.env.RAZORPAY_KEY_ID || 'rzp_test_samplekey123';
  const keySecret = process.env.RAZORPAY_KEY_SECRET || 'sample_secret_key_456';
  const isCustomKey = Boolean(process.env.RAZORPAY_KEY_ID && !process.env.RAZORPAY_KEY_ID.includes('samplekey'));

  const amountInPaise = Math.round(Number(amount || 199) * 100);
  const orderReceipt = receipt || `rcpt_${Date.now()}`;

  if (isCustomKey) {
    try {
      const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
      const order = await razorpay.orders.create({
        amount: amountInPaise,
        currency,
        receipt: orderReceipt,
        notes: notes || {},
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
      return res.status(500).json({ error: err.message || 'Failed to create order' });
    }
  }

  // Simulation fallback if custom keys are not configured yet
  const simulatedOrderId = `order_sim_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  return res.status(200).json({
    success: true,
    isSimulated: true,
    orderId: simulatedOrderId,
    amount: amountInPaise,
    currency,
    keyId,
    notes: notes || {},
  });
}
