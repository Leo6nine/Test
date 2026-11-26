# CoachPulse | Personal Trainer Marketplace & Booking Platform

CoachPulse is a full-featured fitness marketplace connecting clients with certified personal trainers for 1-on-1 private workouts (in-person at gyms/studios or live online).

---

## 🌟 What's New & Included

### 1. 🔐 User Authentication & Role Management
- **Role-Based Experience**:
  - **Client Role**: Book consultations, make Stripe payments, save favorite coaches, and download receipts.
  - **Trainer / Coach Role**: Access the **Coach Management Dashboard**, track upcoming client appointments, view revenue payouts, and toggle client intake availability.
- **1-Click Demo Logins**:
  - `Client Demo`: Log in instantly as *Alex Rivera* (`alex@example.com`).
  - `Coach Demo`: Log in instantly as *Coach Elena Rostova* (`elena@coachpulse.com`).
- **Persistent Profiles**: Real-time avatar, role badges, and user session menu in the top navigation.

### 2. 💳 Stripe Payment Processing
- **Integrated Stripe Checkout Flow**:
  - Free discovery calls: 1-click confirmation ($0).
  - Paid workouts & packages: Seamless transition to the **Stripe Payment Sheet**.
  - **Test Card Support**: Includes an "Autofill Test Card" button that pre-populates `4242 4242 4242 4242` (Stripe standard test card).
  - **Promo Codes**: Enter `FIT2026` or `COACH15` to apply a real \$15 discount.
  - **Transaction Records & Receipts**: Generates unique transaction IDs (`pi_3M...`, `ch_...`), card brand badges (Visa, Mastercard, Amex), and invoices stored in the "Payment Receipts" drawer.

### 3. 🏋️ Coach Management Dashboard
- Dedicated portal for certified trainers to:
  - Track **Total Payouts** and upcoming earnings via Stripe Express Connect.
  - View real-time **Client Rosters** with session format, date/time, and client goals.
  - Toggle **Accepting New Clients** availability switch.

### 4. ⚡ Hybrid Architecture (Client Mode + Dedicated Backend API)
- **Local-First / Standalone**: Works right out of the box in the browser without any setup.
- **Auto-Detecting REST API**: When you start the dedicated backend on port `5000`, the frontend automatically detects the server, switches the live status pill to **`Server API: Online`**, and syncs authentication, bookings, and payments with the server.

---

## 🚀 How to Run the App

### Option A: Open Directly in Your Browser (No Installation Needed)
Double-click `index.html` or launch it via terminal:
```powershell
start chrome "c:\Users\kelso\Documents\Bob\Vibe C\Test\index.html"
```

### Option B: Run with Node.js & Express Backend
```bash
# 1. Install dependencies
npm install

# 2. Start the server (serves frontend + REST API on port 5000)
npm start
```
Then visit: `http://localhost:5000`

### Option C: Run with Python & FastAPI Backend
```bash
# 1. Install Python packages
pip install -r requirements.txt

# 2. Launch FastAPI server
python server.py
# Or: uvicorn server:app --reload --port 5000
```
Then visit: `http://localhost:5000`

---

## 📁 Project Structure

```text
├── index.html          # Semantic HTML5, Tailwind CSS, Lucide Icons, Auth & Stripe Modals
├── app.js              # State manager, Auth, Stripe processor, Booking engine & API sync
├── styles.css           # Modern sports styling, Stripe card formatting, animations
├── server.js           # Production Node.js & Express REST API with Stripe SDK & Webhooks
├── server.py           # Alternative FastAPI + Python backend
├── package.json        # Node.js dependencies (express, stripe, cors, dotenv)
├── requirements.txt    # Python dependencies (fastapi, uvicorn, stripe, pydantic)
├── data.json           # Local JSON database for persistent records
├── .env.example        # Environment variable template for Stripe keys & JWT
└── README.md           # Documentation and guides
```

---

## 🔑 Stripe Configuration for Production

To connect to your live or test Stripe account:
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Enter your keys from [Stripe Dashboard](https://dashboard.stripe.com/apikeys):
   ```env
   STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```
3. Run `npm start` and all payments will flow directly through Stripe Payment Intents!
