/**
 * CoachPulse - Personal Trainer Marketplace & Coaching Ecosystem
 * 
 * Includes:
 * 1. Trainer Discovery, Filtering & Stripe Payments
 * 2. User Authentication (Client vs Coach) & Dashboard
 * 3. Client Workout & Nutrition Hub (Logger + Macro Tracker + Rest Timer)
 * 4. Live Virtual Coaching Room (1-on-1 Video + HUD Interval Timer + Web Audio Beeps)
 * 5. Trainer Calendar & Availability Manager (Custom hours, buffer, blocked dates)
 * 6. Client Reviews & Transformation Tracker (Post-session reviews + SVG trend charts + PRs)
 */

// Default Dataset of Certified Personal Trainers
const DEFAULT_TRAINERS = [
  {
    id: "trainer-1",
    name: "Elena Rostova",
    title: "Olympic Lifting & Hypertrophy Coach",
    specialty: "Strength & Hypertrophy",
    mode: "hybrid",
    rate: 85,
    rating: 4.95,
    reviewCount: 68,
    location: "Downtown / Metro Gym & Online",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=600&q=80",
    certifications: ["CSCS (NSCA)", "USA Weightlifting L2", "Precision Nutrition L1"],
    bio: "Former competitive weightlifter with 9+ years helping professionals build lean muscle, increase compound lifts safely, and overcome training plateaus.",
    philosophy: "Form before load. Progressive overload with bulletproof biomechanics produces results without nagging joint injuries.",
    packages: [
      { name: "Single 60-min 1-on-1 Session", price: 85, desc: "Technique overhaul & customized workout" },
      { name: "5-Session Momentum Pack", price: 395, desc: "Save $30 • Weekly programming included" },
      { name: "12-Week Transformation Retainer", price: 890, desc: "Unlimited form checks + complete nutrition macro plan" }
    ],
    reviews: [
      { author: "Michael K.", rating: 5, date: "2 days ago", comment: "Elena fixed my deadlift posture in our first session. Added 40 lbs to my squat in 2 months with zero lower back pain." },
      { author: "Rachel S.", rating: 5, date: "2 weeks ago", comment: "The best coach I've ever worked with. Direct, encouraging, and razor-sharp attention to detail." }
    ]
  },
  {
    id: "trainer-2",
    name: "Marcus Vance",
    title: "High-Intensity Fat Loss & Athletic Conditioning",
    specialty: "Weight Loss & HIIT",
    mode: "in-person",
    rate: 65,
    rating: 4.98,
    reviewCount: 112,
    location: "Westside Athletics & Outdoor Parks",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=600&q=80",
    certifications: ["NASM-CPT", "NASM-PES", "TRX Master Instructor"],
    bio: "Passionate conditioning specialist who turns workouts into the most energizing 50 minutes of your day. Specializes in sustainable body fat reduction.",
    philosophy: "Consistency over perfection. We build functional stamina and metabolic conditioning that lets you thrive in everyday life.",
    packages: [
      { name: "Single HIIT Coaching Session", price: 65, desc: "High calorie burn + metabolic conditioning" },
      { name: "10-Session Fat Loss Acceleration", price: 580, desc: "Save $70 • Includes body composition tracking" }
    ],
    reviews: [
      { author: "Daniel T.", rating: 5, date: "1 week ago", comment: "Down 22 lbs in 3 months with Marcus! His workouts push you hard but stay fun and varied." },
      { author: "Samantha P.", rating: 5, date: "3 weeks ago", comment: "Incredible energy. He keeps me accountable between sessions like a real partner." }
    ]
  },
  {
    id: "trainer-3",
    name: "Maya Chen",
    title: "Mobility, Posture Correction & Vinyasa Flow",
    specialty: "Yoga & Mobility",
    mode: "online",
    rate: 70,
    rating: 4.92,
    reviewCount: 84,
    location: "Live Interactive Video (Worldwide)",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80",
    certifications: ["E-RYT 500", "FRC (Functional Range Conditioning)", "Corrective Exercise Specialist"],
    bio: "Helping desk workers, athletes, and busy creators eliminate chronic stiffness, undo forward head posture, and restore pain-free full range of motion.",
    philosophy: "You are only as young as your spine is flexible. We integrate breathwork with deep joint articulation for lasting physical resilience.",
    packages: [
      { name: "Private 1-on-1 Virtual Flow", price: 70, desc: "Customized live webcam posture & mobility routine" },
      { name: "Desk Worker Reset Program", price: 260, desc: "4 weekly 1-on-1 sessions + daily 10-min office routines" }
    ],
    reviews: [
      { author: "Chris B.", rating: 5, date: "5 days ago", comment: "My lower back stiffness from sitting 9 hours a day vanished within 3 weeks of Maya's drills." }
    ]
  },
  {
    id: "trainer-4",
    name: "David 'Axe' Thompson",
    title: "Boxing Conditioning & Combat Athlete Prep",
    specialty: "Boxing Conditioning",
    mode: "in-person",
    rate: 95,
    rating: 4.88,
    reviewCount: 53,
    location: "Iron & Glove Boxing Gym",
    image: "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=600&q=80",
    certifications: ["USA Boxing Certified Coach", "ACE-CPT", "FMS Level 2"],
    bio: "Former Golden Gloves contender teaching authentic boxing footwork, explosive punch mechanics, and elite cardio conditioning to everyday fitness seekers.",
    philosophy: "No boring cardio on treadmills. Learn authentic sweet science skills while burning 800+ calories per session.",
    packages: [
      { name: "Pad Work & Boxing Fundamentals", price: 95, desc: "60 mins mitt work, heavy bag, and footwork drills" },
      { name: "6-Week Fighter Conditioning", price: 520, desc: "Twice weekly sparring/pad sessions & endurance plan" }
    ],
    reviews: [
      { author: "Jason L.", rating: 5, date: "4 days ago", comment: "Workouts are intense, addictive, and Dave's pad work skills are top shelf." }
    ]
  },
  {
    id: "trainer-5",
    name: "Sarah Jenkins",
    title: "Women's Strength & Pre/Post-Natal Specialist",
    specialty: "Pre/Post-Natal Fitness",
    mode: "hybrid",
    rate: 80,
    rating: 5.0,
    reviewCount: 96,
    location: "Equinox Affiliate Gym & Home Visits",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80",
    certifications: ["NASM-CPT", "Girls Gone Strong (GGS) Pre & Postnatal", "Diastasis Recti Recovery Spec."],
    bio: "Dedicated to empowering women through safe, empowering resistance training during pregnancy and postpartum recovery.",
    philosophy: "Motherhood requires serious physical strength. We rebuild pelvic floor integrity and core strength so you feel strong and capable.",
    packages: [
      { name: "Postpartum Core & Strength Assessment", price: 80, desc: "Detailed diastasis check and customized movement protocol" },
      { name: "8-Week Postnatal Rebuild", price: 600, desc: "Weekly 1-on-1 coaching + progressive home guide" }
    ],
    reviews: [
      { author: "Claire W.", rating: 5, date: "Yesterday", comment: "Sarah is so knowledgeable about postpartum healing. I feel stronger now than I did before pregnancy." }
    ]
  },
  {
    id: "trainer-6",
    name: "Julian Ortiz",
    title: "Senior Functional Fitness & Joint Rehab",
    specialty: "Rehabilitation & Recovery",
    mode: "in-person",
    rate: 60,
    rating: 4.90,
    reviewCount: 41,
    location: "Active Living Gym & Client Home Service",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80",
    certifications: ["ACE-CPT", "Functional Aging Specialist (FAI)", "Post-Rehab Conditioning"],
    bio: "Specializing in balance training, fall prevention, osteo-strength, and gentle joint recovery for adults aged 50 and beyond.",
    philosophy: "You don't stop moving because you grow old; you grow old because you stop moving. Gentle, progressive movement is medicine.",
    packages: [
      { name: "Balance & Mobility Evaluation", price: 60, desc: "Gait analysis, balance test & safe strengthening plan" },
      { name: "Monthly Active Vitality Pack", price: 220, desc: "4 sessions targeted for pain-free everyday movement" }
    ],
    reviews: [
      { author: "Barbara M. (Age 68)", rating: 5, date: "3 weeks ago", comment: "Julian is patient, gentle, and helped me walk without knee stiffness again." }
    ]
  },
  {
    id: "trainer-7",
    name: "Leo Sterling",
    title: "Calisthenics, Gymnastic Rings & Bodyweight Skills",
    specialty: "Calisthenics & Bodyweight",
    mode: "hybrid",
    rate: 75,
    rating: 4.96,
    reviewCount: 79,
    location: "Urban Calisthenics Park & Online Zoom",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    certifications: ["World Calisthenics Organization (WCO) L2", "ISSA-CPT"],
    bio: "Learn how to master your own bodyweight: pull-ups, muscle-ups, handstands, levers, and pistol squats with zero weights required.",
    philosophy: "Relative strength is true functional mastery. Build a Greek statue physique using only gravity, bars, and rings.",
    packages: [
      { name: "Bodyweight Skill Session", price: 75, desc: "Handstand or Muscle-up progression diagnostics" },
      { name: "Street Workout Transformation (6 Wks)", price: 410, desc: "Complete bodyweight strength & mobility journey" }
    ],
    reviews: [
      { author: "Kevin Z.", rating: 5, date: "1 week ago", comment: "Unlocked my first clean muscle-up after 4 weeks of Leo's cues and eccentric training." }
    ]
  },
  {
    id: "trainer-8",
    name: "Priya Patel",
    title: "Endurance Running & Performance Nutrition",
    specialty: "Weight Loss & HIIT",
    mode: "online",
    rate: 70,
    rating: 4.89,
    reviewCount: 62,
    location: "Virtual Coaching & Audio Guided Runs",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    certifications: ["RRCA Certified Running Coach", "Precision Nutrition L2", "NASM-CPT"],
    bio: "From your first 5K to Boston Marathon qualifiers. Tailored pacing plans, stride mechanics, cadence optimization, and race-day fuel strategies.",
    philosophy: "Smart training beats hard training. We balance aerobic base building with recovery so you avoid shin splints and runner burnout.",
    packages: [
      { name: "Running Gait Video Analysis & Plan", price: 70, desc: "Cadence, foot strike & personalized training calendar" },
      { name: "12-Week Half Marathon Training", price: 350, desc: "Weekly check-ins, custom pacing splits, nutrition guide" }
    ],
    reviews: [
      { author: "Emily C.", rating: 5, date: "2 weeks ago", comment: "Priya took 14 minutes off my half marathon PR while keeping me injury-free!" }
    ]
  }
];

// Demo accounts
const DEMO_USERS = {
  client: {
    id: "user-client-1",
    name: "Alex Rivera",
    email: "alex@example.com",
    role: "client",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
  },
  coach: {
    id: "trainer-1",
    name: "Elena Rostova",
    email: "elena@coachpulse.com",
    role: "trainer",
    avatar: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=150&q=80"
  }
};

// Default Assigned Routines
const DEFAULT_ROUTINES = [
  {
    id: "ex-1",
    name: "Barbell Back Squat",
    targetSets: 4,
    targetReps: "8 reps",
    targetWeight: "185 lbs",
    restSeconds: 90,
    cues: "Chest proud, knees tracks over 2nd toe, drive out of the hole.",
    sets: [
      { setNumber: 1, reps: 8, weight: 185, completed: true },
      { setNumber: 2, reps: 8, weight: 185, completed: true },
      { setNumber: 3, reps: 8, weight: 185, completed: false },
      { setNumber: 4, reps: 8, weight: 185, completed: false }
    ]
  },
  {
    id: "ex-2",
    name: "Romanian Deadlift (RDL)",
    targetSets: 3,
    targetReps: "10 reps",
    targetWeight: "165 lbs",
    restSeconds: 75,
    cues: "Hinge hips back, soft knee bend, feel hamstrings tension, keep bar close.",
    sets: [
      { setNumber: 1, reps: 10, weight: 165, completed: false },
      { setNumber: 2, reps: 10, weight: 165, completed: false },
      { setNumber: 3, reps: 10, weight: 165, completed: false }
    ]
  },
  {
    id: "ex-3",
    name: "Dumbbell Overhead Shoulder Press",
    targetSets: 3,
    targetReps: "8-10 reps",
    targetWeight: "50 lbs/hand",
    restSeconds: 60,
    cues: "Brace glutes and abs, press up in a slight arc, full lockout overhead.",
    sets: [
      { setNumber: 1, reps: 10, weight: 50, completed: false },
      { setNumber: 2, reps: 8, weight: 50, completed: false },
      { setNumber: 3, reps: 8, weight: 50, completed: false }
    ]
  },
  {
    id: "ex-4",
    name: "Hanging Knee / Leg Raises",
    targetSets: 3,
    targetReps: "12-15 reps",
    targetWeight: "Bodyweight",
    restSeconds: 45,
    cues: "Posterior pelvic tilt, avoid swinging momentum, control the negative.",
    sets: [
      { setNumber: 1, reps: 15, weight: 0, completed: false },
      { setNumber: 2, reps: 12, weight: 0, completed: false },
      { setNumber: 3, reps: 12, weight: 0, completed: false }
    ]
  }
];

// Default Nutrition Target & Current Intake
const DEFAULT_NUTRITION = {
  caloriesTarget: 2300,
  caloriesCurrent: 1780,
  proteinTarget: 160,
  proteinCurrent: 125,
  carbsTarget: 220,
  carbsCurrent: 180,
  fatsTarget: 65,
  fatsCurrent: 48,
  waterTarget: 3.0,
  waterCurrent: 2.4
};

// Default Transformation & Progress Data
const DEFAULT_PROGRESS_HISTORY = [
  { date: "Oct 05", weight: 185.0 },
  { date: "Oct 19", weight: 182.5 },
  { date: "Nov 02", weight: 179.8 },
  { date: "Nov 16", weight: 176.2 },
  { date: "Nov 26", weight: 173.5 }
];

const DEFAULT_PRS = [
  { exercise: "Barbell Squat", record: "265 lbs", icon: "dumbbell", date: "Nov 20" },
  { exercise: "Bench Press", record: "205 lbs", icon: "award", date: "Nov 15" },
  { exercise: "Deadlift", record: "315 lbs", icon: "flame", date: "Nov 22" },
  { exercise: "5K Run Pace", record: "23m 40s", icon: "activity", date: "Nov 10" }
];

// Default Coach Availability Settings
const DEFAULT_COACH_AVAILABILITY = {
  slotDuration: 60,
  bufferTime: 15,
  days: [
    { day: "Monday", active: true, start: "08:00 AM", end: "06:00 PM" },
    { day: "Tuesday", active: true, start: "08:00 AM", end: "06:00 PM" },
    { day: "Wednesday", active: true, start: "08:00 AM", end: "06:00 PM" },
    { day: "Thursday", active: true, start: "08:00 AM", end: "06:00 PM" },
    { day: "Friday", active: true, start: "08:00 AM", end: "04:00 PM" },
    { day: "Saturday", active: true, start: "09:00 AM", end: "01:00 PM" },
    { day: "Sunday", active: false, start: "09:00 AM", end: "01:00 PM" }
  ],
  blockedDates: ["2026-12-25", "2026-12-31"]
};

