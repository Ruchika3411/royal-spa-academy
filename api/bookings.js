import { applySecurityHeaders } from './_lib/security.js';
import { getAuthenticatedAdmin } from './_lib/auth.js';
import { getDatabase } from './_lib/db.js';

export default async function handler(req, res) {
  applySecurityHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Strictly block unauthenticated access to customer booking/order records
  const session = getAuthenticatedAdmin(req);
  if (!session) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required to access order records.',
    });
  }

  const { db, connected } = await getDatabase();
  if (!connected || !db) {
    return res.status(200).json({ success: true, count: 0, bookings: [] });
  }

  const orders = await db.collection('orders').find({}).sort({ createdAt: -1 }).limit(200).toArray();
  return res.status(200).json({ success: true, count: orders.length, bookings: orders });
}
