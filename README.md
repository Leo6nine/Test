# CoachPulse | Personal Trainer Marketplace & Coaching Ecosystem

CoachPulse is a full-featured fitness marketplace and client coaching platform connecting clients with certified personal trainers for 1-on-1 private workouts (in-person at gyms/studios or live online).

---

## 🌟 Complete Feature Set

### 1. 🏋️ Client Workout & Nutrition Hub
- **Personalized Coaching Programs**: View routines assigned by certified trainers with exercise names, target sets, reps, target load, and coaching technique cues.
- **Interactive Workout Logger**: Set-by-set weight and rep logger with completion checkboxes.
- **Active Rest Timer**: Audio countdown beeps with synthesized athletic alerts via Web Audio API.
- **Daily Nutrition & Macro Tracker**: Real-time progress bars for Calories, Protein, Carbs, Fats, and Hydration, plus 1-click quick-log buttons (+25g Protein Shake, +500ml Water Glass).

### 2. 📹 Live Virtual Coaching Room (Interactive 1-on-1 Video Session)
- **High-Definition Coaching Stream**: Split-view video room featuring a demonstration trainer stream and floating picture-in-picture client camera (with camera/mic toggle and real webcam support via `navigator.mediaDevices.getUserMedia`).
- **HUD Interval Timer**: Configurable Work/Rest interval timer (45s Work / 15s Rest) with round counter and audio beeps on 3, 2, 1 and Go!
- **Dynamic Form Cues**: Real-time technique pointers ("Drive through heels, brace core!").
- **Movement Checklist & In-Room Chat**: Track exercises completed live with direct messaging.
- **Finish & Log Session**: Instantly transitions to the verified review modal.

### 3. 📅 Trainer Calendar & Availability Manager
- **Custom Working Hours**: In the Coach Dashboard, trainers configure their working days (Monday - Sunday) with custom start and end times.
- **Buffer & Session Durations**: Set appointment intervals (30m, 45m, 60m) and rest buffer times (0m, 10m, 15m) between clients.
- **Holiday & Blocked Dates**: Block specific dates with one click.
- **Dynamic Slot Generation**: Booking slots displayed to clients automatically adhere to the coach's configured working hours and blocked dates.

### 4. 📈 Client Reviews & Transformation Tracker
- **Verified Post-Session Reviews**: 1-5 glowing star rating picker with feedback tags ("Form Cues & Safety", "High Energy", "Tailored Adjustments", "Great Accountability") that dynamically update coach ratings across the marketplace.
- **Interactive SVG Weight Trend Chart**: Smooth vector trend line plotting bodyweight progression over time with fill gradients and data nodes.
- **Personal Records (PR) Board**: Track and update personal bests for Barbell Squat, Bench Press, Deadlift, and 5K Run Pace.
- **Daily Weight Logger**: Log new measurements with instant chart re-rendering.

### 5. 🔐 User Authentication & Role Management
- **Role-Based Experience**:
  - **Client Role**: Book free intro calls or paid sessions, make Stripe payments, manage favorite trainers, and view payment receipts.
  - **Trainer / Coach Role**: Unlocks the **Coach Management Dashboard** to review client workout requests, track earnings, and toggle client intake availability.
- **1-Click Instant Demo Logins**:
  - `Client Demo`: Log in instantly as **Alex Rivera** (`alex@example.com`).
  - `Coach Demo`: Log in instantly as **Coach Elena Rostova** (`elena@coachpulse.com`).

### 6. 💳 Stripe Payment Processing Integration
- Free discovery calls remain \$0 with instant 1-click confirmation.
- Paid 1-on-1 sessions & multi-session packages transition to the **Stripe Payment Modal**.
- **Test Card Autofill**: One-click button fills standard test card details (`4242 4242 4242 4242`, `12/28`, `CVC 982`).
- **Promo Codes**: Enter `FIT2026` or `COACH15` to apply an automatic \$15 discount.
- **Payment Receipts & Invoices**: Generates unique transaction IDs (`pi_3M...`, `ch_...`), card brand badges, and records stored in the "Payment Receipts" drawer.

---

## 🚀 How to Run the App

### Option A: Open Directly in Your Browser (No Setup Required)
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
├── index.html          # Semantic HTML5, Tailwind CSS, Lucide Icons, Modals for All Features
├── app.js              # State manager, Virtual Room, Interval Timer, Hub & Tracker Logic
├── styles.css           # Modern sports styling, video room effects, timer glow, SVG chart styling
├── server.js           # Production Node.js & Express REST API with Stripe SDK & Webhooks
├── server.py           # Alternative FastAPI & Python backend
├── package.json        # Node.js dependencies (express, stripe, cors, dotenv)
├── requirements.txt    # Python dependencies (fastapi, uvicorn, stripe, pydantic)
├── data.json           # Local JSON database for persistent records
├── .env.example        # Environment variable template for Stripe keys & JWT
└── README.md           # Documentation and guides
```
