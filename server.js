/**
 * CoachPulse Dedicated Backend API Server (Node.js & Express)
 * Includes:
 * - Scrypt Password Hashing & Signed HS256 JWT Authentication
 * - Stripe Payment Intent Creation & Webhooks
 * - Trainer Marketplace, Bookings, Receipts, Community & Chat Sync API
 */

const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const STRIPE_SECRET = process.env.STRIPE_SECRET_KEY || 'sk_test_51MockKeyForDevelopmentOnly000000000000';
const STRIPE_PUBLISHABLE = process.env.STRIPE_PUBLISHABLE_KEY || 'pk_test_sample';
const JWT_SECRET = process.env.JWT_SECRET || 'coachpulse_dev_secret_change_in_prod';
const stripe = require('stripe')(STRIPE_SECRET);

const app = express();
const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'data.json');

// Middleware
app.use(cors());
app.use((req, res, next) => {
  if (req.originalUrl === '/api/checkout/webhook') {
    next();
  } else {
    express.json()(req, res, next);
  }
});
app.use(express.static(path.join(__dirname)));

// -------------------------------------------------------------------
// DATABASE HELPERS
// -------------------------------------------------------------------
function readDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
      return {
        users: parsed.users || [],
        trainers: parsed.trainers || [],
        bookings: parsed.bookings || [],
        receipts: parsed.receipts || [],
        community: parsed.community || [],
        chats: parsed.chats || {}
      };
    }
  } catch (err) {
    console.error("Database read error:", err);
  }
  return { users: [], trainers: [], bookings: [], receipts: [], community: [], chats: {} };
}

function writeDb(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error("Database write error:", err);
  }
}

// -------------------------------------------------------------------
// CRYPTO & JWT HELPERS (Built-in Node crypto, zero native build deps)
// -------------------------------------------------------------------
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  const derivedBuf = crypto.scryptSync(String(password), salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derivedBuf.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derivedBuf, keyBuf);
}

function base64UrlEncode(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function signJwt(payload, expiresInSec = 60 * 60 * 24 * 7) {
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const exp = Math.floor(Date.now() / 1000) + expiresInSec;
  const body = base64UrlEncode(JSON.stringify({ ...payload, exp }));
  const sig = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(`${header}.${body}`)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
  return `${header}.${body}.${sig}`;
}

function verifyJwt(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, body, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(`${header}.${body}`)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const padded = body.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = JSON.parse(Buffer.from(padded, 'base64').toString('utf8'));
    if (decoded.exp && decoded.exp < Math.floor(Date.now() / 1000)) return null;
    return decoded;
  } catch (e) {
    return null;
  }
}