class CoachPulseApp {
  constructor() {
    this.apiBaseUrl = "http://localhost:5000/api";
    this.isBackendOnline = false;

    // Load persisted state
    this.trainers = this.loadData("coachpulse_trainers", DEFAULT_TRAINERS);
    this.savedTrainerIds = this.loadData("coachpulse_saved_ids", []);
    this.bookings = this.loadData("coachpulse_bookings", []);
    this.receipts = this.loadData("coachpulse_receipts", []);
    this.chatHistories = this.loadData("coachpulse_chats", {});
    this.currentUser = this.loadData("coachpulse_current_user", null);

    // New ecosystem state
    this.routines = this.loadData("coachpulse_routines", DEFAULT_ROUTINES);
    this.nutrition = this.loadData("coachpulse_nutrition", DEFAULT_NUTRITION);
    this.progressHistory = this.loadData("coachpulse_progress_history", DEFAULT_PROGRESS_HISTORY);
    this.personalRecords = this.loadData("coachpulse_prs", DEFAULT_PRS);
    this.coachAvailability = this.loadData("coachpulse_coach_availability", DEFAULT_COACH_AVAILABILITY);

    this.activeFilters = {
      search: "",
      mode: "all",
      maxPrice: "all",
      specialty: "all",
      sortBy: "recommended",
      favoritesOnly: false
    };

    this.pendingCheckout = null;
    this.appliedDiscount = 0;

    // Virtual Room & Interval Timer state
    this.activeVirtualSession = null;
    this.virtualTimerInterval = null;
    this.virtualTimerSeconds = 45;
    this.virtualTimerMode = "WORK"; // "WORK" | "REST"
    this.virtualTimerIsRunning = false;
    this.virtualRound = 3;
    this.virtualTotalRounds = 5;
    this.virtualClockInterval = null;
    this.virtualClockSeconds = 45 * 60;
    this.clientMediaStream = null;
    this.audioCtx = null;

    // Workout Logger rest timer
    this.loggerRestTimerInterval = null;
    this.loggerRestSeconds = 0;

    // Review modal active trainer
    this.activeReviewTrainer = null;
    this.selectedStarRating = 5;

    this.initElements();
    this.attachEventListeners();
    this.render();
    this.updateUserUI();
    this.updateCounters();
    this.checkBackendHealth();
  }

  // Storage & Safety Helpers
  escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  bindEvent(target, event, handler) {
    const el = typeof target === "string" ? document.getElementById(target) : target;
    if (el) el.addEventListener(event, handler);
  }

  loadData(key, fallback) {
    try {
      const stored = localStorage.getItem(key);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn(`Storage load error for ${key}:`, e);
    }
    return fallback;
  }

