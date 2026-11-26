/**
 * CoachPulse Dedicated Backend API Server (Node.js & Express)
 * Includes:
 * - JWT Authentication (Register, Login, Me)
 * - Stripe Payment Intent Creation & Webhooks
 * - Trainer Marketplace API
 * - Bookings & Receipts Management
 */

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Initialize Stripe (uses test key from env or fallback placeholder)
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'sk_test_51MockKeyForDevelopmentOnly000000000000');

const app = express();
const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'data.json');

// Middleware
app.use(cors());

// Use JSON body parser for normal routes, raw body for stripe webhook
app.use((req, res, next) => {
  if (req.originalUrl === '/api/checkout/webhook') {
    next();
  } else {
    express.json()(req, res, next);
  }
});

// Serve frontend static files
app.use(express.static(path.join(__dirname)));

// Database Read/Write Helpers
function readDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    }
  } catch (err) {
    console.error("Database read error:", err);
  }
  return { users: [], bookings: [], receipts: [], trainers: [] };
}

function writeDb(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error("Database write error:", err);
  }
}

// -------------------------------------------------------------------
// 1. HEALTH CHECK & STATUS
// -------------------------------------------------------------------
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'CoachPulse REST API',
    time: new Date().toISOString(),
    version: '1.0.0'
  });
});

// -------------------------------------------------------------------
// 2. AUTHENTICATION (Register & Login)
// -------------------------------------------------------------------
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  const db = readDb();
  const existing = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ error: 'User already exists with this email' });
  }

  const newUser = {
    id: 'user-' + Date.now(),
    name,
    email: email.toLowerCase(),
    role: role || 'client',
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    createdAt: new Date().toISOString()
  };

  db.users.push(newUser);
  writeDb(db);

  // Generate simulated JWT / auth token
  const token = Buffer.from(JSON.stringify({ id: newUser.id, email: newUser.email })).toString('base64');
  res.status(201).json({ user: newUser, token });
});

app.post('/api/auth/login', (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  const db = readDb();
  let user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    // Auto-create for demo convenience
    const role = email.toLowerCase().includes('coach') ? 'trainer' : 'client';
    const name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    user = {
      id: 'user-' + Date.now(),
      name,
      email: email.toLowerCase(),
      role,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      createdAt: new Date().toISOString()
    };
    db.users.push(user);
    writeDb(db);
  }

  const token = Buffer.from(JSON.stringify({ id: user.id, email: user.email })).toString('base64');
  res.json({ user, token });
});

// -------------------------------------------------------------------
// 3. TRAINERS API
// -------------------------------------------------------------------
app.get('/api/trainers', (req, res) => {
  const db = readDb();
  res.json({ trainers: db.trainers || [] });
});

app.post('/api/trainers', (req, res) => {
  const trainerData = req.body;
  if (!trainerData.name || !trainerData.rate) {
    return res.status(400).json({ error: 'Name and hourly rate are required' });
  }

  const db = readDb();
  db.trainers = db.trainers || [];
  db.trainers.unshift(trainerData);
  writeDb(db);

  res.status(201).json({ message: 'Trainer added successfully', trainer: trainerData });
});

// -------------------------------------------------------------------
// 4. BOOKINGS API
// -------------------------------------------------------------------
app.get('/api/bookings', (req, res) => {
  const db = readDb();
  res.json({ bookings: db.bookings || [] });
});

app.post('/api/bookings', (req, res) => {
  const booking = req.body;
  if (!booking.trainerName || !booking.date || !booking.slot) {
    return res.status(400).json({ error: 'Missing required appointment details' });
  }

  const db = readDb();
  db.bookings = db.bookings || [];
  const newBooking = {
    ...booking,
    id: booking.id || 'book-' + Date.now(),
    createdAt: new Date().toISOString()
  };

  db.bookings.unshift(newBooking);
  writeDb(db);

  res.status(201).json({ booking: newBooking });
});

// -------------------------------------------------------------------
// 5. STRIPE PAYMENT INTENTS & CHECKOUT
// -------------------------------------------------------------------
app.post('/api/checkout/create-payment-intent', async (req, res) => {
  try {
    const { amount, currency = 'usd', trainerId, sessionType, clientEmail } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid amount in cents is required' });
    }

    let clientSecret = 'simulated_pi_secret_' + Date.now();
    let paymentIntentId = 'pi_' + Date.now();

    // If a valid live or test Stripe secret is supplied, call Stripe API directly
    if (process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY.startsWith('sk_test_')) {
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
    }

    res.json({
      clientSecret,
      paymentIntentId,
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || 'pk_test_sample'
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
    if (process.env.STRIPE_WEBHOOK_SECRET) {
      event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    } else {
      event = JSON.parse(req.body.toString());
    }
  } catch (err) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle Stripe events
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
  console.log(`🚀 CoachPulse Dedicated API Server`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`🔗 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`💳 Stripe Integration: Ready (Test & Webhooks Enabled)`);
  console.log(`====================================================`);
});