function sanitizeUser(user) {
  if (!user) return null;
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

function extractBearerUser(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  return verifyJwt(auth.slice(7).trim());
}

// -------------------------------------------------------------------
// 1. HEALTH CHECK & STATUS
// -------------------------------------------------------------------
app.get('/api/health', (req, res) => {
  const stripeLive = Boolean(
    STRIPE_SECRET &&
    STRIPE_SECRET.startsWith('sk_') &&
    !STRIPE_SECRET.includes('MockKey') &&
    !STRIPE_SECRET.includes('your_stripe')
  );
  res.json({
    status: 'healthy',
    service: 'CoachPulse REST API',
    time: new Date().toISOString(),
    version: '2.0.0',
    stripeConfigured: stripeLive
  });
});

// -------------------------------------------------------------------
// 2. AUTHENTICATION (Register, Login, Me)
// -------------------------------------------------------------------
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password || String(password).length < 6) {
    return res.status(400).json({ error: 'Name, email, and password (min 6 characters) are required' });
  }

  const db = readDb();
  const normalizedEmail = email.toLowerCase().trim();
  const existing = db.users.find(u => u.email.toLowerCase() === normalizedEmail);
  if (existing) {
    return res.status(409).json({ error: 'User already exists with this email' });
  }

  const newUser = {
    id: 'user-' + Date.now(),
    name: name.trim(),
    email: normalizedEmail,
    role: role === 'trainer' ? 'trainer' : 'client',
    passwordHash: hashPassword(password),
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    createdAt: new Date().toISOString()
  };

  db.users.push(newUser);
  writeDb(db);

  const token = signJwt({ id: newUser.id, email: newUser.email, role: newUser.role });
  res.status(201).json({ user: sanitizeUser(newUser), token });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password, isDemo } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  const db = readDb();
  const normalizedEmail = email.toLowerCase().trim();
  const user = db.users.find(u => u.email.toLowerCase() === normalizedEmail);

  if (!user) {
    return res.status(401).json({ error: 'No account found with this email. Please create an account.' });
  }

  const isSeededDemo = normalizedEmail === 'alex@example.com' || normalizedEmail === 'elena@coachpulse.com';
  if (isDemo && isSeededDemo) {
    const token = signJwt({ id: user.id, email: user.email, role: user.role });
    return res.json({ user: sanitizeUser(user), token });
  }

  if (!user.passwordHash) {
    if (!password || String(password).length < 4) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    user.passwordHash = hashPassword(password);
    writeDb(db);
  } else if (!password || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = signJwt({ id: user.id, email: user.email, role: user.role });
  res.json({ user: sanitizeUser(user), token });
});