  saveData(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn(`Storage save error for ${key}:`, e);
    }
  }

  // Web Audio Synthesizer for Athletic Beeps & Timer cues
  playBeep(freq = 600, duration = 0.15, type = "sine") {
    try {
      if (!this.audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) this.audioCtx = new AudioContextClass();
      }
      if (this.audioCtx && this.audioCtx.state === "suspended") {
        this.audioCtx.resume();
      }
      if (!this.audioCtx) return;

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.2, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + duration);
    } catch (e) {
      // Audio autoplay gracefully suppressed
    }
  }

  // Check backend health
  async checkBackendHealth() {
    const pill = document.getElementById("backend-status-pill");
    const dot = document.getElementById("backend-status-dot");
    const text = document.getElementById("backend-status-text");
    if (!pill || !dot || !text) return;

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 1500);
      const res = await fetch(`${this.apiBaseUrl}/health`, { signal: controller.signal });
      clearTimeout(timeout);

      if (res.ok) {
        this.isBackendOnline = true;
        dot.className = "w-2 h-2 rounded-full bg-emerald-400 animate-pulse";
        text.textContent = "Server API: Online";
        text.className = "text-emerald-400 font-semibold";
        pill.title = "Connected to Node.js/Express Backend on :5000";
        return;
      }
    } catch (e) {}

    this.isBackendOnline = false;
    dot.className = "w-2 h-2 rounded-full bg-amber-400";
    text.textContent = "Client Mode";
    text.className = "text-slate-400";
    pill.title = "Operating in offline local-first mode (localStorage enabled).";
  }

  // Element Cache
  initElements() {
    this.elGrid = document.getElementById("trainers-grid");
    this.elEmptyState = document.getElementById("empty-state");
    this.elSearchInput = document.getElementById("search-input");
    this.elFilterMode = document.getElementById("filter-mode");
    this.elFilterMaxPrice = document.getElementById("filter-max-price");
    this.elSortBy = document.getElementById("sort-by");
    this.elSpecialtyPills = document.querySelectorAll(".specialty-pill");
    this.elSavedCount = document.getElementById("saved-count");
    this.elSavedToggleCount = document.getElementById("saved-toggle-count");
    this.elToggleFavoritesOnly = document.getElementById("toggle-favorites-only");
    this.elTrainerCountBadge = document.getElementById("trainer-count-badge");
    this.elBookingBadgeCount = document.getElementById("booking-badge-count");
    this.elMobileBookingDot = document.getElementById("mobile-booking-dot");

    // Auth & User Menu
    this.elBtnOpenAuth = document.getElementById("btn-open-auth");
    this.elUserMenuContainer = document.getElementById("user-menu-container");
    this.elBtnUserMenu = document.getElementById("btn-user-menu");
    this.elUserDropdownMenu = document.getElementById("user-dropdown-menu");
    this.elUserDisplayName = document.getElementById("user-display-name");
    this.elUserRoleBadge = document.getElementById("user-role-badge");
    this.elUserAvatar = document.getElementById("user-avatar");
    this.elDropdownFullName = document.getElementById("dropdown-full-name");
    this.elDropdownEmail = document.getElementById("dropdown-email");
    this.elDropdownLinkDashboard = document.getElementById("dropdown-link-dashboard");
    this.elBtnSignOut = document.getElementById("btn-sign-out");

    // Modals
    this.elModalProfile = document.getElementById("modal-trainer-profile");
    this.elProfileContent = document.getElementById("modal-profile-content");
    this.elModalBooking = document.getElementById("modal-booking");
    this.elBookingBody = document.getElementById("booking-modal-body");
    this.elModalBecomeTrainer = document.getElementById("modal-become-trainer");
    this.elFormBecomeTrainer = document.getElementById("form-become-trainer");

    // Auth Modal
    this.elModalAuth = document.getElementById("modal-auth");
    this.elAuthTabSignin = document.getElementById("auth-tab-signin");
    this.elAuthTabSignup = document.getElementById("auth-tab-signup");
    this.elFormSignin = document.getElementById("form-auth-signin");
    this.elFormSignup = document.getElementById("form-auth-signup");

    // Stripe Checkout Modal
    this.elModalStripe = document.getElementById("modal-stripe-checkout");
    this.elStripeDetails = document.getElementById("stripe-checkout-details");
    this.elFormStripe = document.getElementById("form-stripe-payment");
    this.elStripeCardNumber = document.getElementById("stripe-card-number");
    this.elStripeCardExpiry = document.getElementById("stripe-card-expiry");
    this.elStripeCardCvc = document.getElementById("stripe-card-cvc");
    this.elStripeCardName = document.getElementById("stripe-card-name");
    this.elStripePayLabel = document.getElementById("stripe-pay-button-label");
    this.elCardBrandIcon = document.getElementById("card-brand-icon");
    this.elPromoInput = document.getElementById("promo-code-input");
    this.elPromoStatusMsg = document.getElementById("promo-status-msg");

    // Coach Dashboard Modal
    this.elModalDashboard = document.getElementById("modal-coach-dashboard");
    this.elCoachSessionsTbody = document.getElementById("coach-client-sessions-tbody");
    this.elCoachTabRoster = document.getElementById("coach-tab-roster");
    this.elCoachTabAvailability = document.getElementById("coach-tab-availability");
    this.elCoachViewRoster = document.getElementById("coach-view-roster");
    this.elCoachViewAvailability = document.getElementById("coach-view-availability");
    this.elCoachDaysContainer = document.getElementById("coach-days-container");

    // 10. Client Hub Modal
    this.elModalClientHub = document.getElementById("modal-client-hub");
    this.elHubTabRoutine = document.getElementById("hub-tab-routine");
    this.elHubTabNutrition = document.getElementById("hub-tab-nutrition");
    this.elHubViewRoutine = document.getElementById("hub-view-routine");
    this.elHubViewNutrition = document.getElementById("hub-view-nutrition");
    this.elHubExercisesList = document.getElementById("hub-exercises-list");
    this.elInteractiveLoggerPanel = document.getElementById("interactive-logger-panel");
    this.elLoggerRestTimerDisplay = document.getElementById("logger-rest-timer-display");

    // 11. Live Virtual Room Modal
    this.elModalVirtualRoom = document.getElementById("modal-virtual-room");
    this.elRoomCoachTitle = document.getElementById("room-coach-title");
    this.elRoomTrainerNameDisplay = document.getElementById("room-trainer-name-display");
    this.elRoomSessionClock = document.getElementById("room-session-clock");
    this.elVirtualCoachStreamImg = document.getElementById("virtual-coach-stream-img");
    this.elRoomStreamCoachName = document.getElementById("room-stream-coach-name");
    this.elRoomLiveFormCue = document.getElementById("room-live-form-cue");
    this.elHudTimerDigits = document.getElementById("hud-timer-digits");
    this.elHudTimerModeLabel = document.getElementById("hud-timer-mode-label");
    this.elHudRoundLabel = document.getElementById("hud-round-label");
    this.elHudCurrentMovement = document.getElementById("hud-current-movement");
    this.elIconTimerToggle = document.getElementById("icon-timer-toggle");
    this.elClientWebcamVideo = document.getElementById("client-webcam-video");
    this.elClientWebcamFallback = document.getElementById("client-webcam-fallback");
    this.elRoomChecklistItems = document.getElementById("room-checklist-items");
    this.elRoomChatMessages = document.getElementById("room-chat-messages");
    this.elRoomChatForm = document.getElementById("room-chat-form");
    this.elRoomChatInput = document.getElementById("room-chat-input");

    // 12. Post-Session Review Modal
    this.elModalPostReview = document.getElementById("modal-post-review");
    this.elReviewModalCoachName = document.getElementById("review-modal-coach-name");
    this.elStarRatingButtons = document.querySelectorAll(".star-rating-btn");
    this.elStarRatingText = document.getElementById("star-rating-text");
    this.elFormSubmitReview = document.getElementById("form-submit-review");

    // 13. Progress Tracker Modal
    this.elModalProgressTracker = document.getElementById("modal-progress-tracker");
    this.elWeightTrendChartContainer = document.getElementById("weight-trend-chart-container");
    this.elPrCardsGrid = document.getElementById("pr-cards-grid");
    this.elFormLogWeight = document.getElementById("form-log-weight");

    // Drawers
    this.elDrawerChat = document.getElementById("drawer-chat");
    this.elChatTrainerName = document.getElementById("chat-trainer-name");
    this.elChatTrainerAvatar = document.getElementById("chat-trainer-avatar");
    this.elChatMessages = document.getElementById("chat-messages");
    this.elChatForm = document.getElementById("chat-form");
    this.elChatInput = document.getElementById("chat-input");

    this.elDrawerBookings = document.getElementById("drawer-bookings");
    this.elBookingsList = document.getElementById("bookings-list");

    this.elDrawerReceipts = document.getElementById("drawer-receipts");
    this.elReceiptsList = document.getElementById("receipts-list");

    this.elToastContainer = document.getElementById("toast-container");
  }

  // Event Listeners
  attachEventListeners() {
    // Search input
    this.bindEvent(this.elSearchInput, "input", (e) => {
      this.activeFilters.search = e.target.value.toLowerCase().trim();
      this.render();
    });

    // Modality
    this.bindEvent(this.elFilterMode, "change", (e) => {
      this.activeFilters.mode = e.target.value;
      this.render();
    });

    // Max Price
    this.bindEvent(this.elFilterMaxPrice, "change", (e) => {
      this.activeFilters.maxPrice = e.target.value;
      this.render();
    });

    // Sort By
    this.bindEvent(this.elSortBy, "change", (e) => {
      this.activeFilters.sortBy = e.target.value;
      this.render();
    });

    // Specialty pills
    this.elSpecialtyPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        this.elSpecialtyPills.forEach((p) => {
          p.classList.remove("bg-emerald-500", "text-slate-950");
          p.classList.add("bg-slate-800", "text-slate-300");
        });
        pill.classList.remove("bg-slate-800", "text-slate-300");
        pill.classList.add("bg-emerald-500", "text-slate-950");

        this.activeFilters.specialty = pill.dataset.specialty;
        this.render();
      });
    });

    // Toggle saved only
    this.bindEvent(this.elToggleFavoritesOnly, "change", (e) => {
      this.activeFilters.favoritesOnly = e.target.checked;
      this.render();
    });

    // Reset filters
    this.bindEvent("btn-reset-filters", "click", () => {
      this.resetFilters();
    });

    // Nav links
    this.bindEvent("nav-saved", "click", () => {
      this.activeFilters.favoritesOnly = true;
      if (this.elToggleFavoritesOnly) this.elToggleFavoritesOnly.checked = true;
      this.render();
      this.scrollToGrid();
    });

    this.bindEvent("nav-find-trainers", "click", () => {
      this.resetFilters();
      this.scrollToGrid();
    });

    // New Nav links: Workout Hub & Progress
    this.bindEvent("nav-workout-hub", "click", () => {
      this.openClientHub();
    });

    this.bindEvent("nav-progress-tracker", "click", () => {
      this.openProgressTracker();
    });

    // Drawer toggles
    const openBookings = () => {
      this.renderBookingsList();
      if (this.elDrawerBookings) this.elDrawerBookings.classList.remove("translate-x-full");
    };
    this.bindEvent("nav-my-bookings", "click", openBookings);
    this.bindEvent("btn-open-bookings-mobile", "click", openBookings);
    this.bindEvent("dropdown-link-bookings", "click", () => {
      if (this.elUserDropdownMenu) this.elUserDropdownMenu.classList.add("hidden");
      openBookings();
    });

    this.bindEvent("btn-close-bookings-drawer", "click", () => {
      if (this.elDrawerBookings) this.elDrawerBookings.classList.add("translate-x-full");
    });

    // Receipts Drawer
    this.bindEvent("dropdown-link-receipts", "click", () => {
      if (this.elUserDropdownMenu) this.elUserDropdownMenu.classList.add("hidden");
      this.renderReceiptsList();
      if (this.elDrawerReceipts) this.elDrawerReceipts.classList.remove("translate-x-full");
    });
    this.bindEvent("btn-close-receipts-drawer", "click", () => {
      if (this.elDrawerReceipts) this.elDrawerReceipts.classList.add("translate-x-full");
    });

    // Dropdown links for new features
    this.bindEvent("dropdown-link-workouthub", "click", () => {
      if (this.elUserDropdownMenu) this.elUserDropdownMenu.classList.add("hidden");
      this.openClientHub();
    });

    this.bindEvent("dropdown-link-progress", "click", () => {
      if (this.elUserDropdownMenu) this.elUserDropdownMenu.classList.add("hidden");
      this.openProgressTracker();
    });

    this.bindEvent("dropdown-link-live-room", "click", () => {
      if (this.elUserDropdownMenu) this.elUserDropdownMenu.classList.add("hidden");
      this.launchVirtualRoom({
        trainerName: "Elena Rostova",
        trainerTitle: "Strength & Biomechanics Specialist",
        trainerImage: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=1200&q=80"
      });
    });

    // Coach Dashboard & Tabs
    this.bindEvent(this.elDropdownLinkDashboard, "click", () => {
      if (this.elUserDropdownMenu) this.elUserDropdownMenu.classList.add("hidden");
      this.openCoachDashboard();
    });

    this.bindEvent("coach-availability-toggle", "change", (e) => {
      this.showToast(
        e.target.checked ? "Profile status: Accepting new clients" : "Profile status: Paused for new clients",
        "info"
      );
    });

    this.bindEvent(this.elCoachTabRoster, "click", () => {
      this.elCoachTabRoster.className = "pb-3 px-4 text-xs font-bold uppercase tracking-wider text-emerald-400 border-b-2 border-emerald-400 transition-colors";
      this.elCoachTabAvailability.className = "pb-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white border-b-2 border-transparent transition-colors";
      this.elCoachViewRoster.classList.remove("hidden");
      this.elCoachViewAvailability.classList.add("hidden");
    });

    this.bindEvent(this.elCoachTabAvailability, "click", () => {
      this.elCoachTabAvailability.className = "pb-3 px-4 text-xs font-bold uppercase tracking-wider text-emerald-400 border-b-2 border-emerald-400 transition-colors";
      this.elCoachTabRoster.className = "pb-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white border-b-2 border-transparent transition-colors";
      this.elCoachViewAvailability.classList.remove("hidden");
      this.elCoachViewRoster.classList.add("hidden");
      this.renderAvailabilitySettings();
    });

    this.bindEvent("btn-save-availability", "click", () => {
      this.saveAvailabilitySettings();
    });

    this.bindEvent("btn-add-block-date", "click", () => {
      const input = document.getElementById("coach-block-date-input");
      if (input && input.value) {
        this.addBlockedDate(input.value);
        input.value = "";
      }
    });

    // Become a Trainer
    this.bindEvent("btn-become-trainer", "click", () => {
      this.openModal(this.elModalBecomeTrainer);
    });

    this.bindEvent(this.elFormBecomeTrainer, "submit", (e) => {
      e.preventDefault();
      this.handleCreateTrainer(new FormData(this.elFormBecomeTrainer));
    });

    // Auth Open & Toggles
    this.bindEvent(this.elBtnOpenAuth, "click", () => {
      this.openModal(this.elModalAuth);
    });

    this.bindEvent(this.elAuthTabSignin, "click", () => {
      this.elAuthTabSignin.className = "flex-1 pb-3 text-sm font-bold text-emerald-400 border-b-2 border-emerald-400 transition-colors";
      this.elAuthTabSignup.className = "flex-1 pb-3 text-sm font-bold text-slate-400 hover:text-white border-b-2 border-transparent transition-colors";
      this.elFormSignin.classList.remove("hidden");
      this.elFormSignup.classList.add("hidden");
    });

    this.bindEvent(this.elAuthTabSignup, "click", () => {
      this.elAuthTabSignup.className = "flex-1 pb-3 text-sm font-bold text-emerald-400 border-b-2 border-emerald-400 transition-colors";
      this.elAuthTabSignin.className = "flex-1 pb-3 text-sm font-bold text-slate-400 hover:text-white border-b-2 border-transparent transition-colors";
      this.elFormSignup.classList.remove("hidden");
      this.elFormSignin.classList.add("hidden");
    });

    document.querySelectorAll(".role-radio-opt").forEach(card => {
      card.addEventListener("click", () => {
        document.querySelectorAll(".role-radio-opt").forEach(c => {
          c.className = "border border-slate-700 bg-slate-950 text-center p-2.5 rounded-xl cursor-pointer role-radio-opt";
        });
        card.className = "border border-emerald-500 bg-emerald-950/20 text-center p-2.5 rounded-xl cursor-pointer role-radio-opt";
        const radio = card.querySelector("input");
        if (radio) radio.checked = true;
      });
    });

    // 1-Click Demo Logins
    this.bindEvent("demo-login-client", "click", () => {
      this.loginUser(DEMO_USERS.client);
    });
    this.bindEvent("demo-login-coach", "click", () => {
      this.loginUser(DEMO_USERS.coach);
    });

    this.bindEvent(this.elFormSignin, "submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("signin-email").value.trim();
      const role = email.toLowerCase().includes("coach") ? "trainer" : "client";
      const name = email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, l => l.toUpperCase());

      this.loginUser({
        id: "user-" + Date.now(),
        name: name,
        email: email,
        role: role,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
      });
    });

    this.bindEvent(this.elFormSignup, "submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("signup-name").value.trim();
      const email = document.getElementById("signup-email").value.trim();
      const roleRadio = document.querySelector("input[name='signup-role']:checked");
      const role = roleRadio ? roleRadio.value : "client";

      this.loginUser({
        id: "user-" + Date.now(),
        name: name,
        email: email,
        role: role,
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
      });
    });

    // User Menu dropdown toggle
    this.bindEvent(this.elBtnUserMenu, "click", (e) => {
      e.stopPropagation();
      if (this.elUserDropdownMenu) this.elUserDropdownMenu.classList.toggle("hidden");
    });

    document.addEventListener("click", (e) => {
      if (this.elUserMenuContainer && this.elUserDropdownMenu && !this.elUserMenuContainer.contains(e.target)) {
        this.elUserDropdownMenu.classList.add("hidden");
      }
    });

    this.bindEvent(this.elBtnSignOut, "click", () => {
      this.currentUser = null;
      this.saveData("coachpulse_current_user", null);
      this.updateUserUI();
      if (this.elUserDropdownMenu) this.elUserDropdownMenu.classList.add("hidden");
      this.showToast("Signed out successfully", "info");
    });

    // Stripe Inputs
    this.setupStripeInputs();

    // Chat Drawer close & send
    this.bindEvent("btn-close-chat", "click", () => {
      if (this.elDrawerChat) this.elDrawerChat.classList.add("translate-x-full");
    });

    this.bindEvent(this.elChatForm, "submit", (e) => {
      e.preventDefault();
      const text = this.elChatInput.value.trim();
      if (!text) return;
      this.sendMessage(text);
      this.elChatInput.value = "";
    });

    document.querySelectorAll(".quick-question-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.sendMessage(btn.textContent.trim());
      });
    });

    // 10. Client Hub Controls
    this.bindEvent(this.elHubTabRoutine, "click", () => {
      this.elHubTabRoutine.className = "pb-3 px-4 text-xs font-bold uppercase tracking-wider text-emerald-400 border-b-2 border-emerald-400 transition-colors";
      this.elHubTabNutrition.className = "pb-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white border-b-2 border-transparent transition-colors";
      this.elHubViewRoutine.classList.remove("hidden");
      this.elHubViewNutrition.classList.add("hidden");
    });

    this.bindEvent(this.elHubTabNutrition, "click", () => {
      this.elHubTabNutrition.className = "pb-3 px-4 text-xs font-bold uppercase tracking-wider text-emerald-400 border-b-2 border-emerald-400 transition-colors";
      this.elHubTabRoutine.className = "pb-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white border-b-2 border-transparent transition-colors";
      this.elHubViewNutrition.classList.remove("hidden");
      this.elHubViewRoutine.classList.add("hidden");
    });

    this.bindEvent("btn-start-interactive-workout", "click", () => {
      this.startInteractiveWorkout();
    });

    this.bindEvent("btn-trigger-rest-timer", "click", () => {
      this.startRestTimer(60);
    });

    this.bindEvent("btn-complete-workout-session", "click", () => {
      this.completeWorkoutSession();
    });

    // Quick Nutrition logs
    this.bindEvent("btn-quick-log-protein", "click", () => {
      this.quickLogNutrition("protein", 25);
    });
    this.bindEvent("btn-quick-log-water", "click", () => {
      this.quickLogNutrition("water", 0.5);
    });
    this.bindEvent("btn-quick-log-snack", "click", () => {
      this.quickLogNutrition("calories", 200);
    });

    // 11. Virtual Room Controls
    this.bindEvent("btn-exit-virtual-room", "click", () => {
      this.exitVirtualRoom();
    });

    this.bindEvent("btn-finish-virtual-session", "click", () => {
      this.finishVirtualSession();
    });

    this.bindEvent("btn-timer-toggle-play", "click", () => {
      if (this.virtualTimerIsRunning) {
        this.pauseVirtualTimer();
      } else {
        this.startVirtualTimer();
      }
    });

    this.bindEvent("btn-timer-reset", "click", () => {
      this.resetVirtualTimer();
    });

    this.bindEvent("btn-toggle-client-cam", "click", () => {
      this.toggleClientCamera();
    });

    this.bindEvent("btn-toggle-client-mic", "click", () => {
      this.toggleClientMic();
    });

    this.bindEvent("room-tab-checklist", "click", () => {
      document.getElementById("room-tab-checklist").className = "flex-1 py-1.5 text-xs font-bold rounded-lg bg-slate-800 text-emerald-400 transition-colors";
      document.getElementById("room-tab-chat").className = "flex-1 py-1.5 text-xs font-bold rounded-lg text-slate-400 hover:text-white transition-colors";
      document.getElementById("room-panel-checklist").classList.remove("hidden");
      document.getElementById("room-panel-chat").classList.add("hidden");
    });

    this.bindEvent("room-tab-chat", "click", () => {
      document.getElementById("room-tab-chat").className = "flex-1 py-1.5 text-xs font-bold rounded-lg bg-slate-800 text-emerald-400 transition-colors";
      document.getElementById("room-tab-checklist").className = "flex-1 py-1.5 text-xs font-bold rounded-lg text-slate-400 hover:text-white transition-colors";
      document.getElementById("room-panel-chat").classList.remove("hidden");
      document.getElementById("room-panel-checklist").classList.add("hidden");
    });

    this.bindEvent(this.elRoomChatForm, "submit", (e) => {
      e.preventDefault();
      const txt = this.elRoomChatInput.value.trim();
      if (!txt) return;
      this.sendRoomChatMessage(txt);
      this.elRoomChatInput.value = "";
    });

    // 12. Post-Session Review Controls
    this.elStarRatingButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = parseInt(btn.dataset.val, 10);
        this.selectedStarRating = val;
        this.updateStarRatingDisplay(val);
      });
    });

    document.querySelectorAll(".review-tag-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        chip.classList.toggle("border-emerald-500");
        chip.classList.toggle("bg-emerald-950/40");
        chip.classList.toggle("text-emerald-300");
        chip.classList.toggle("border-slate-700");
        chip.classList.toggle("bg-slate-950");
        chip.classList.toggle("text-slate-300");
      });
    });

    this.bindEvent(this.elFormSubmitReview, "submit", (e) => {
      e.preventDefault();
      this.submitVerifiedReview();
    });

    // 13. Progress Tracker Controls
    this.bindEvent(this.elFormLogWeight, "submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("input-new-weight");
      const val = parseFloat(input.value);
      if (val && val > 50) {
        this.logWeight(val);
        input.value = "";
      }
    });

    this.bindEvent("btn-open-log-pr", "click", () => {
      const exercise = prompt("Enter Exercise name (e.g. Barbell Squat, Deadlift):", "Barbell Squat");
      if (!exercise) return;
      const record = prompt(`Enter new PR for ${exercise} (e.g. 275 lbs):`, "275 lbs");
      if (!record) return;
      this.logPersonalRecord(exercise, record);
    });

    // Delegated Global Close / Cancel Listener for all static & dynamically injected modals & icons
    document.addEventListener("click", (e) => {
      const closeTrigger = e.target.closest(".btn-close-modal, .btn-cancel-modal, [data-dismiss='modal']");
      if (closeTrigger) {
        e.preventDefault();
        e.stopPropagation();
        const modal = closeTrigger.closest(".modal-backdrop") || closeTrigger.closest(".fixed") || document.querySelector(".modal-backdrop:not(.hidden)");
        if (modal) this.closeModal(modal);
      }
    });

    // Close on backdrop click
    [
      this.elModalProfile, this.elModalBooking, this.elModalBecomeTrainer,
      this.elModalAuth, this.elModalStripe, this.elModalDashboard,
      this.elModalClientHub, this.elModalPostReview, this.elModalProgressTracker
    ].forEach((modal) => {
      if (modal) {
        modal.addEventListener("click", (e) => {
          if (e.target === modal) this.closeModal(modal);
        });
      }
    });

    // ESC key
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.closeAllModalsAndDrawers();
    });
  }

  // ===================================================================
  // FEATURE 1: CLIENT WORKOUT & NUTRITION HUB
  // ===================================================================
  openClientHub(tab = "routine") {
    if (tab === "routine") {
      this.elHubTabRoutine.click();
    } else {
      this.elHubTabNutrition.click();
    }
    this.renderClientRoutines();
    this.renderNutrition();
    this.openModal(this.elModalClientHub);
    if (window.lucide) lucide.createIcons();
  }

  renderClientRoutines() {
    this.elHubExercisesList.innerHTML = this.routines.map((ex, exIdx) => `
      <div class="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-400 font-black text-xs flex items-center justify-center">
                ${exIdx + 1}
              </span>
              <h5 class="text-sm font-bold text-white">${ex.name}</h5>
            </div>
            <p class="text-xs text-slate-400 italic mt-0.5 ml-8">"${ex.cues}"</p>
          </div>
          <div class="flex items-center gap-2 self-start sm:self-auto ml-8 sm:ml-0 text-xs">
            <span class="bg-slate-900 border border-slate-700 px-2.5 py-1 rounded-lg text-slate-300 font-semibold">
              ${ex.targetSets} sets × ${ex.targetReps}
            </span>
            <span class="bg-emerald-950/80 border border-emerald-800/80 px-2.5 py-1 rounded-lg text-emerald-400 font-bold">
              ${ex.targetWeight}
            </span>
          </div>
        </div>

        <!-- Sets logger table -->
        <div class="ml-8 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          ${ex.sets.map((s, sIdx) => `
            <div class="p-2.5 rounded-xl border ${s.completed ? 'border-emerald-500/50 bg-emerald-950/20' : 'border-slate-800 bg-slate-900/60'} flex items-center justify-between">
              <div>
                <span class="text-[10px] uppercase font-bold text-slate-400">Set ${s.setNumber}</span>
                <div class="text-xs font-bold text-white">${s.weight > 0 ? s.weight + ' lbs' : 'BW'} × ${s.reps}</div>
              </div>
              <input type="checkbox" class="set-complete-checkbox rounded text-emerald-500 focus:ring-0 bg-slate-800 border-slate-700 cursor-pointer"
                     data-ex-idx="${exIdx}" data-set-idx="${sIdx}" ${s.completed ? 'checked' : ''}>
            </div>
          `).join('')}
        </div>
      </div>
    `).join("");

    // Bind checkboxes to save completion and play audio feedback
    this.elHubExercisesList.querySelectorAll(".set-complete-checkbox").forEach(cb => {
      cb.addEventListener("change", (e) => {
        const exIdx = parseInt(e.target.dataset.exIdx);
        const setIdx = parseInt(e.target.dataset.setIdx);
        this.routines[exIdx].sets[setIdx].completed = e.target.checked;
        this.saveData("coachpulse_routines", this.routines);

        if (e.target.checked) {
          this.playBeep(800, 0.12, "sine");
          this.showToast(`Set logged! Rest countdown activated.`, "info");
          this.startRestTimer(this.routines[exIdx].restSeconds || 60);
        }
      });
    });
  }

  renderNutrition() {
    const n = this.nutrition;
    document.getElementById("nutrition-calories-current").textContent = n.caloriesCurrent.toLocaleString();
    const calPct = Math.min(100, Math.round((n.caloriesCurrent / n.caloriesTarget) * 100));
    document.getElementById("bar-calories").style.width = calPct + "%";

    const pPct = Math.min(100, Math.round((n.proteinCurrent / n.proteinTarget) * 100));
    document.getElementById("text-protein-val").innerHTML = `${n.proteinCurrent}g <span class="text-xs font-normal text-slate-500">/ ${n.proteinTarget}g</span>`;
    document.getElementById("text-protein-pct").textContent = pPct + "%";
    document.getElementById("bar-protein").style.width = pPct + "%";

    const cPct = Math.min(100, Math.round((n.carbsCurrent / n.carbsTarget) * 100));
    document.getElementById("text-carbs-val").innerHTML = `${n.carbsCurrent}g <span class="text-xs font-normal text-slate-500">/ ${n.carbsTarget}g</span>`;
    document.getElementById("text-carbs-pct").textContent = cPct + "%";
    document.getElementById("bar-carbs").style.width = cPct + "%";

    const fPct = Math.min(100, Math.round((n.fatsCurrent / n.fatsTarget) * 100));
    document.getElementById("text-fats-val").innerHTML = `${n.fatsCurrent}g <span class="text-xs font-normal text-slate-500">/ ${n.fatsTarget}g</span>`;
    document.getElementById("text-fats-pct").textContent = fPct + "%";
    document.getElementById("bar-fats").style.width = fPct + "%";

    const wPct = Math.min(100, Math.round((n.waterCurrent / n.waterTarget) * 100));
    document.getElementById("text-water-val").innerHTML = `${n.waterCurrent.toFixed(1)}L <span class="text-xs font-normal text-slate-500">/ ${n.waterTarget}L</span>`;
    document.getElementById("text-water-pct").textContent = wPct + "%";
    document.getElementById("bar-water").style.width = wPct + "%";
  }

  startInteractiveWorkout() {
    this.elInteractiveLoggerPanel.classList.remove("hidden");
    this.playBeep(650, 0.2);
    this.showToast("Interactive workout session started!", "success");
    this.startRestTimer(60);
  }

  startRestTimer(seconds = 60) {
    clearInterval(this.loggerRestTimerInterval);
    this.loggerRestSeconds = seconds;

    const updateDisplay = () => {
      const mins = Math.floor(this.loggerRestSeconds / 60);
      const secs = this.loggerRestSeconds % 60;
      this.elLoggerRestTimerDisplay.textContent = 
        `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    updateDisplay();
    this.loggerRestTimerInterval = setInterval(() => {
      this.loggerRestSeconds--;
      updateDisplay();

      if (this.loggerRestSeconds <= 3 && this.loggerRestSeconds > 0) {
        this.playBeep(500, 0.1);
      } else if (this.loggerRestSeconds <= 0) {
        clearInterval(this.loggerRestTimerInterval);
        this.playBeep(900, 0.35);
        this.showToast("Rest interval complete! Ready for next set.", "success");
      }
    }, 1000);
  }

  completeWorkoutSession() {
    clearInterval(this.loggerRestTimerInterval);
    this.elInteractiveLoggerPanel.classList.add("hidden");
    this.playBeep(880, 0.4);

    // Update progress stats
    const currentCount = parseInt(localStorage.getItem("coachpulse_workouts_count") || "18") + 1;
    localStorage.setItem("coachpulse_workouts_count", currentCount.toString());
    const el = document.getElementById("stat-workouts-count");
    if (el) el.textContent = currentCount.toString();

    this.showToast(`Workout logged! Total completed: ${currentCount} sessions. Great work! 🔥`, "success");
  }

  quickLogNutrition(type, amount) {
    if (type === "protein") {
      this.nutrition.proteinCurrent += amount;
      this.nutrition.caloriesCurrent += amount * 4;
    } else if (type === "water") {
      this.nutrition.waterCurrent += amount;
    } else if (type === "calories") {
      this.nutrition.caloriesCurrent += amount;
    }
    this.saveData("coachpulse_nutrition", this.nutrition);
    this.renderNutrition();
    this.playBeep(700, 0.1);
    this.showToast(`Logged +${amount} ${type}! Targets updated.`, "success");
  }

  // ===================================================================
  // FEATURE 2: LIVE VIRTUAL COACHING ROOM (1-on-1 Video Session)
  // ===================================================================
  launchVirtualRoom(sessionData) {
    this.activeVirtualSession = sessionData;
    const trainerFirstName = (sessionData.trainerName || "Elena").split(" ")[0];
    this.elRoomCoachTitle.textContent = `Live Coaching with ${sessionData.trainerName}`;
    this.elRoomTrainerNameDisplay.textContent = `${sessionData.trainerName} • ${sessionData.trainerTitle || 'Certified Coach'}`;
    this.elRoomStreamCoachName.textContent = `Coach ${sessionData.trainerName}`;
    if (sessionData.trainerImage) {
      this.elVirtualCoachStreamImg.src = sessionData.trainerImage;
    }

    // Reset room chat with active coach greeting
    if (this.elRoomChatMessages) {
      this.elRoomChatMessages.innerHTML = `
        <div class="p-2.5 rounded-xl bg-slate-800 text-slate-200">
          <span class="font-bold text-emerald-400 block text-[10px]">Coach ${this.escapeHtml(trainerFirstName)}:</span>
          Welcome! Let's get through dynamic warmups first. Let me know when you feel ready for working sets.
        </div>
      `;
    }

    // Populate Movement Agenda Checklist
    this.elRoomChecklistItems.innerHTML = [
      { name: "Dynamic Warmup (World's Greatest Stretch)", completed: true },
      { name: "Barbell Back Squat - Warmup sets", completed: true },
      { name: "Working Sets: 4x8 @ 185 lbs (Form Check)", completed: false },
      { name: "Romanian Deadlift: 3x10 (Hip Hinge)", completed: false },
      { name: "Core & Mobility Cooldown", completed: false }
    ].map((item) => `
      <label class="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-200 cursor-pointer hover:border-slate-700 transition-colors">
        <input type="checkbox" ${item.completed ? 'checked' : ''} class="rounded text-emerald-500 focus:ring-0 bg-slate-800 border-slate-700">
        <span>${item.name}</span>
      </label>
    `).join("");

    // Start Webcam
    this.setupWebcamStream();

    // Start 45:00 session countdown clock
    clearInterval(this.virtualClockInterval);
    this.virtualClockSeconds = 45 * 60;
    const updateSessionClock = () => {
      if (!this.elRoomSessionClock) return;
      const m = Math.floor(this.virtualClockSeconds / 60);
      const s = this.virtualClockSeconds % 60;
      this.elRoomSessionClock.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };
    updateSessionClock();
    this.virtualClockInterval = setInterval(() => {
      if (this.virtualClockSeconds > 0) {
        this.virtualClockSeconds--;
        updateSessionClock();
      }
    }, 1000);

    // Start 45s interval timer
    this.virtualTimerSeconds = 45;
    this.virtualTimerMode = "WORK";
    this.virtualRound = 3;
    this.virtualTotalRounds = 5;
    if (this.elHudTimerModeLabel) this.elHudTimerModeLabel.textContent = "WORK INTERVAL";
    if (this.elHudTimerDigits) this.elHudTimerDigits.className = "text-4xl font-black font-mono text-emerald-400";
    if (this.elHudRoundLabel) this.elHudRoundLabel.textContent = `${this.virtualRound} / ${this.virtualTotalRounds}`;
    this.updateVirtualTimerHUD();
    this.startVirtualTimer();

    this.openModal(this.elModalVirtualRoom);
    if (window.lucide) lucide.createIcons();
    this.showToast("Joined Live 1-on-1 Workout Room!", "success");
  }

  async setupWebcamStream() {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        this.clientMediaStream = stream;
        this.elClientWebcamVideo.srcObject = stream;
        this.elClientWebcamVideo.classList.remove("hidden");
        this.elClientWebcamFallback.classList.add("hidden");
        return;
      }
    } catch (err) {
      console.log("Webcam permission unavailable, utilizing athletic client preview fallback.");
    }
    this.elClientWebcamVideo.classList.add("hidden");
    this.elClientWebcamFallback.classList.remove("hidden");
  }

  toggleClientCamera() {
    if (this.clientMediaStream) {
      const videoTrack = this.clientMediaStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        this.showToast(`Camera ${videoTrack.enabled ? 'Enabled' : 'Muted'}`, "info");
      }
    } else {
      this.showToast("Camera feed toggled", "info");
    }
  }

  toggleClientMic() {
    if (this.clientMediaStream) {
      const audioTrack = this.clientMediaStream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        this.showToast(`Microphone ${audioTrack.enabled ? 'Unmuted' : 'Muted'}`, "info");
      }
    } else {
      this.showToast("Microphone toggled", "info");
    }
  }

  setVirtualTimerButtonIcon(iconName) {
    const toggleBtn = document.getElementById("btn-timer-toggle-play");
    if (toggleBtn) {
      toggleBtn.innerHTML = `<i data-lucide="${iconName}" id="icon-timer-toggle" class="w-4 h-4 fill-slate-950"></i>`;
      if (window.lucide) lucide.createIcons();
    }
  }

  startVirtualTimer() {
    this.virtualTimerIsRunning = true;
    this.setVirtualTimerButtonIcon("pause");
    clearInterval(this.virtualTimerInterval);

    this.virtualTimerInterval = setInterval(() => {
      this.virtualTimerSeconds--;
      this.updateVirtualTimerHUD();

      // Audio beeps on 3, 2, 1, 0
      if (this.virtualTimerSeconds <= 3 && this.virtualTimerSeconds > 0) {
        this.playBeep(520, 0.12);
      } else if (this.virtualTimerSeconds <= 0) {
        if (this.virtualTimerMode === "WORK") {
          this.virtualTimerMode = "REST";
          this.virtualTimerSeconds = 15;
          this.playBeep(750, 0.3);
          this.elHudTimerModeLabel.textContent = "REST INTERVAL";
          this.elHudTimerDigits.className = "text-4xl font-black font-mono text-cyan-400";
          this.elRoomLiveFormCue.textContent = '"Shake out the legs and take deep belly breaths. Next round begins in 15 seconds."';
          this.updateVirtualTimerHUD();
        } else {
          this.virtualTimerMode = "WORK";
          this.virtualTimerSeconds = 45;
          this.virtualRound = Math.min(this.virtualTotalRounds, this.virtualRound + 1);
          this.playBeep(920, 0.35);
          this.elHudTimerModeLabel.textContent = "WORK INTERVAL";
          this.elHudTimerDigits.className = "text-4xl font-black font-mono text-emerald-400";
          this.elHudRoundLabel.textContent = `${this.virtualRound} / ${this.virtualTotalRounds}`;
          this.elRoomLiveFormCue.textContent = '"Round start! Keep hips back, explosive drive upward through your heels!"';
          this.updateVirtualTimerHUD();
        }
      }
    }, 1000);
  }

  pauseVirtualTimer() {
    this.virtualTimerIsRunning = false;
    clearInterval(this.virtualTimerInterval);
    this.setVirtualTimerButtonIcon("play");
  }

  resetVirtualTimer() {
    this.pauseVirtualTimer();
    this.virtualTimerSeconds = 45;
    this.virtualTimerMode = "WORK";
    this.elHudTimerModeLabel.textContent = "WORK INTERVAL";
    this.elHudTimerDigits.className = "text-4xl font-black font-mono text-emerald-400";
    this.updateVirtualTimerHUD();
  }

  updateVirtualTimerHUD() {
    const mins = Math.floor(this.virtualTimerSeconds / 60);
    const secs = this.virtualTimerSeconds % 60;
    this.elHudTimerDigits.textContent = 
      `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  sendRoomChatMessage(text) {
    const msgDiv = document.createElement("div");
    msgDiv.className = "p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-200 text-xs ml-4";
    msgDiv.innerHTML = `<span class="font-bold text-emerald-400 block text-[10px]">You:</span> ${this.escapeHtml(text)}`;
    this.elRoomChatMessages.appendChild(msgDiv);
    this.elRoomChatMessages.scrollTop = this.elRoomChatMessages.scrollHeight;

    const coachFirstName = this.activeVirtualSession && this.activeVirtualSession.trainerName
      ? this.activeVirtualSession.trainerName.split(" ")[0]
      : "Elena";

    setTimeout(() => {
      const coachReply = document.createElement("div");
      coachReply.className = "p-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs mr-4";
      coachReply.innerHTML = `<span class="font-bold text-emerald-400 block text-[10px]">Coach ${this.escapeHtml(coachFirstName)}:</span> Roger that! Form looked super crisp on that last set. Let's finish strong!`;
      this.elRoomChatMessages.appendChild(coachReply);
      this.elRoomChatMessages.scrollTop = this.elRoomChatMessages.scrollHeight;
    }, 1200);
  }

  exitVirtualRoom() {
    clearInterval(this.virtualTimerInterval);
    clearInterval(this.virtualClockInterval);
    if (this.clientMediaStream) {
      this.clientMediaStream.getTracks().forEach(t => t.stop());
      this.clientMediaStream = null;
    }
    this.closeModal(this.elModalVirtualRoom);
    this.showToast("Left virtual workout room", "info");
  }

  finishVirtualSession() {
    clearInterval(this.virtualTimerInterval);
    clearInterval(this.virtualClockInterval);
    if (this.clientMediaStream) {
      this.clientMediaStream.getTracks().forEach(t => t.stop());
      this.clientMediaStream = null;
    }
    this.closeModal(this.elModalVirtualRoom);

    const trainerToReview = this.trainers.find(t => 
      this.activeVirtualSession && t.name.toLowerCase().includes(this.activeVirtualSession.trainerName.toLowerCase().split(" ")[0])
    ) || this.trainers[0];

    this.openPostSessionReview(trainerToReview);
  }

  // ===================================================================
  // FEATURE 3: TRAINER CALENDAR & AVAILABILITY MANAGER
  // ===================================================================
  renderAvailabilitySettings() {
    const avail = this.coachAvailability;
    document.getElementById("coach-slot-duration").value = avail.slotDuration || "60";
    document.getElementById("coach-buffer-time").value = avail.bufferTime || "15";

    this.elCoachDaysContainer.innerHTML = avail.days.map((d, idx) => `
      <div class="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs">
        <label class="flex items-center gap-2.5 cursor-pointer">
          <input type="checkbox" class="day-toggle-cb rounded text-emerald-500 bg-slate-800 border-slate-700" 
                 data-idx="${idx}" ${d.active ? 'checked' : ''}>
          <span class="font-bold ${d.active ? 'text-white' : 'text-slate-500'}">${d.day}</span>
        </label>
        <div class="flex items-center gap-2">
          <select class="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-slate-300 day-start-select" 
                  data-idx="${idx}" ${!d.active ? 'disabled' : ''}>
            <option value="07:00 AM" ${d.start === '07:00 AM' ? 'selected' : ''}>07:00 AM</option>
            <option value="08:00 AM" ${d.start === '08:00 AM' ? 'selected' : ''}>08:00 AM</option>
            <option value="09:00 AM" ${d.start === '09:00 AM' ? 'selected' : ''}>09:00 AM</option>
          </select>
          <span class="text-slate-500">to</span>
          <select class="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-slate-300 day-end-select" 
                  data-idx="${idx}" ${!d.active ? 'disabled' : ''}>
            <option value="04:00 PM" ${d.end === '04:00 PM' ? 'selected' : ''}>04:00 PM</option>
            <option value="05:00 PM" ${d.end === '05:00 PM' ? 'selected' : ''}>05:00 PM</option>
            <option value="06:00 PM" ${d.end === '06:00 PM' ? 'selected' : ''}>06:00 PM</option>
            <option value="08:00 PM" ${d.end === '08:00 PM' ? 'selected' : ''}>08:00 PM</option>
          </select>
        </div>
      </div>
    `).join("");

    this.renderBlockedDates();

    // Bind change listeners
    this.elCoachDaysContainer.querySelectorAll(".day-toggle-cb").forEach(cb => {
      cb.addEventListener("change", (e) => {
        const idx = parseInt(e.target.dataset.idx, 10);
        this.coachAvailability.days[idx].active = e.target.checked;
        this.renderAvailabilitySettings();
      });
    });

    this.elCoachDaysContainer.querySelectorAll(".day-start-select").forEach(sel => {
      sel.addEventListener("change", (e) => {
        const idx = parseInt(e.target.dataset.idx, 10);
        this.coachAvailability.days[idx].start = e.target.value;
      });
    });

    this.elCoachDaysContainer.querySelectorAll(".day-end-select").forEach(sel => {
      sel.addEventListener("change", (e) => {
        const idx = parseInt(e.target.dataset.idx, 10);
        this.coachAvailability.days[idx].end = e.target.value;
      });
    });
  }

  renderBlockedDates() {
    const list = document.getElementById("coach-blocked-dates-list");
    if (!this.coachAvailability.blockedDates || this.coachAvailability.blockedDates.length === 0) {
      list.innerHTML = `<span class="text-[11px] text-slate-500">No blocked dates.</span>`;
      return;
    }

    list.innerHTML = this.coachAvailability.blockedDates.map(dateStr => `
      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-900 border border-rose-500/30 text-rose-300 rounded-lg text-xs font-semibold">
        <i data-lucide="calendar-x" class="w-3.5 h-3.5"></i> ${dateStr}
        <button class="remove-block-date-btn text-slate-400 hover:text-white ml-1" data-date="${dateStr}">&times;</button>
      </span>
    `).join("");

    list.querySelectorAll(".remove-block-date-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        this.removeBlockedDate(btn.dataset.date);
      });
    });
    if (window.lucide) lucide.createIcons();
  }

  saveAvailabilitySettings() {
    this.coachAvailability.slotDuration = parseInt(document.getElementById("coach-slot-duration").value) || 60;
    this.coachAvailability.bufferTime = parseInt(document.getElementById("coach-buffer-time").value) || 15;
    this.saveData("coachpulse_coach_availability", this.coachAvailability);
    this.showToast("Coach working hours & availability saved successfully!", "success");
  }

  addBlockedDate(dateStr) {
    if (!this.coachAvailability.blockedDates.includes(dateStr)) {
      this.coachAvailability.blockedDates.push(dateStr);
      this.saveData("coachpulse_coach_availability", this.coachAvailability);
      this.renderBlockedDates();
      this.showToast(`Blocked date ${dateStr} added`, "info");
    }
  }

  removeBlockedDate(dateStr) {
    this.coachAvailability.blockedDates = this.coachAvailability.blockedDates.filter(d => d !== dateStr);
    this.saveData("coachpulse_coach_availability", this.coachAvailability);
    this.renderBlockedDates();
    this.showToast(`Removed blocked date ${dateStr}`, "info");
  }

  // ===================================================================
  // FEATURE 4: CLIENT REVIEWS & TRANSFORMATION TRACKER
  // ===================================================================
  openPostSessionReview(trainer) {
    this.activeReviewTrainer = trainer;
    this.elReviewModalCoachName.textContent = `Leave feedback for ${trainer.name} (${trainer.title})`;
    this.selectedStarRating = 5;
    this.updateStarRatingDisplay(5);
    this.openModal(this.elModalPostReview);
    if (window.lucide) lucide.createIcons();
  }

  updateStarRatingDisplay(val) {
    this.elStarRatingButtons.forEach(btn => {
      const btnVal = parseInt(btn.dataset.val, 10);
      const icon = btn.querySelector("i, svg");
      if (btnVal <= val) {
        btn.className = "star-rating-btn text-amber-400 p-1 scale-110";
        if (icon) icon.setAttribute("class", "w-7 h-7 fill-amber-400 text-amber-400 pointer-events-none");
      } else {
        btn.className = "star-rating-btn text-slate-600 p-1";
        if (icon) icon.setAttribute("class", "w-7 h-7 fill-transparent text-slate-600 pointer-events-none");
      }
    });

    const labels = {
      5: "5.0 - Exceptional Experience! Highly recommend.",
      4: "4.0 - Great session, solid coaching cues.",
      3: "3.0 - Good workout, met expectations.",
      2: "2.0 - Room for improvement.",
      1: "1.0 - Did not meet expectations."
    };
    this.elStarRatingText.textContent = labels[val] || `${val}.0 Rating`;
  }

  submitVerifiedReview() {
    if (!this.activeReviewTrainer) return;

    const comment = document.getElementById("review-comment-input").value.trim();
    const activeTags = Array.from(document.querySelectorAll(".review-tag-chip.border-emerald-500"))
      .map(chip => chip.textContent.replace("✓", "").trim());

    const authorName = this.currentUser ? this.currentUser.name : "Verified Client";

    const newReview = {
      author: authorName,
      rating: this.selectedStarRating,
      date: "Just now",
      comment: comment + (activeTags.length > 0 ? ` [Key Highlights: ${activeTags.join(", ")}]` : "")
    };

    const trainer = this.trainers.find(t => t.id === this.activeReviewTrainer.id);
    if (trainer) {
      trainer.reviews = trainer.reviews || [];
      const prevCount = trainer.reviewCount || trainer.reviews.length || 0;
      const prevRating = trainer.rating || 5;
      trainer.reviews.unshift(newReview);
      trainer.reviewCount = prevCount + 1;

      // Weighted rating average preserves existing review history
      trainer.rating = parseFloat((((prevRating * prevCount) + newReview.rating) / trainer.reviewCount).toFixed(2));

      this.saveData("coachpulse_trainers", this.trainers);
      this.render();
    }

    this.closeModal(this.elModalPostReview);
    document.getElementById("review-comment-input").value = "";
    this.playBeep(850, 0.25);
    const coachName = trainer ? trainer.name : this.activeReviewTrainer.name;
    this.showToast(`Thank you! Your verified review for ${coachName} is published.`, "success");
  }

  // Progress Tracker
  openProgressTracker() {
    this.renderProgressTracker();
    this.openModal(this.elModalProgressTracker);
    if (window.lucide) lucide.createIcons();
  }

  renderProgressTracker() {
    const history = this.progressHistory;
    if (history && history.length > 0) {
      const latest = history[history.length - 1];
      const first = history[0];

      document.getElementById("stat-current-weight").textContent = `${latest.weight.toFixed(1)} lbs`;
      const diff = latest.weight - first.weight;
      const diffText = diff <= 0 ? `${diff.toFixed(1)} lbs total` : `+${diff.toFixed(1)} lbs total`;
      const diffEl = document.getElementById("stat-weight-diff");
      if (diffEl) {
        diffEl.textContent = diffText;
        diffEl.className = diff <= 0 ? "text-[10px] text-emerald-400 font-bold" : "text-[10px] text-cyan-400 font-bold";
      }
    }

    const workoutsEl = document.getElementById("stat-workouts-count");
    if (workoutsEl) {
      workoutsEl.textContent = localStorage.getItem("coachpulse_workouts_count") || "18";
    }

    // Render SVG Trend Chart
    this.renderWeightTrendChart(history);

    // Render PRs
    this.elPrCardsGrid.innerHTML = this.personalRecords.map(pr => `
      <div class="p-3 bg-slate-900 border border-slate-800 rounded-xl">
        <span class="text-[10px] uppercase font-bold text-slate-400 block truncate">${this.escapeHtml(pr.exercise)}</span>
        <h5 class="text-base font-black text-white mt-0.5">${this.escapeHtml(pr.record)}</h5>
        <span class="text-[10px] text-emerald-400 font-medium">Logged: ${this.escapeHtml(pr.date)}</span>
      </div>
    `).join("");
  }

  renderWeightTrendChart(history) {
    if (!history || history.length === 0) return;

    const weights = history.map(h => h.weight);
    const minW = Math.min(...weights) - 2;
    const maxW = Math.max(...weights) + 2;
    const range = maxW - minW || 1;

    const width = 600;
    const height = 150;
    const padding = 25;

    const points = history.map((item, idx) => {
      const x = history.length === 1
        ? width / 2
        : padding + (idx / (history.length - 1)) * (width - 2 * padding);
      const y = height - padding - ((item.weight - minW) / range) * (height - 2 * padding);
      return { x, y, ...item };
    });

    const pathD = points.reduce((acc, p, idx) => 
      idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`, "");

    const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

    this.elWeightTrendChartContainer.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" class="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#10b981" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#10b981" stop-opacity="0.0"/>
          </linearGradient>
        </defs>

        <!-- Baseline Gridlines -->
        <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="#334155" stroke-dasharray="4"/>
        <line x1="${padding}" y1="${padding}" x2="${width - padding}" y2="${padding}" stroke="#334155" stroke-dasharray="4"/>

        <!-- Filled Gradient Area -->
        <path d="${areaD}" fill="url(#chartGradient)"/>

        <!-- Stroke Line -->
        <path d="${pathD}" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round"/>

        <!-- Data Point Nodes -->
        ${points.map(p => `
          <circle cx="${p.x}" cy="${p.y}" r="5" fill="#0f172a" stroke="#10b981" stroke-width="3"/>
          <text x="${p.x}" y="${p.y - 10}" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">
            ${p.weight}
          </text>
          <text x="${p.x}" y="${height - 8}" fill="#94a3b8" font-size="10" text-anchor="middle">
            ${p.date}
          </text>
        `).join('')}
      </svg>
    `;
  }

  logWeight(weight) {
    const today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
    this.progressHistory.push({ date: today, weight });
    this.saveData("coachpulse_progress_history", this.progressHistory);
    this.renderProgressTracker();
    this.playBeep(750, 0.15);
    this.showToast(`Logged bodyweight: ${weight} lbs! Progress graph updated.`, "success");
  }

  logPersonalRecord(exercise, record) {
    const today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const existing = this.personalRecords.find(p => p.exercise.toLowerCase() === exercise.toLowerCase());
    if (existing) {
      existing.record = record;
      existing.date = today;
    } else {
      this.personalRecords.push({ exercise, record, icon: "award", date: today });
    }
    this.saveData("coachpulse_prs", this.personalRecords);
    this.renderProgressTracker();
    this.playBeep(900, 0.3);
    this.showToast(`New Personal Record added for ${exercise}! 🏆`, "success");
  }

  // ===================================================================
  // AUTHENTICATION & STRIPE
  // ===================================================================
  loginUser(user) {
    this.currentUser = user;
    this.saveData("coachpulse_current_user", user);
    this.updateUserUI();
    this.closeModal(this.elModalAuth);
    this.showToast(`Signed in as ${user.name} (${user.role === 'trainer' ? 'Coach' : 'Client'})`, "success");

    if (this.isBackendOnline) {
      fetch(`${this.apiBaseUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email, name: user.name, role: user.role })
      }).catch(err => console.log("Backend notice:", err));
    }
  }

  updateUserUI() {
    if (this.currentUser) {
      this.elBtnOpenAuth.classList.add("hidden");
      this.elUserMenuContainer.classList.remove("hidden");
      this.elUserDisplayName.textContent = this.currentUser.name.split(" ")[0];
      this.elUserRoleBadge.textContent = this.currentUser.role === "trainer" ? "Coach" : "Client";
      this.elUserRoleBadge.className = this.currentUser.role === "trainer"
        ? "text-[10px] uppercase font-extrabold px-1.5 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800"
        : "text-[10px] uppercase font-extrabold px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800";
      
      this.elUserAvatar.src = this.currentUser.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80";
      this.elDropdownFullName.textContent = this.currentUser.name;
      this.elDropdownEmail.textContent = this.currentUser.email;

      if (this.currentUser.role === "trainer") {
        this.elDropdownLinkDashboard.classList.remove("hidden");
      } else {
        this.elDropdownLinkDashboard.classList.add("hidden");
      }
    } else {
      this.elBtnOpenAuth.classList.remove("hidden");
      this.elUserMenuContainer.classList.add("hidden");
      this.elDropdownLinkDashboard.classList.add("hidden");
    }
    if (window.lucide) lucide.createIcons();
  }

  setupStripeInputs() {
    this.elStripeCardNumber.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, "").substring(0, 16);
      val = val.replace(/(.{4})/g, "$1 ").trim();
      e.target.value = val;

      if (val.startsWith("4")) {
        this.elCardBrandIcon.textContent = "VISA";
        this.elCardBrandIcon.className = "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-xs font-bold text-blue-400";
      } else if (val.startsWith("5")) {
        this.elCardBrandIcon.textContent = "MASTERCARD";
        this.elCardBrandIcon.className = "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-xs font-bold text-amber-400";
      } else if (val.startsWith("3")) {
        this.elCardBrandIcon.textContent = "AMEX";
        this.elCardBrandIcon.className = "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-xs font-bold text-cyan-400";
      } else {
        this.elCardBrandIcon.textContent = "CARD";
        this.elCardBrandIcon.className = "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-xs font-bold text-slate-400";
      }
    });

    this.elStripeCardExpiry.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, "").substring(0, 4);
      if (val.length >= 3) {
        val = val.substring(0, 2) + "/" + val.substring(2);
      }
      e.target.value = val;
    });

    document.getElementById("btn-fill-stripe-test-card").addEventListener("click", () => {
      this.elStripeCardNumber.value = "4242 4242 4242 4242";
      this.elStripeCardExpiry.value = "12/28";
      this.elStripeCardCvc.value = "982";
      this.elStripeCardName.value = this.currentUser ? this.currentUser.name : "Alex Rivera";
      this.elCardBrandIcon.textContent = "VISA";
      this.elCardBrandIcon.className = "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-xs font-bold text-blue-400";
      this.showToast("Stripe Test Card 4242 inserted", "info");
    });

    this.bindEvent("btn-apply-promo", "click", () => {
      const code = this.elPromoInput.value.trim().toUpperCase();
      if (code === "FIT2026" || code === "COACH15") {
        this.appliedDiscount = 15;
        this.elPromoStatusMsg.textContent = "✓ Promo Applied: $15.00 discount!";
        this.elPromoStatusMsg.className = "text-[11px] text-emerald-400 mt-1";
        this.updateStripeCheckoutSummary();
        this.showToast("Promo code activated: -$15.00", "success");
      } else if (code) {
        this.elPromoStatusMsg.textContent = "Invalid code. Try FIT2026";
        this.elPromoStatusMsg.className = "text-[11px] text-rose-400 mt-1";
      }
    });

    this.elFormStripe.addEventListener("submit", (e) => {
      e.preventDefault();
      this.processStripePayment();
    });
  }

  openStripeCheckout(bookingContext) {
    this.pendingCheckout = bookingContext;
    this.appliedDiscount = 0;
    this.elPromoInput.value = "";
    this.elPromoStatusMsg.classList.add("hidden");

    this.updateStripeCheckoutSummary();
    this.closeModal(this.elModalBooking);
    this.openModal(this.elModalStripe);
  }

  updateStripeCheckoutSummary() {
    if (!this.pendingCheckout) return;

    const baseAmount = this.pendingCheckout.price;
    const discount = Math.min(this.appliedDiscount, baseAmount);
    const total = Math.max(0, baseAmount - discount);

    this.elStripeDetails.innerHTML = `
      <div class="flex justify-between items-center text-slate-300">
        <span>Session with <strong>${this.pendingCheckout.trainerName}</strong></span>
        <span class="font-bold text-white">$${baseAmount.toFixed(2)}</span>
      </div>
      <div class="flex justify-between items-center text-slate-400 text-[11px]">
        <span>Format: ${this.pendingCheckout.sessionType}</span>
        <span>Scheduled: ${this.pendingCheckout.date}</span>
      </div>
      <div class="flex justify-between items-center text-slate-400 text-[11px]">
        <span>CoachPulse Platform Fee</span>
        <span class="text-emerald-400 font-semibold">$0.00 (Waived)</span>
      </div>
      ${discount > 0 ? `
        <div class="flex justify-between items-center text-emerald-400 font-bold text-xs pt-1">
          <span>Promo Discount</span>
          <span>-$${discount.toFixed(2)}</span>
        </div>
      ` : ''}
      <div class="border-t border-slate-800 pt-2 flex justify-between items-center text-sm font-extrabold text-white">
        <span>Total Due Now</span>
        <span class="text-indigo-400 text-base">$${total.toFixed(2)} USD</span>
      </div>
    `;

    this.elStripePayLabel.textContent = `Pay $${total.toFixed(2)} with Stripe`;
    this.pendingCheckout.finalAmount = total;
  }

  async processStripePayment() {
    const btn = document.getElementById("btn-submit-stripe");
    const originalText = this.elStripePayLabel.textContent;

    btn.disabled = true;
    this.elStripePayLabel.innerHTML = `<span class="inline-block animate-spin mr-2">◌</span> Processing with Stripe...`;

    const txId = "pi_3M" + Math.random().toString(36).substring(2, 10).toUpperCase();
    const chargeId = "ch_" + Math.random().toString(36).substring(2, 10).toUpperCase();
    const last4 = this.elStripeCardNumber.value.replace(/\s+/g, "").slice(-4) || "4242";

    if (this.isBackendOnline) {
      try {
        await fetch(`${this.apiBaseUrl}/checkout/create-payment-intent`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount: Math.round(this.pendingCheckout.finalAmount * 100),
            trainerId: this.pendingCheckout.trainerId,
            sessionType: this.pendingCheckout.sessionType,
            clientEmail: this.pendingCheckout.clientEmail
          })
        });
      } catch (err) {}
    }

    setTimeout(() => {
      btn.disabled = false;
      this.elStripePayLabel.textContent = originalText;

      const receipt = {
        id: "rcpt-" + Date.now(),
        transactionId: txId,
        chargeId: chargeId,
        amount: this.pendingCheckout.finalAmount,
        currency: "USD",
        trainerName: this.pendingCheckout.trainerName,
        sessionType: this.pendingCheckout.sessionType,
        cardBrand: this.elCardBrandIcon.textContent || "VISA",
        last4: last4,
        clientName: this.pendingCheckout.clientName,
        clientEmail: this.pendingCheckout.clientEmail,
        date: new Date().toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' }),
        status: "succeeded"
      };

      this.receipts.unshift(receipt);
      this.saveData("coachpulse_receipts", this.receipts);

      const bookingData = {
        ...this.pendingCheckout,
        id: "book-" + Date.now(),
        paymentStatus: "Paid via Stripe",
        transactionId: txId,
        amountPaid: this.pendingCheckout.finalAmount,
        receiptId: receipt.id,
        createdAt: new Date().toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' })
      };

      this.bookings.unshift(bookingData);
      this.saveData("coachpulse_bookings", this.bookings);
      this.updateCounters();

      if (this.isBackendOnline) {
        fetch(`${this.apiBaseUrl}/bookings`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(bookingData)
        }).catch(err => console.log("Backend booking sync notice:", err));
      }

      this.closeModal(this.elModalStripe);
      this.openModal(this.elModalBooking);
      this.renderBookingSuccess(bookingData, receipt);
      this.showToast("Stripe Payment Succeeded!", "success");
    }, 1400);
  }

  // Booking Flow with Price Detection & Coach Availability
  openBookingModal(trainer) {
    this.selectedBookingTrainer = trainer;

    const blockedSet = new Set(this.coachAvailability?.blockedDates || []);
    const dates = [];
    const now = new Date();
    let offset = 1;
    while (dates.length < 5 && offset <= 21) {
      const d = new Date(now);
      d.setDate(d.getDate() + offset);
      const iso = d.toISOString().split("T")[0];
      if (!blockedSet.has(iso)) {
        dates.push({
          label: d.toLocaleDateString("en-US", { weekday: 'short', month: 'short', day: 'numeric' }),
          val: iso
        });
      }
      offset++;
    }

    const timeSlots = ["08:00 AM", "09:30 AM", "11:00 AM", "02:00 PM", "04:30 PM", "06:00 PM"];
    const defaultClientName = this.escapeHtml(this.currentUser ? this.currentUser.name : "");
    const defaultClientEmail = this.escapeHtml(this.currentUser ? this.currentUser.email : "");

    this.elBookingBody.innerHTML = `
      <div class="text-center mb-6">
        <img src="${this.escapeHtml(trainer.image)}" alt="${this.escapeHtml(trainer.name)}" class="w-16 h-16 rounded-2xl object-cover mx-auto mb-3 border-2 border-emerald-500/50">
        <h3 class="text-xl font-bold text-white">Schedule with ${this.escapeHtml(trainer.name)}</h3>
        <p class="text-xs text-slate-400">${this.escapeHtml(trainer.title)} • $${trainer.rate}/hr</p>
      </div>

      <form id="form-booking-flow" class="space-y-5">
        <div>
          <label class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">1. Choose Session Format</label>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label class="session-type-option border border-emerald-500 bg-emerald-950/20 p-3 rounded-xl cursor-pointer flex items-center justify-between transition-all">
              <div>
                <div class="text-sm font-bold text-white">Free Discovery Call</div>
                <div class="text-[11px] text-emerald-400">15 mins • $0 (Introductory)</div>
              </div>
              <input type="radio" name="sessionType" value="Free 15-min Discovery Call" data-price="0" checked class="text-emerald-500 focus:ring-0">
            </label>

            <label class="session-type-option border border-slate-700 bg-slate-950 p-3 rounded-xl cursor-pointer flex items-center justify-between transition-all">
              <div>
                <div class="text-sm font-bold text-white">1-on-1 Workout</div>
                <div class="text-[11px] text-slate-400">60 mins • $${trainer.rate} via Stripe</div>
              </div>
              <input type="radio" name="sessionType" value="60-min 1-on-1 Workout" data-price="${trainer.rate}" class="text-emerald-500 focus:ring-0">
            </label>
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">2. Pick a Date</label>
          <div class="grid grid-cols-3 sm:grid-cols-5 gap-2">
            ${dates.map((d, idx) => `
              <label class="border ${idx === 0 ? 'border-emerald-500 bg-emerald-950/30' : 'border-slate-800 bg-slate-950'} hover:border-slate-700 text-center p-2 rounded-xl cursor-pointer transition-all date-chip">
                <input type="radio" name="bookingDate" value="${d.label}" ${idx === 0 ? 'checked' : ''} class="hidden">
                <span class="block text-xs font-bold text-white">${d.label.split(',')[0]}</span>
                <span class="block text-[11px] text-slate-400">${d.label.split(',')[1] || ''}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">3. Available Time Slots</label>
          <div class="grid grid-cols-3 gap-2">
            ${timeSlots.map((slot, idx) => `
              <label class="border ${idx === 1 ? 'border-emerald-500 bg-emerald-950/30 text-emerald-300' : 'border-slate-800 bg-slate-950 text-slate-300'} hover:border-slate-700 text-center py-2 px-1 rounded-xl cursor-pointer text-xs font-semibold transition-all slot-chip">
                <input type="radio" name="bookingSlot" value="${slot}" ${idx === 1 ? 'checked' : ''} class="hidden">
                ${slot}
              </label>
            `).join('')}
          </div>
        </div>

        <div class="space-y-3 pt-2 border-t border-slate-800">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs text-slate-400 mb-1">Your Full Name *</label>
              <input type="text" name="clientName" required value="${defaultClientName}" placeholder="Alex Rivera" class="w-full bg-slate-950 border border-slate-700 text-sm text-white rounded-xl px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none">
            </div>
            <div>
              <label class="block text-xs text-slate-400 mb-1">Email Address *</label>
              <input type="email" name="clientEmail" required value="${defaultClientEmail}" placeholder="alex@example.com" class="w-full bg-slate-950 border border-slate-700 text-sm text-white rounded-xl px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none">
            </div>
          </div>

          <div>
            <label class="block text-xs text-slate-400 mb-1">Your Primary Goal or Any Injuries (optional)</label>
            <input type="text" name="clientGoal" placeholder="e.g. Fat loss, fix shoulder impingement, strength program" class="w-full bg-slate-950 border border-slate-700 text-sm text-white rounded-xl px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none">
          </div>
        </div>

        <div class="flex items-center gap-3 pt-2">
          <button type="button" class="btn-cancel-modal flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-sm rounded-xl transition-all">
            Cancel
          </button>
          <button type="submit" id="btn-booking-next" class="flex-1 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2">
            <span>Book Free Discovery Call</span>
          </button>
        </div>
      </form>
    `;

    const form = document.getElementById("form-booking-flow");
    const nextBtn = document.getElementById("btn-booking-next");
    const typeRadios = form.querySelectorAll("input[name='sessionType']");

    typeRadios.forEach(r => {
      r.addEventListener("change", () => {
        form.querySelectorAll(".session-type-option").forEach(opt => {
          opt.classList.remove("border-emerald-500", "bg-emerald-950/20");
          opt.classList.add("border-slate-700", "bg-slate-950");
        });
        const parentOpt = r.closest(".session-type-option");
        if (parentOpt) {
          parentOpt.classList.remove("border-slate-700", "bg-slate-950");
          parentOpt.classList.add("border-emerald-500", "bg-emerald-950/20");
        }

        const price = parseFloat(r.dataset.price);
        if (price > 0) {
          nextBtn.innerHTML = `<span>Proceed to Stripe Checkout ($${price})</span> <i data-lucide="arrow-right" class="w-4 h-4"></i>`;
          nextBtn.className = "flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2";
        } else {
          nextBtn.innerHTML = `<span>Book Free Discovery Call</span>`;
          nextBtn.className = "flex-1 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2";
        }
        if (window.lucide) lucide.createIcons();
      });
    });

    form.querySelectorAll("input[name='bookingDate']").forEach(r => {
      r.addEventListener("change", () => {
        form.querySelectorAll(".date-chip").forEach(c => {
          c.classList.remove("border-emerald-500", "bg-emerald-950/30");
          c.classList.add("border-slate-800", "bg-slate-950");
        });
        const chip = r.closest(".date-chip");
        if (chip) {
          chip.classList.remove("border-slate-800", "bg-slate-950");
          chip.classList.add("border-emerald-500", "bg-emerald-950/30");
        }
      });
    });

    form.querySelectorAll("input[name='bookingSlot']").forEach(r => {
      r.addEventListener("change", () => {
        form.querySelectorAll(".slot-chip").forEach(c => {
          c.classList.remove("border-emerald-500", "bg-emerald-950/30", "text-emerald-300");
          c.classList.add("border-slate-800", "bg-slate-950", "text-slate-300");
        });
        const chip = r.closest(".slot-chip");
        if (chip) {
          chip.classList.remove("border-slate-800", "bg-slate-950", "text-slate-300");
          chip.classList.add("border-emerald-500", "bg-emerald-950/30", "text-emerald-300");
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const selectedTypeRadio = form.querySelector("input[name='sessionType']:checked");
      const price = parseFloat(selectedTypeRadio.dataset.price);

      const bookingContext = {
        trainerId: trainer.id,
        trainerName: trainer.name,
        trainerTitle: trainer.title,
        trainerImage: trainer.image,
        sessionType: formData.get("sessionType"),
        price: price,
        date: formData.get("bookingDate"),
        slot: formData.get("bookingSlot"),
        clientName: formData.get("clientName"),
        clientEmail: formData.get("clientEmail"),
        clientGoal: formData.get("clientGoal") || "General fitness & health"
      };

      if (price > 0) {
        this.openStripeCheckout(bookingContext);
      } else {
        const bookingData = {
          ...bookingContext,
          id: "book-" + Date.now(),
          paymentStatus: "Complimentary ($0)",
          createdAt: new Date().toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' })
        };
        this.bookings.unshift(bookingData);
        this.saveData("coachpulse_bookings", this.bookings);
        this.updateCounters();

        if (this.isBackendOnline) {
          fetch(`${this.apiBaseUrl}/bookings`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(bookingData)
          }).catch(err => console.log("Backend booking sync notice:", err));
        }

        this.renderBookingSuccess(bookingData, null);
      }
    });

    this.openModal(this.elModalBooking);
    if (window.lucide) lucide.createIcons();
  }

  renderBookingSuccess(booking, receipt) {
    this.elBookingBody.innerHTML = `
      <div class="text-center py-6">
        <div class="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4 animate-bounce">
          <i data-lucide="check" class="w-8 h-8 stroke-[3]"></i>
        </div>
        <h3 class="text-2xl font-black text-white mb-1">Session Confirmed!</h3>
        <p class="text-sm text-slate-300">Your session with <span class="text-emerald-400 font-bold">${this.escapeHtml(booking.trainerName)}</span> is locked in.</p>

        <div class="mt-6 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left space-y-2.5 max-w-sm mx-auto text-xs">
          <div class="flex justify-between gap-2">
            <span class="text-slate-500">Session:</span>
            <span class="font-bold text-white text-right">${this.escapeHtml(booking.sessionType)}</span>
          </div>
          <div class="flex justify-between gap-2">
            <span class="text-slate-500">Scheduled Date:</span>
            <span class="font-bold text-white text-right">${this.escapeHtml(booking.date)} at ${this.escapeHtml(booking.slot)}</span>
          </div>
          <div class="flex justify-between gap-2">
            <span class="text-slate-500">Payment:</span>
            <span class="font-bold ${receipt ? 'text-indigo-400' : 'text-emerald-400'} text-right">${this.escapeHtml(booking.paymentStatus)}</span>
          </div>
          ${receipt ? `
            <div class="flex justify-between gap-2">
              <span class="text-slate-500">Stripe Ref:</span>
              <span class="font-mono text-slate-300">${this.escapeHtml(receipt.transactionId)}</span>
            </div>
          ` : ''}
          <div class="flex justify-between gap-2">
            <span class="text-slate-500">Client:</span>
            <span class="text-slate-300 text-right">${this.escapeHtml(booking.clientName)} (${this.escapeHtml(booking.clientEmail)})</span>
          </div>
        </div>

        <div class="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button id="btn-view-bookings-after" type="button" class="w-full sm:w-auto px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold transition-colors">
            View All Bookings
          </button>
          <button id="btn-download-ics" type="button" class="w-full sm:w-auto px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5">
            <i data-lucide="calendar-plus" class="w-4 h-4"></i> Add to Calendar (.ics)
          </button>
        </div>
      </div>
    `;

    this.bindEvent("btn-view-bookings-after", "click", () => {
      this.closeModal(this.elModalBooking);
      this.renderBookingsList();
      if (this.elDrawerBookings) this.elDrawerBookings.classList.remove("translate-x-full");
    });

    this.bindEvent("btn-download-ics", "click", () => {
      this.downloadCalendarFile(booking);
    });

    if (window.lucide) lucide.createIcons();
  }

  renderReceiptsList() {
    if (this.receipts.length === 0) {
      this.elReceiptsList.innerHTML = `
        <div class="text-center py-16 text-slate-400">
          <i data-lucide="receipt" class="w-12 h-12 mx-auto mb-3 text-slate-600"></i>
          <p class="text-sm font-semibold text-white">No payment receipts yet</p>
          <p class="text-xs text-slate-500 mt-1">Paid workouts via Stripe will generate transaction invoices here.</p>
        </div>
      `;
    } else {
      this.elReceiptsList.innerHTML = this.receipts.map((r) => `
        <div class="p-4 bg-slate-950 border border-slate-800 rounded-2xl relative space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-white">${r.trainerName}</span>
            <span class="text-xs font-black text-indigo-400">$${r.amount.toFixed(2)} USD</span>
          </div>
          <p class="text-[11px] text-slate-400">${r.sessionType}</p>
          <div class="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500 font-mono">
            <span>${r.cardBrand} •••• ${r.last4}</span>
            <span>${r.transactionId}</span>
          </div>
          <div class="flex items-center justify-between text-[11px] pt-1">
            <span class="text-slate-400">${r.date}</span>
            <span class="text-emerald-400 font-bold flex items-center gap-1">
              <i data-lucide="check-circle" class="w-3.5 h-3.5"></i> Paid
            </span>
          </div>
        </div>
      `).join("");
    }
    if (window.lucide) lucide.createIcons();
  }

  openCoachDashboard() {
    if (!this.currentUser || this.currentUser.role !== "trainer") {
      this.showToast("Coach Dashboard requires a trainer account", "info");
      return;
    }

    document.getElementById("coach-dashboard-welcome").textContent = `Logged in as Coach ${this.currentUser.name} • Certified Professional`;

    const coachBookings = this.bookings.filter(b => b.trainerName.toLowerCase().includes(this.currentUser.name.toLowerCase().split(" ")[0]));
    const totalEarnings = this.receipts.reduce((acc, r) => acc + r.amount, 0) + 1280;

    document.getElementById("coach-stat-earnings").textContent = `$${totalEarnings.toFixed(2)}`;
    document.getElementById("coach-stat-bookings").textContent = coachBookings.length || 3;
    const matchedTrainer = this.trainers.find(t => t.name.toLowerCase() === this.currentUser.name.toLowerCase());
    const rateEl = document.getElementById("coach-stat-rate");
    if (rateEl && matchedTrainer) rateEl.textContent = `$${matchedTrainer.rate}/hr`;

    if (coachBookings.length === 0) {
      this.elCoachSessionsTbody.innerHTML = `
        <tr>
          <td colspan="6" class="p-6 text-center text-slate-500">
            No incoming client requests for this week yet.
          </td>
        </tr>
      `;
    } else {
      this.elCoachSessionsTbody.innerHTML = coachBookings.map(b => `
        <tr class="hover:bg-slate-800/40 transition-colors">
          <td class="p-3.5 font-bold text-white">${b.clientName}</td>
          <td class="p-3.5 text-slate-300">${b.sessionType}</td>
          <td class="p-3.5 text-slate-300">${b.date} • ${b.slot}</td>
          <td class="p-3.5 text-slate-400 max-w-[180px] truncate">${b.clientGoal}</td>
          <td class="p-3.5">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${b.paymentStatus.includes('Paid') ? 'bg-indigo-950 text-indigo-400 border border-indigo-800' : 'bg-emerald-950 text-emerald-400 border border-emerald-800'}">
              ${b.paymentStatus}
            </span>
          </td>
          <td class="p-3.5 text-right">
            <button class="px-2.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[10px] font-bold rounded-lg btn-start-coach-session" data-booking-id="${b.id}">
              Start Video
            </button>
          </td>
        </tr>
      `).join("");

      this.elCoachSessionsTbody.querySelectorAll(".btn-start-coach-session").forEach(btn => {
        btn.addEventListener("click", () => {
          this.closeModal(this.elModalDashboard);
          this.launchVirtualRoom({
            trainerName: this.currentUser.name,
            trainerTitle: "Personal Coach",
            trainerImage: this.currentUser.avatar
          });
        });
      });
    }

    this.renderAvailabilitySettings();
    this.openModal(this.elModalDashboard);
    if (window.lucide) lucide.createIcons();
  }

  downloadCalendarFile(booking) {
    const dtStamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const icsData = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//CoachPulse//Workout Session//EN",
      "BEGIN:VEVENT",
      `UID:${booking.id || "book-" + Date.now()}@coachpulse.app`,
      `DTSTAMP:${dtStamp}`,
      `SUMMARY:CoachPulse Workout with ${booking.trainerName}`,
      `DESCRIPTION:${booking.sessionType} (${booking.date} at ${booking.slot}) - Goal: ${booking.clientGoal || "Fitness"}`,
      `STATUS:CONFIRMED`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsData], { type: "text/calendar;charset=utf-8" });
    const objectUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.setAttribute("download", `CoachPulse_${booking.trainerName.replace(/\s+/g, '_')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => window.URL.revokeObjectURL(objectUrl), 1000);
    this.showToast("Calendar event downloaded", "info");
  }

  renderBookingsList() {
    if (this.bookings.length === 0) {
      this.elBookingsList.innerHTML = `
        <div class="text-center py-16 text-slate-400">
          <i data-lucide="calendar-x" class="w-12 h-12 mx-auto mb-3 text-slate-600"></i>
          <p class="text-sm font-semibold text-white">No active appointments yet</p>
          <p class="text-xs text-slate-500 mt-1">Select a trainer from the catalog to book a session.</p>
        </div>
      `;
    } else {
      this.elBookingsList.innerHTML = this.bookings.map((b) => `
        <div class="p-4 bg-slate-950 border border-slate-800 rounded-2xl relative group space-y-3">
          <div class="flex items-start gap-3">
            <img src="${b.trainerImage}" alt="${b.trainerName}" class="w-12 h-12 rounded-xl object-cover border border-slate-700">
            <div class="flex-grow">
              <div class="flex items-center justify-between">
                <h4 class="text-sm font-bold text-white">${b.trainerName}</h4>
                <span class="text-[10px] font-bold ${b.paymentStatus && b.paymentStatus.includes('Paid') ? 'text-indigo-400 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-900' : 'text-emerald-400'}">
                  ${b.paymentStatus || 'Confirmed'}
                </span>
              </div>
              <p class="text-xs text-slate-300 font-semibold mt-0.5">${b.sessionType}</p>
              <div class="mt-2 text-xs text-slate-400 flex items-center gap-1.5">
                <i data-lucide="clock" class="w-3.5 h-3.5 text-slate-400"></i>
                <span>${b.date} • ${b.slot}</span>
              </div>
            </div>
            <button class="p-1 text-slate-500 hover:text-rose-400 transition-colors" data-action="cancel-booking" data-id="${b.id}" title="Cancel booking">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>

          <!-- Session Action Buttons -->
          <div class="pt-2 border-t border-slate-800/80 flex items-center gap-2">
            <button class="flex-1 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 btn-join-virtual-room" data-booking-id="${b.id}">
              <i data-lucide="video" class="w-3.5 h-3.5"></i> Launch Live Room
            </button>
            <button class="py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-colors btn-open-review" data-trainer-name="${b.trainerName}">
              Review
            </button>
          </div>
        </div>
      `).join("");

      this.elBookingsList.querySelectorAll("[data-action='cancel-booking']").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.id;
          this.bookings = this.bookings.filter(item => item.id !== id);
          this.saveData("coachpulse_bookings", this.bookings);
          this.updateCounters();
          this.renderBookingsList();
          this.showToast("Booking cancelled", "info");
        });
      });

      this.elBookingsList.querySelectorAll(".btn-join-virtual-room").forEach(btn => {
        btn.addEventListener("click", () => {
          const bId = btn.dataset.bookingId;
          const b = this.bookings.find(item => item.id === bId);
          if (b) {
            this.elDrawerBookings.classList.add("translate-x-full");
            this.launchVirtualRoom(b);
          }
        });
      });

      this.elBookingsList.querySelectorAll(".btn-open-review").forEach(btn => {
        btn.addEventListener("click", () => {
          const name = btn.dataset.trainerName;
          const trainer = this.trainers.find(t => t.name.toLowerCase() === name.toLowerCase()) || this.trainers[0];
          this.elDrawerBookings.classList.add("translate-x-full");
          this.openPostSessionReview(trainer);
        });
      });
    }

    if (window.lucide) lucide.createIcons();
  }

  openProfileModal(trainer) {
    this.elProfileContent.innerHTML = `
      <div class="relative">
        <div class="h-44 sm:h-52 w-full bg-gradient-to-r from-slate-800 via-emerald-950/40 to-slate-900 relative overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
        </div>

        <div class="px-6 pb-8 pt-0 relative -mt-16 sm:-mt-20">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div class="flex items-end gap-4">
              <img src="${trainer.image}" alt="${trainer.name}" class="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-4 border-slate-900 shadow-xl">
              <div class="pb-1">
                <div class="flex items-center gap-2">
                  <h2 class="text-2xl font-black text-white">${trainer.name}</h2>
                  <span class="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1">
                    <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i> Vetted Coach
                  </span>
                </div>
                <p class="text-sm text-slate-300 font-medium">${trainer.title}</p>
                <div class="flex items-center gap-3 mt-1.5 text-xs text-slate-400">
                  <span class="flex items-center gap-1 text-amber-400 font-bold">
                    <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i> ${trainer.rating} (${trainer.reviewCount} reviews)
                  </span>
                  <span>•</span>
                  <span><i data-lucide="map-pin" class="w-3.5 h-3.5 inline mr-1 text-slate-500"></i>${trainer.location}</span>
                </div>
              </div>
            </div>

            <div class="flex items-center gap-3 sm:self-end">
              <button id="modal-profile-chat" class="p-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition-colors">
                <i data-lucide="message-square" class="w-5 h-5"></i>
              </button>
              <button id="modal-profile-book" class="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2">
                <i data-lucide="calendar" class="w-4 h-4 stroke-[2.5]"></i> Book Session ($${trainer.rate}/hr)
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div class="md:col-span-2 space-y-6">
              <div>
                <h4 class="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">About & Background</h4>
                <p class="text-sm text-slate-300 leading-relaxed">${trainer.bio}</p>
              </div>

              <div>
                <h4 class="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">Training Philosophy</h4>
                <div class="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-sm text-slate-300 italic border-l-4 border-l-emerald-500">
                  "${trainer.philosophy}"
                </div>
              </div>

              <div>
                <h4 class="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2.5">Accreditations & Certifications</h4>
                <div class="flex flex-wrap gap-2">
                  ${trainer.certifications.map(c => `
                    <div class="flex items-center gap-1.5 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-semibold text-slate-200">
                      <i data-lucide="shield-check" class="w-4 h-4 text-emerald-400"></i> ${c}
                    </div>
                  `).join('')}
                </div>
              </div>

              <div>
                <div class="flex items-center justify-between mb-3">
                  <h4 class="text-xs font-bold uppercase tracking-wider text-emerald-400">Client Reviews (${trainer.reviews ? trainer.reviews.length : 0})</h4>
                  <button id="btn-write-review-profile" class="text-xs text-emerald-400 hover:text-emerald-300 font-bold">
                    + Write Review
                  </button>
                </div>
                <div class="space-y-3">
                  ${trainer.reviews ? trainer.reviews.map(rev => `
                    <div class="p-4 bg-slate-950/70 border border-slate-800/80 rounded-xl">
                      <div class="flex items-center justify-between mb-1.5">
                        <div class="flex items-center gap-2">
                          <span class="font-bold text-sm text-white">${rev.author}</span>
                          <span class="text-[11px] text-emerald-400 font-medium bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-900/50">Verified Client</span>
                        </div>
                        <span class="text-xs text-slate-500">${rev.date}</span>
                      </div>
                      <div class="flex items-center gap-1 mb-2">
                        ${Array(rev.rating).fill('<i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i>').join('')}
                      </div>
                      <p class="text-xs text-slate-300 leading-relaxed">${rev.comment}</p>
                    </div>
                  `).join('') : '<p class="text-xs text-slate-500">No client reviews yet.</p>'}
                </div>
              </div>
            </div>

            <div class="space-y-4">
              <div class="p-5 bg-slate-950 border border-slate-800 rounded-2xl">
                <h4 class="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center justify-between">
                  <span>Coaching Packages</span>
                  <span class="text-emerald-400 font-bold">$${trainer.rate}/hr</span>
                </h4>

                <div class="space-y-3">
                  ${trainer.packages ? trainer.packages.map(pkg => `
                    <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-colors">
                      <div class="flex items-center justify-between font-bold text-sm text-white mb-1">
                        <span>${pkg.name}</span>
                        <span class="text-indigo-400">$${pkg.price}</span>
                      </div>
                      <p class="text-xs text-slate-400">${pkg.desc}</p>
                    </div>
                  `).join('') : ''}
                </div>

                <div class="mt-5 pt-4 border-t border-slate-800 text-center">
                  <p class="text-xs text-slate-400 mb-3">All new clients are eligible for a free 15-minute consultation</p>
                  <button id="modal-package-book-btn" class="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition-all">
                    Book Discovery Session
                  </button>
                </div>
              </div>

              <div class="p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl space-y-2 text-xs text-slate-400">
                <div class="flex items-center gap-2 text-slate-300 font-semibold">
                  <i data-lucide="lock" class="w-4 h-4 text-emerald-400"></i> CoachPulse Protection
                </div>
                <p>Sessions can be rescheduled or cancelled up to 12 hours prior at no charge.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.openModal(this.elModalProfile);

    document.getElementById("modal-profile-book").addEventListener("click", () => {
      this.closeModal(this.elModalProfile);
      this.openBookingModal(trainer);
    });

    document.getElementById("modal-package-book-btn").addEventListener("click", () => {
      this.closeModal(this.elModalProfile);
      this.openBookingModal(trainer);
    });

    document.getElementById("modal-profile-chat").addEventListener("click", () => {
      this.closeModal(this.elModalProfile);
      this.openChatDrawer(trainer);
    });

    document.getElementById("btn-write-review-profile").addEventListener("click", () => {
      this.closeModal(this.elModalProfile);
      this.openPostSessionReview(trainer);
    });

    if (window.lucide) lucide.createIcons();
  }

  openChatDrawer(trainer) {
    this.activeChatTrainer = trainer;
    this.elChatTrainerName.textContent = trainer.name;
    this.elChatTrainerAvatar.src = trainer.image;

    if (!this.chatHistories[trainer.id]) {
      this.chatHistories[trainer.id] = [
        {
          from: "coach",
          text: `Hi there! I'm ${trainer.name.split(' ')[0]}. Feel free to ask me anything about your fitness goals or session availability!`
        }
      ];
      this.saveData("coachpulse_chats", this.chatHistories);
    }

    this.renderChatMessages();
    this.elDrawerChat.classList.remove("translate-x-full");
    if (window.lucide) lucide.createIcons();
  }

  renderChatMessages() {
    if (!this.activeChatTrainer) return;
    const history = this.chatHistories[this.activeChatTrainer.id] || [];

    this.elChatMessages.innerHTML = history.map((msg) => {
      const isClient = msg.from === "client";
      return `
        <div class="flex ${isClient ? 'justify-end' : 'justify-start'}">
          <div class="max-w-[80%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
            isClient 
              ? 'bg-emerald-500 text-slate-950 font-medium rounded-br-sm' 
              : 'bg-slate-800 text-slate-200 border border-slate-700/60 rounded-bl-sm'
          }">
            ${this.escapeHtml(msg.text)}
          </div>
        </div>
      `;
    }).join("");

    this.elChatMessages.scrollTop = this.elChatMessages.scrollHeight;
  }

  sendMessage(text) {
    if (!this.activeChatTrainer) return;
    const trainer = this.activeChatTrainer;

    this.chatHistories[trainer.id].push({ from: "client", text: text });
    this.saveData("coachpulse_chats", this.chatHistories);
    this.renderChatMessages();

    setTimeout(() => {
      let reply = `Thanks for reaching out! I'd love to help you with that. We can definitely cover that during our first consultation or customize a weekly routine around your schedule.`;

      const lower = text.toLowerCase();
      if (lower.includes("beginner")) {
        reply = `Absolutely! Over 60% of my clients start as complete beginners. We take everything step-by-step with proper form and zero intimidation.`;
      } else if (lower.includes("diet") || lower.includes("nutrition")) {
        reply = `Yes! Nutrition is 70% of the game. I provide macro breakdowns, simple meal guidelines, and grocery recommendations alongside workout programming.`;
      } else if (lower.includes("gym") || lower.includes("where")) {
        reply = `I train clients at ${trainer.location}. For virtual clients, we connect over Zoom with full real-time form checks!`;
      }

      this.chatHistories[trainer.id].push({ from: "coach", text: reply });
      this.saveData("coachpulse_chats", this.chatHistories);
      this.renderChatMessages();
    }, 1200);
  }

  handleCreateTrainer(formData) {
    const certString = formData.get("certifications") || "Certified Personal Trainer";
    const certs = certString.split(",").map(c => c.trim()).filter(Boolean);
    const parsedRate = parseFloat(formData.get("rate")) || 75;

    const newTrainer = {
      id: "trainer-" + Date.now(),
      name: formData.get("name"),
      title: formData.get("title"),
      specialty: formData.get("specialty"),
      mode: formData.get("mode"),
      rate: parsedRate,
      rating: 5.0,
      reviewCount: 1,
      location: formData.get("location"),
      image: formData.get("image") || "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
      certifications: certs,
      bio: formData.get("bio"),
      philosophy: "Empowering clients to build sustainable habits and true functional physical confidence.",
      packages: [
        { name: "Single 60-min 1-on-1 Session", price: parsedRate, desc: "Technique overhaul & custom plan" },
        { name: "5-Session Momentum Pack", price: Math.round(parsedRate * 4.6), desc: "Save on bundled private coaching" }
      ],
      reviews: [
        { author: "Verified Client", rating: 5, date: "Just now", comment: "Outstanding coach with immense knowledge and great communication." }
      ]
    };

    this.trainers.unshift(newTrainer);
    this.saveData("coachpulse_trainers", this.trainers);
    this.closeModal(this.elModalBecomeTrainer);
    this.elFormBecomeTrainer.reset();

    if (this.isBackendOnline) {
      fetch(`${this.apiBaseUrl}/trainers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTrainer)
      }).catch(e => console.log(e));
    }

    this.render();
    this.showToast(`Welcome aboard, Coach ${newTrainer.name}! Your profile is live.`, "success");
    this.scrollToGrid();
  }

  getFilteredTrainers() {
    return this.trainers.filter((trainer) => {
      if (this.activeFilters.favoritesOnly && !this.savedTrainerIds.includes(trainer.id)) return false;

      if (this.activeFilters.search) {
        const query = this.activeFilters.search;
        const haystack = `${trainer.name} ${trainer.title} ${trainer.specialty} ${trainer.bio} ${trainer.location} ${trainer.certifications.join(" ")}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      if (this.activeFilters.mode !== "all") {
        if (this.activeFilters.mode === "hybrid" && trainer.mode !== "hybrid") return false;
        if (this.activeFilters.mode === "in-person" && trainer.mode === "online") return false;
        if (this.activeFilters.mode === "online" && trainer.mode === "in-person") return false;
      }

      if (this.activeFilters.maxPrice !== "all") {
        const max = parseFloat(this.activeFilters.maxPrice);
        if (trainer.rate > max) return false;
      }

      if (this.activeFilters.specialty !== "all") {
        if (trainer.specialty !== this.activeFilters.specialty) return false;
      }

      return true;
    }).sort((a, b) => {
      switch (this.activeFilters.sortBy) {
        case "rating": return b.rating - a.rating;
        case "price-low": return a.rate - b.rate;
        case "price-high": return b.rate - a.rate;
        case "reviews": return b.reviewCount - a.reviewCount;
        case "recommended":
        default: return (b.rating * b.reviewCount) - (a.rating * a.reviewCount);
      }
    });
  }

  render() {
    const list = this.getFilteredTrainers();
    this.elTrainerCountBadge.textContent = `${list.length} available`;

    if (list.length === 0) {
      this.elGrid.innerHTML = "";
      this.elEmptyState.classList.remove("hidden");
      return;
    }

    this.elEmptyState.classList.add("hidden");

    this.elGrid.innerHTML = list.map((trainer) => {
      const isSaved = this.savedTrainerIds.includes(trainer.id);
      
      const modeBadge = {
        "in-person": '<span class="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-800/80 px-2 py-0.5 rounded-full"><i data-lucide="map-pin" class="w-3 h-3"></i> In-Person</span>',
        "online": '<span class="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-400 bg-cyan-950/80 border border-cyan-800/80 px-2 py-0.5 rounded-full"><i data-lucide="video" class="w-3 h-3"></i> Live Online</span>',
        "hybrid": '<span class="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-300 bg-teal-950/80 border border-teal-800/80 px-2 py-0.5 rounded-full"><i data-lucide="repeat" class="w-3 h-3"></i> In-Person & Online</span>'
      }[trainer.mode] || '';

      return `
        <article class="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden card-hover-effect flex flex-col justify-between relative group">
          <div class="p-5">
            <div class="flex items-start gap-4">
              <div class="relative flex-shrink-0">
                <img src="${this.escapeHtml(trainer.image)}" alt="${this.escapeHtml(trainer.name)}" class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-slate-700/80 group-hover:border-emerald-500/60 transition-colors">
                <span class="absolute -bottom-1 -right-1 bg-emerald-500 text-slate-950 p-1 rounded-full shadow-md" title="Verified Credential">
                  <i data-lucide="badge-check" class="w-3.5 h-3.5 stroke-[3]"></i>
                </span>
              </div>

              <div class="flex-grow min-w-0">
                <div class="flex items-center justify-between gap-1">
                  <h3 class="font-bold text-lg text-white truncate cursor-pointer hover:text-emerald-400 transition-colors" data-action="view-profile" data-id="${trainer.id}">
                    ${trainer.name}
                  </h3>
                  <button class="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800/80 transition-colors" data-action="toggle-save" data-id="${trainer.id}" title="${isSaved ? 'Remove from saved' : 'Save coach'}">
                    <i data-lucide="heart" class="w-5 h-5 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}"></i>
                  </button>
                </div>

                <p class="text-xs text-slate-400 mt-0.5 line-clamp-1">${trainer.title}</p>

                <div class="flex items-center gap-3 mt-2 text-xs">
                  <span class="inline-flex items-center gap-1 font-bold text-amber-400">
                    <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i> ${trainer.rating}
                    <span class="font-normal text-slate-400">(${trainer.reviewCount})</span>
                  </span>
                  <span class="text-slate-600">•</span>
                  <span class="text-white font-extrabold text-sm">$${trainer.rate}<span class="text-xs font-normal text-slate-400">/hr</span></span>
                </div>
              </div>
            </div>

            <div class="mt-4 flex flex-wrap items-center gap-2">
              ${modeBadge}
              <span class="text-[11px] text-slate-400 flex items-center gap-1 truncate max-w-[200px]">
                <i data-lucide="navigation" class="w-3 h-3 text-slate-500"></i> ${trainer.location}
              </span>
            </div>

            <div class="mt-3 flex flex-wrap gap-1.5">
              ${trainer.certifications.slice(0, 2).map(c => `
                <span class="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-slate-800 text-slate-300 rounded-md border border-slate-700/60">
                  ${c}
                </span>
              `).join('')}
              ${trainer.certifications.length > 2 ? `<span class="text-[10px] text-slate-400 self-center">+${trainer.certifications.length - 2} more</span>` : ''}
            </div>

            <p class="mt-3 text-xs text-slate-300/90 leading-relaxed line-clamp-2">
              ${trainer.bio}
            </p>
          </div>

          <div class="p-4 bg-slate-950/60 border-t border-slate-800/80 flex items-center gap-2">
            <button class="flex-1 py-2.5 px-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl shadow-md shadow-emerald-500/10 transition-all flex items-center justify-center gap-1.5" data-action="book" data-id="${trainer.id}">
              <i data-lucide="calendar" class="w-3.5 h-3.5 stroke-[2.5]"></i> Book Session
            </button>
            <button class="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition-colors" data-action="chat" data-id="${trainer.id}" title="Send message">
              <i data-lucide="message-square" class="w-4 h-4"></i>
            </button>
            <button class="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition-colors" data-action="view-profile" data-id="${trainer.id}" title="View profile">
              <i data-lucide="external-link" class="w-4 h-4"></i>
            </button>
          </div>
        </article>
      `;
    }).join("");

    if (window.lucide) lucide.createIcons();

    this.elGrid.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        const trainer = this.trainers.find((t) => t.id === id);
        if (!trainer) return;

        if (action === "toggle-save") this.toggleSaveTrainer(id);
        else if (action === "view-profile") this.openProfileModal(trainer);
        else if (action === "book") this.openBookingModal(trainer);
        else if (action === "chat") this.openChatDrawer(trainer);
      });
    });
  }

  toggleSaveTrainer(id) {
    if (this.savedTrainerIds.includes(id)) {
      this.savedTrainerIds = this.savedTrainerIds.filter((item) => item !== id);
      this.showToast("Removed coach from saved list", "info");
    } else {
      this.savedTrainerIds.push(id);
      this.showToast("Saved coach to your favorites!", "success");
    }
    this.saveData("coachpulse_saved_ids", this.savedTrainerIds);
    this.updateCounters();
    this.render();
  }

  updateCounters() {
    const savedCount = this.savedTrainerIds.length;
    this.elSavedCount.textContent = savedCount;
    this.elSavedToggleCount.textContent = savedCount;

    const bookingCount = this.bookings.length;
    this.elBookingBadgeCount.textContent = bookingCount;

    if (bookingCount > 0) {
      this.elMobileBookingDot.classList.remove("hidden");
    } else {
      this.elMobileBookingDot.classList.add("hidden");
    }
  }

  scrollToGrid() {
    this.elGrid.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  resetFilters() {
    this.activeFilters = {
      search: "",
      mode: "all",
      maxPrice: "all",
      specialty: "all",
      sortBy: "recommended",
      favoritesOnly: false
    };

    this.elSearchInput.value = "";
    this.elFilterMode.value = "all";
    this.elFilterMaxPrice.value = "all";
    this.elSortBy.value = "recommended";
    this.elToggleFavoritesOnly.checked = false;

    this.elSpecialtyPills.forEach((p, idx) => {
      if (idx === 0) {
        p.classList.remove("bg-slate-800", "text-slate-300");
        p.classList.add("bg-emerald-500", "text-slate-950");
      } else {
        p.classList.remove("bg-emerald-500", "text-slate-950");
        p.classList.add("bg-slate-800", "text-slate-300");
      }
    });

    this.render();
  }

  stopVirtualRoomMedia() {
    clearInterval(this.virtualTimerInterval);
    clearInterval(this.virtualClockInterval);
    this.virtualTimerIsRunning = false;
    if (this.clientMediaStream) {
      this.clientMediaStream.getTracks().forEach(t => t.stop());
      this.clientMediaStream = null;
    }
  }

  openModal(modal) {
    if (!modal) return;
    modal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  }

  closeModal(modal) {
    if (!modal) return;
    if (modal === this.elModalVirtualRoom) {
      this.stopVirtualRoomMedia();
    }
    modal.classList.add("hidden");
    const anyOpen = document.querySelectorAll(".modal-backdrop:not(.hidden)").length > 0;
    if (!anyOpen) document.body.classList.remove("overflow-hidden");
  }

  closeAllModalsAndDrawers() {
    this.stopVirtualRoomMedia();
    document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.add("hidden"));
    if (this.elDrawerChat) this.elDrawerChat.classList.add("translate-x-full");
    if (this.elDrawerBookings) this.elDrawerBookings.classList.add("translate-x-full");
    if (this.elDrawerReceipts) this.elDrawerReceipts.classList.add("translate-x-full");
    if (this.elUserDropdownMenu) this.elUserDropdownMenu.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }

  showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast-slide p-3.5 rounded-xl border text-xs font-semibold shadow-2xl flex items-center justify-between gap-3 pointer-events-auto ${
      type === "success" 
        ? 'bg-slate-900 border-emerald-500 text-emerald-400' 
        : 'bg-slate-900 border-slate-700 text-slate-200'
    }`;

    toast.innerHTML = `
      <div class="flex items-center gap-2">
        <i data-lucide="${type === 'success' ? 'check-circle' : 'info'}" class="w-4 h-4 text-emerald-400"></i>
        <span>${message}</span>
      </div>
      <button class="text-slate-400 hover:text-white p-1" onclick="this.parentElement.remove()">
        <i data-lucide="x" class="w-3.5 h-3.5"></i>
      </button>
    `;

    this.elToastContainer.appendChild(toast);
    if (window.lucide) lucide.createIcons();

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.app = new CoachPulseApp();
});
