import { MongoClient } from 'mongodb';

let cachedClient = null;
let cachedDb = null;

/**
 * Connects to MongoDB Atlas (cached across serverless invocations).
 * Returns { db: null, connected: false } cleanly if MONGODB_URI is not set.
 */
export async function getDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('<username>') || uri.includes('your_mongodb_uri')) {
    return { db: null, connected: false, reason: 'MONGODB_URI environment variable is not configured yet.' };
  }

  if (cachedDb && cachedClient) {
    return { db: cachedDb, connected: true, reason: 'Connected (Cached)' };
  }

  try {
    const client = new MongoClient(uri, {
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 5000,
    });
    await client.connect();
    const dbName = process.env.MONGODB_DB_NAME || 'royal_spa_academy';
    const db = client.db(dbName);
    cachedClient = client;
    cachedDb = db;
    return { db, connected: true, reason: 'Connected' };
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    return { db: null, connected: false, reason: err.message };
  }
}

export async function saveOrderCreated(orderRecord) {
  const { db } = await getDatabase();
  if (!db) return false;
  try {
    await db.collection('orders').updateOne(
      { orderId: orderRecord.orderId },
      {
        $setOnInsert: {
          ...orderRecord,
          createdAt: new Date(),
        },
        $set: {
          updatedAt: new Date(),
        },
      },
      { upsert: true }
    );
    return true;
  } catch (err) {
    console.error('Failed to save created order:', err.message);
    return false;
  }
}

export async function markOrderPaid({ orderId, paymentId, signatureVerified, source, customerDetails, bookingRecord }) {
  const { db } = await getDatabase();
  if (!db) return false;
  try {
    await db.collection('orders').updateOne(
      { orderId },
      {
        $set: {
          paymentId,
          status: 'CONFIRMED',
          paymentStatus: 'PAID',
          signatureVerified: Boolean(signatureVerified),
          verificationSource: source || 'checkout',
          verifiedAt: new Date(),
          updatedAt: new Date(),
          ...(customerDetails ? customerDetails : {}),
          ...(bookingRecord ? { bookingId: bookingRecord.id } : {}),
        },
        $setOnInsert: {
          orderId,
          serviceName: bookingRecord?.serviceName || 'Professional Massage Career & Client Guide (E-Book)',
          amount: bookingRecord?.amount || 199,
          currency: 'INR',
          createdAt: new Date(),
        },
      },
      { upsert: true }
    );
    return true;
  } catch (err) {
    console.error('Failed to mark order paid:', err.message);
    return false;
  }
}

export async function markOrderFailed({ orderId, paymentId, errorReason }) {
  const { db } = await getDatabase();
  if (!db) return false;
  try {
    await db.collection('orders').updateOne(
      { orderId },
      {
        $set: {
          paymentId: paymentId || '',
          paymentStatus: 'FAILED',
          status: 'FAILED',
          errorReason: errorReason || 'Payment failed',
          updatedAt: new Date(),
        },
      }
    );
    return true;
  } catch (err) {
    console.error('Failed to mark order failed:', err.message);
    return false;
  }
}

export async function logWebhookEvent(eventRecord) {
  const { db } = await getDatabase();
  if (!db) return false;
  try {
    await db.collection('webhook_events').insertOne({
      ...eventRecord,
      receivedAt: new Date(),
    });
    return true;
  } catch (err) {
    console.error('Failed to log webhook event:', err.message);
    return false;
  }
}

export async function logSecurityEvent(eventRecord) {
  const { db } = await getDatabase();
  if (!db) return false;
  try {
    await db.collection('security_logs').insertOne({
      ...eventRecord,
      timestamp: new Date(),
    });
    return true;
  } catch (err) {
    console.error('Failed to log security event:', err.message);
    return false;
  }
}

export async function getSiteSettings() {
  const envDefaults = {
    metaPixelId: (process.env.META_PIXEL_ID || '').trim(),
    metaPixelEnabled: Boolean(process.env.META_PIXEL_ID),
    metaPixelHeading: 'Meta Pixel & Ads Tracking',
  };

  const { db } = await getDatabase();
  if (!db) return envDefaults;

  try {
    const doc = await db.collection('settings').findOne({ _id: 'site_config' });
    if (!doc) return envDefaults;
    return {
      metaPixelId: doc.metaPixelId !== undefined ? doc.metaPixelId : envDefaults.metaPixelId,
      metaPixelEnabled: doc.metaPixelEnabled !== undefined ? Boolean(doc.metaPixelEnabled) : envDefaults.metaPixelEnabled,
      metaPixelHeading: doc.metaPixelHeading || envDefaults.metaPixelHeading,
      updatedAt: doc.updatedAt || null,
    };
  } catch (err) {
    console.error('Failed to read site settings:', err.message);
    return envDefaults;
  }
}

export async function saveSiteSettings(patch) {
  const { db, connected, reason } = await getDatabase();
  if (!connected || !db) {
    return { saved: false, reason: reason || 'Database not connected' };
  }

  try {
    await db.collection('settings').updateOne(
      { _id: 'site_config' },
      {
        $set: {
          ...patch,
          updatedAt: new Date(),
        },
      },
      { upsert: true }
    );
    return { saved: true };
  } catch (err) {
    console.error('Failed to save site settings:', err.message);
    return { saved: false, reason: err.message };
  }
}