app.get('/api/auth/me', (req, res) => {
  const claims = extractBearerUser(req);
  if (!claims) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const db = readDb();
  const user = db.users.find(u => u.id === claims.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json({ user: sanitizeUser(user) });
});

// -------------------------------------------------------------------
// 3. TRAINERS API
// -------------------------------------------------------------------
app.get('/api/trainers', (req, res) => {
  const db = readDb();
  res.json({ trainers: db.trainers });
});

app.post('/api/trainers', (req, res) => {
  const trainerData = req.body;
  if (!trainerData || !trainerData.name || !trainerData.rate) {
    return res.status(400).json({ error: 'Name and hourly rate are required' });
  }

  const db = readDb();
  db.trainers.unshift(trainerData);
  writeDb(db);

  res.status(201).json({ message: 'Trainer added successfully', trainer: trainerData });
});

// -------------------------------------------------------------------
// 4. BOOKINGS & RECEIPTS API
// -------------------------------------------------------------------
app.get('/api/bookings', (req, res) => {
  const db = readDb();
  res.json({ bookings: db.bookings });
});

app.post('/api/bookings', (req, res) => {
  const booking = req.body;
  if (!booking || !booking.trainerName || !booking.date || !booking.slot) {
    return res.status(400).json({ error: 'Missing required appointment details' });
  }

  const db = readDb();
  const newBooking = {
    ...booking,
    id: booking.id || 'book-' + Date.now(),
    createdAt: booking.createdAt || new Date().toISOString()
  };

  if (!db.bookings.some(b => b.id === newBooking.id)) {
    db.bookings.unshift(newBooking);
    writeDb(db);
  }

  res.status(201).json({ booking: newBooking });
});

app.delete('/api/bookings/:id', (req, res) => {
  const { id } = req.params;
  const db = readDb();
  const beforeLen = db.bookings.length;
  db.bookings = db.bookings.filter(b => b.id !== id);
  if (db.bookings.length !== beforeLen) {
    writeDb(db);
  }
  res.json({ deleted: beforeLen !== db.bookings.length, id });
});

app.get('/api/receipts', (req, res) => {
  const db = readDb();
  res.json({ receipts: db.receipts });
});

app.post('/api/receipts', (req, res) => {
  const receipt = req.body;
  if (!receipt || !receipt.transactionId) {
    return res.status(400).json({ error: 'Valid receipt with transactionId is required' });
  }
  const db = readDb();
  if (!db.receipts.some(r => r.id === receipt.id)) {
    db.receipts.unshift(receipt);
    writeDb(db);
  }
  res.status(201).json({ receipt });
});

// -------------------------------------------------------------------
// 5. COMMUNITY & CHAT SYNC API
// -------------------------------------------------------------------
app.get('/api/community', (req, res) => {
  const db = readDb();
  res.json({ posts: db.community });
});

app.post('/api/community', (req, res) => {
  const post = req.body;
  if (!post || !post.text) {
    return res.status(400).json({ error: 'Post text is required' });
  }
  const db = readDb();
  if (!db.community.some(p => p.id === post.id)) {
    db.community.unshift(post);
    writeDb(db);
  }
  res.status(201).json({ post });
});

app.post('/api/community/:id/cheer', (req, res) => {
  const { id } = req.params;
  const { likes, likedByMe } = req.body;
  const db = readDb();
  const post = db.community.find(p => p.id === id);
  if (post) {
    if (typeof likes === 'number') post.likes = likes;
    if (typeof likedByMe === 'boolean') post.likedByMe = likedByMe;
    writeDb(db);
  }
  res.json({ post: post || null });
});

app.get('/api/chats/:trainerId', (req, res) => {
  const db = readDb();
  res.json({ messages: db.chats[req.params.trainerId] || [] });
});

app.post('/api/chats/:trainerId', (req, res) => {
  const { trainerId } = req.params;
  const { from, text } = req.body;
  if (!text) return res.status(400).json({ error: 'Message text is required' });
  const db = readDb();
  db.chats[trainerId] = db.chats[trainerId] || [];
  db.chats[trainerId].push({ from: from || 'client', text });
  writeDb(db);
  res.status(201).json({ messages: db.chats[trainerId] });
});

// -------------------------------------------------------------------
// 6. STRIPE PAYMENT INTENTS & CHECKOUT
// -------------------------------------------------------------------
app.post('/api/checkout/create-payment-intent', async (req, res) => {
  try {
    const { amount, currency = 'usd', trainerId, sessionType, clientEmail } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid amount in cents is required' });
    }

    let clientSecret = 'simulated_pi_secret_' + Date.now();
    let paymentIntentId = 'pi_' + Date.now();
    let mode = 'test_simulation';

    const hasRealKey = STRIPE_SECRET &&
      STRIPE_SECRET.startsWith('sk_') &&
      !STRIPE_SECRET.includes('MockKey') &&
      !STRIPE_SECRET.includes('your_stripe');

    if (hasRealKey) {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount),
        currency,
        receipt_email: clientEmail,
        metadata: {
          trainerId: trainerId || 'unknown',
          sessionType: sessionType || '1-on-1 Workout'
        },
        automatic_payment_methods: { enabled: true }
      });
      clientSecret = paymentIntent.client_secret;
      paymentIntentId = paymentIntent.id;
      mode = 'stripe_live';
    }

    res.json({
      clientSecret,
      paymentIntentId,
      mode,
      publishableKey: STRIPE_PUBLISHABLE
    });
  } catch (error) {
    console.error("Stripe error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

// Stripe Webhook Endpoint for Async Events (Charges, Refunds)
app.post('/api/checkout/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    if (process.env.STRIPE_WEBHOOK_SECRET && !process.env.STRIPE_WEBHOOK_SECRET.includes('your_stripe')) {
      event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    } else {
      event = JSON.parse(req.body.toString());
    }
  } catch (err) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  switch (event.type) {
    case 'payment_intent.succeeded': {
      const paymentIntent = event.data.object;
      console.log(`PaymentIntent for ${paymentIntent.amount} was successful!`);
      break;
    }
    case 'charge.refunded':
      console.log('Payment was refunded.');
      break;
    default:
      console.log(`Unhandled Stripe event type ${event.type}`);
  }

  res.json({ received: true });
});

// Start Server
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`CoachPulse Dedicated API Server (v2.0.0)`);
  console.log(`URL: http://localhost:${PORT}`);
  console.log(`Health Check: http://localhost:${PORT}/api/health`);
  console.log(`====================================================`);
});
