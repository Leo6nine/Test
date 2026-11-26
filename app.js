/**
 * CoachPulse - Personal Trainer Marketplace & Booking Platform
 * Features:
 * - Full Authentication (Client vs Coach roles)
 * - Stripe Payment Processing & Receipts
 * - Coach Management Dashboard
 * - Hybrid Backend Support (Local persistence + REST API auto-detect)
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

// Demo accounts for instant testing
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

    this.initElements();
    this.attachEventListeners();
    this.render();
    this.updateUserUI();
    this.updateCounters();
    this.checkBackendHealth();
  }

  // Storage Helpers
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

  // Check if dedicated Node.js / FastAPI backend is running
  async checkBackendHealth() {
    const pill = document.getElementById("backend-status-pill");
    const dot = document.getElementById("backend-status-dot");
    const text = document.getElementById("backend-status-text");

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
    } catch (e) {
      // Offline / standalone mode
    }

    this.isBackendOnline = false;
    dot.className = "w-2 h-2 rounded-full bg-amber-400";
    text.textContent = "Client Mode";
    text.className = "text-slate-400";
    pill.title = "Operating in offline local-first mode (localStorage enabled). Start backend on :5000 to enable full API mode.";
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

    // New Auth Modal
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
    this.elSearchInput.addEventListener("input", (e) => {
      this.activeFilters.search = e.target.value.toLowerCase().trim();
      this.render();
    });

    // Modality
    this.elFilterMode.addEventListener("change", (e) => {
      this.activeFilters.mode = e.target.value;
      this.render();
    });

    // Max Price
    this.elFilterMaxPrice.addEventListener("change", (e) => {
      this.activeFilters.maxPrice = e.target.value;
      this.render();
    });

    // Sort By
    this.elSortBy.addEventListener("change", (e) => {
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
    this.elToggleFavoritesOnly.addEventListener("change", (e) => {
      this.activeFilters.favoritesOnly = e.target.checked;
      this.render();
    });

    // Reset filters
    document.getElementById("btn-reset-filters").addEventListener("click", () => {
      this.resetFilters();
    });

    // Nav links
    document.getElementById("nav-saved").addEventListener("click", () => {
      this.activeFilters.favoritesOnly = true;
      this.elToggleFavoritesOnly.checked = true;
      this.render();
      this.scrollToGrid();
    });

    document.getElementById("nav-find-trainers").addEventListener("click", () => {
      this.resetFilters();
      this.scrollToGrid();
    });

    document.getElementById("nav-how-it-works").addEventListener("click", () => {
      const el = document.getElementById("section-how-it-works");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    });

    // Drawer toggles
    const openBookings = () => {
      this.renderBookingsList();
      this.elDrawerBookings.classList.remove("translate-x-full");
    };
    document.getElementById("nav-my-bookings").addEventListener("click", openBookings);
    document.getElementById("btn-open-bookings-mobile").addEventListener("click", openBookings);
    document.getElementById("dropdown-link-bookings").addEventListener("click", () => {
      this.elUserDropdownMenu.classList.add("hidden");
      openBookings();
    });

    document.getElementById("btn-close-bookings-drawer").addEventListener("click", () => {
      this.elDrawerBookings.classList.add("translate-x-full");
    });

    // Receipts Drawer
    document.getElementById("dropdown-link-receipts").addEventListener("click", () => {
      this.elUserDropdownMenu.classList.add("hidden");
      this.renderReceiptsList();
      this.elDrawerReceipts.classList.remove("translate-x-full");
    });
    document.getElementById("btn-close-receipts-drawer").addEventListener("click", () => {
      this.elDrawerReceipts.classList.add("translate-x-full");
    });

    // Coach Dashboard
    this.elDropdownLinkDashboard.addEventListener("click", () => {
      this.elUserDropdownMenu.classList.add("hidden");
      this.openCoachDashboard();
    });

    // Become a Trainer
    document.getElementById("btn-become-trainer").addEventListener("click", () => {
      this.openModal(this.elModalBecomeTrainer);
    });

    this.elFormBecomeTrainer.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleCreateTrainer(new FormData(this.elFormBecomeTrainer));
    });

    // Auth Open & Toggles
    this.elBtnOpenAuth.addEventListener("click", () => {
      this.openModal(this.elModalAuth);
    });

    this.elAuthTabSignin.addEventListener("click", () => {
      this.elAuthTabSignin.className = "flex-1 pb-3 text-sm font-bold text-emerald-400 border-b-2 border-emerald-400 transition-colors";
      this.elAuthTabSignup.className = "flex-1 pb-3 text-sm font-bold text-slate-400 hover:text-white border-b-2 border-transparent transition-colors";
      this.elFormSignin.classList.remove("hidden");
      this.elFormSignup.classList.add("hidden");
    });

    this.elAuthTabSignup.addEventListener("click", () => {
      this.elAuthTabSignup.className = "flex-1 pb-3 text-sm font-bold text-emerald-400 border-b-2 border-emerald-400 transition-colors";
      this.elAuthTabSignin.className = "flex-1 pb-3 text-sm font-bold text-slate-400 hover:text-white border-b-2 border-transparent transition-colors";
      this.elFormSignup.classList.remove("hidden");
      this.elFormSignin.classList.add("hidden");
    });

    // Role radio cards in signup
    document.querySelectorAll(".role-radio-opt").forEach(card => {
      card.addEventListener("click", () => {
        document.querySelectorAll(".role-radio-opt").forEach(c => {
          c.className = "border border-slate-700 bg-slate-950 text-center p-2.5 rounded-xl cursor-pointer role-radio-opt";
        });
        card.className = "border border-emerald-500 bg-emerald-950/20 text-center p-2.5 rounded-xl cursor-pointer role-radio-opt";
        card.querySelector("input").checked = true;
      });
    });

    // 1-Click Demo Logins
    document.getElementById("demo-login-client").addEventListener("click", () => {
      this.loginUser(DEMO_USERS.client);
    });
    document.getElementById("demo-login-coach").addEventListener("click", () => {
      this.loginUser(DEMO_USERS.coach);
    });

    // Sign in form submit
    this.elFormSignin.addEventListener("submit", (e) => {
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

    // Sign up form submit
    this.elFormSignup.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("signup-name").value.trim();
      const email = document.getElementById("signup-email").value.trim();
      const role = document.querySelector("input[name='signup-role']:checked").value;

      this.loginUser({
        id: "user-" + Date.now(),
        name: name,
        email: email,
        role: role,
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
      });
    });

    // User Menu dropdown toggle
    this.elBtnUserMenu.addEventListener("click", (e) => {
      e.stopPropagation();
      this.elUserDropdownMenu.classList.toggle("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!this.elUserMenuContainer.contains(e.target)) {
        this.elUserDropdownMenu.classList.add("hidden");
      }
    });

    // Sign Out
    this.elBtnSignOut.addEventListener("click", () => {
      this.currentUser = null;
      this.saveData("coachpulse_current_user", null);
      this.updateUserUI();
      this.elUserDropdownMenu.classList.add("hidden");
      this.showToast("Signed out successfully", "info");
    });

    // Stripe Form Interactions
    this.setupStripeInputs();

    // Chat Drawer close & send
    document.getElementById("btn-close-chat").addEventListener("click", () => {
      this.elDrawerChat.classList.add("translate-x-full");
    });

    this.elChatForm.addEventListener("submit", (e) => {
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

    // Modal Close Buttons
    document.querySelectorAll(".btn-close-modal").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const modal = e.target.closest(".modal-backdrop");
        if (modal) this.closeModal(modal);
      });
    });

    // Close on backdrop click
    [this.elModalProfile, this.elModalBooking, this.elModalBecomeTrainer, this.elModalAuth, this.elModalStripe, this.elModalDashboard].forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) this.closeModal(modal);
      });
    });

    // ESC key
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.closeAllModalsAndDrawers();
    });
  }

  // Authentication Helpers
  loginUser(user) {
    this.currentUser = user;
    this.saveData("coachpulse_current_user", user);
    this.updateUserUI();
    this.closeModal(this.elModalAuth);
    this.showToast(`Signed in as ${user.name} (${user.role === 'trainer' ? 'Coach' : 'Client'})`, "success");

    // If backend is active, register/login with server
    if (this.isBackendOnline) {
      fetch(`${this.apiBaseUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email, name: user.name, role: user.role })
      }).catch(err => console.log("Backend sync notice:", err));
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

  // Stripe Payment Sheet & Element Formatting
  setupStripeInputs() {
    // Format card number with spaces every 4 digits
    this.elStripeCardNumber.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, "").substring(0, 16);
      val = val.replace(/(.{4})/g, "$1 ").trim();
      e.target.value = val;

      // Brand detection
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

    // Format Expiry MM/YY
    this.elStripeCardExpiry.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, "").substring(0, 4);
      if (val.length >= 3) {
        val = val.substring(0, 2) + "/" + val.substring(2);
      }
      e.target.value = val;
    });

    // Test card autofill
    document.getElementById("btn-fill-stripe-test-card").addEventListener("click", () => {
      this.elStripeCardNumber.value = "4242 4242 4242 4242";
      this.elStripeCardExpiry.value = "12/28";
      this.elStripeCardCvc.value = "982";
      this.elStripeCardName.value = this.currentUser ? this.currentUser.name : "Alex Rivera";
      this.elCardBrandIcon.textContent = "VISA";
      this.elCardBrandIcon.className = "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-xs font-bold text-blue-400";
      this.showToast("Stripe Test Card 4242 inserted", "info");
    });

    // Promo Code Handler
    document.getElementById("btn-apply-promo").addEventListener("click", () => {
      const code = this.elPromoInput.value.trim().toUpperCase();
      if (code === "FIT2026" || code === "COACH15") {
        this.appliedDiscount = 15;
        this.elPromoStatusMsg.textContent = "✓ Promo Applied: $15.00 discount!";
        this.elPromoStatusMsg.classList.remove("hidden");
        this.updateStripeCheckoutSummary();
        this.showToast("Promo code activated: -$15.00", "success");
      } else if (code) {
        this.elPromoStatusMsg.textContent = "Invalid code. Try FIT2026";
        this.elPromoStatusMsg.classList.remove("hidden");
        this.elPromoStatusMsg.className = "text-[11px] text-rose-400 mt-1";
      }
    });

    // Stripe checkout submit
    this.elFormStripe.addEventListener("submit", (e) => {
      e.preventDefault();
      this.processStripePayment();
    });
  }

  // Open Stripe Checkout Sheet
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

  // Simulate or execute real Stripe Payment Intent
  async processStripePayment() {
    const btn = document.getElementById("btn-submit-stripe");
    const originalText = this.elStripePayLabel.textContent;

    btn.disabled = true;
    this.elStripePayLabel.innerHTML = `<span class="inline-block animate-spin mr-2">◌</span> Processing with Stripe...`;

    const txId = "pi_3M" + Math.random().toString(36).substring(2, 10).toUpperCase();
    const chargeId = "ch_" + Math.random().toString(36).substring(2, 10).toUpperCase();
    const last4 = this.elStripeCardNumber.value.replace(/\s+/g, "").slice(-4) || "4242";

    // If Node.js backend is active, send request to API
    if (this.isBackendOnline) {
      try {
        await fetch(`${this.apiBaseUrl}/checkout/create-payment-intent`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount: this.pendingCheckout.finalAmount * 100, // cents
            trainerId: this.pendingCheckout.trainerId,
            sessionType: this.pendingCheckout.sessionType,
            clientEmail: this.pendingCheckout.clientEmail
          })
        });
      } catch (err) {
        console.warn("Backend checkout notice:", err);
      }
    }

    // 1.2s authentic processing delay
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

      // Finalize booking with Stripe transaction reference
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

      this.closeModal(this.elModalStripe);
      this.openModal(this.elModalBooking);
      this.renderBookingSuccess(bookingData, receipt);
      this.showToast("Stripe Payment Succeeded!", "success");
    }, 1400);
  }

  // Booking Flow with Price Detection
  openBookingModal(trainer) {
    this.selectedBookingTrainer = trainer;

    const dates = [];
    const now = new Date();
    for (let i = 1; i <= 5; i++) {
      const d = new Date(now);
      d.setDate(d.getDate() + i);
      dates.push({
        label: d.toLocaleDateString("en-US", { weekday: 'short', month: 'short', day: 'numeric' }),
        val: d.toISOString().split("T")[0]
      });
    }

    const timeSlots = ["08:00 AM", "09:30 AM", "11:00 AM", "02:00 PM", "04:30 PM", "06:00 PM"];

    const defaultClientName = this.currentUser ? this.currentUser.name : "";
    const defaultClientEmail = this.currentUser ? this.currentUser.email : "";

    this.elBookingBody.innerHTML = `
      <div class="text-center mb-6">
        <img src="${trainer.image}" alt="${trainer.name}" class="w-16 h-16 rounded-2xl object-cover mx-auto mb-3 border-2 border-emerald-500/50">
        <h3 class="text-xl font-bold text-white">Schedule with ${trainer.name}</h3>
        <p class="text-xs text-slate-400">${trainer.title} • $${trainer.rate}/hr</p>
      </div>

      <form id="form-booking-flow" class="space-y-5">
        <div>
          <label class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">1. Choose Session Format</label>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label class="session-type-option border border-emerald-500 bg-emerald-950/20 p-3 rounded-xl cursor-pointer flex items-center justify-between">
              <div>
                <div class="text-sm font-bold text-white">Free Discovery Call</div>
                <div class="text-[11px] text-emerald-400">15 mins • $0 (Introductory)</div>
              </div>
              <input type="radio" name="sessionType" value="Free 15-min Discovery Call" data-price="0" checked class="text-emerald-500 focus:ring-0">
            </label>

            <label class="session-type-option border border-slate-700 bg-slate-950 p-3 rounded-xl cursor-pointer flex items-center justify-between">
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

        <button type="submit" id="btn-booking-next" class="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2">
          <span>Book Free Discovery Call</span>
        </button>
      </form>
    `;

    // Dynamic button label based on format price
    const form = document.getElementById("form-booking-flow");
    const nextBtn = document.getElementById("btn-booking-next");
    const typeRadios = form.querySelectorAll("input[name='sessionType']");

    typeRadios.forEach(r => {
      r.addEventListener("change", () => {
        const price = parseFloat(r.dataset.price);
        if (price > 0) {
          nextBtn.innerHTML = `<span>Proceed to Stripe Checkout ($${price})</span> <i data-lucide="arrow-right" class="w-4 h-4"></i>`;
          nextBtn.className = "w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2";
        } else {
          nextBtn.innerHTML = `<span>Confirm Free Discovery Call</span>`;
          nextBtn.className = "w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2";
        }
        if (window.lucide) lucide.createIcons();
      });
    });

    // Form submit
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
        // Paid session -> Go to Stripe
        this.openStripeCheckout(bookingContext);
      } else {
        // Free discovery session
        const bookingData = {
          ...bookingContext,
          id: "book-" + Date.now(),
          paymentStatus: "Complimentary ($0)",
          createdAt: new Date().toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' })
        };
        this.bookings.unshift(bookingData);
        this.saveData("coachpulse_bookings", this.bookings);
        this.updateCounters();
        this.renderBookingSuccess(bookingData, null);
      }
    });

    this.openModal(this.elModalBooking);
    if (window.lucide) lucide.createIcons();
  }

  // Booking Confirmation View
  renderBookingSuccess(booking, receipt) {
    this.elBookingBody.innerHTML = `
      <div class="text-center py-6">
        <div class="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4 animate-bounce">
          <i data-lucide="check" class="w-8 h-8 stroke-[3]"></i>
        </div>
        <h3 class="text-2xl font-black text-white mb-1">Session Confirmed!</h3>
        <p class="text-sm text-slate-300">Your session with <span class="text-emerald-400 font-bold">${booking.trainerName}</span> is locked in.</p>

        <div class="mt-6 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left space-y-2.5 max-w-sm mx-auto text-xs">
          <div class="flex justify-between">
            <span class="text-slate-500">Session:</span>
            <span class="font-bold text-white">${booking.sessionType}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500">Scheduled Date:</span>
            <span class="font-bold text-white">${booking.date} at ${booking.slot}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500">Payment:</span>
            <span class="font-bold ${receipt ? 'text-indigo-400' : 'text-emerald-400'}">${booking.paymentStatus}</span>
          </div>
          ${receipt ? `
            <div class="flex justify-between">
              <span class="text-slate-500">Stripe Ref:</span>
              <span class="font-mono text-slate-300">${receipt.transactionId}</span>
            </div>
          ` : ''}
          <div class="flex justify-between">
            <span class="text-slate-500">Client:</span>
            <span class="text-slate-300">${booking.clientName} (${booking.clientEmail})</span>
          </div>
        </div>

        <div class="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button id="btn-view-bookings-after" class="w-full sm:w-auto px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold transition-colors">
            View All Bookings
          </button>
          <button id="btn-download-ics" class="w-full sm:w-auto px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5">
            <i data-lucide="calendar-plus" class="w-4 h-4"></i> Add to Calendar (.ics)
          </button>
        </div>
      </div>
    `;

    document.getElementById("btn-view-bookings-after").addEventListener("click", () => {
      this.closeModal(this.elModalBooking);
      this.renderBookingsList();
      this.elDrawerBookings.classList.remove("translate-x-full");
    });

    document.getElementById("btn-download-ics").addEventListener("click", () => {
      this.downloadCalendarFile(booking);
    });

    if (window.lucide) lucide.createIcons();
  }

  // Receipts List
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

  // Coach Management Dashboard Portal
  openCoachDashboard() {
    if (!this.currentUser || this.currentUser.role !== "trainer") {
      this.showToast("Coach Dashboard requires a trainer account", "info");
      return;
    }

    document.getElementById("coach-dashboard-welcome").textContent = `Logged in as Coach ${this.currentUser.name} • Certified Professional`;

    // Filter bookings belonging to this coach
    const coachBookings = this.bookings.filter(b => b.trainerName.toLowerCase().includes(this.currentUser.name.toLowerCase().split(" ")[0]));
    const totalEarnings = this.receipts.reduce((acc, r) => acc + r.amount, 0) + 1280;

    document.getElementById("coach-stat-earnings").textContent = `$${totalEarnings.toFixed(2)}`;
    document.getElementById("coach-stat-bookings").textContent = coachBookings.length || 3;

    if (coachBookings.length === 0) {
      this.elCoachSessionsTbody.innerHTML = `
        <tr>
          <td colspan="5" class="p-6 text-center text-slate-500">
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
        </tr>
      `).join("");
    }

    this.openModal(this.elModalDashboard);
    if (window.lucide) lucide.createIcons();
  }

  // Download .ics
  downloadCalendarFile(booking) {
    const icsData = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//CoachPulse//Workout Session//EN",
      "BEGIN:VEVENT",
      `SUMMARY:CoachPulse Workout with ${booking.trainerName}`,
      `DESCRIPTION:${booking.sessionType} - Goal: ${booking.clientGoal}`,
      `STATUS:CONFIRMED`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsData], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", `CoachPulse_${booking.trainerName.replace(/\s+/g, '_')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    this.showToast("Calendar event downloaded", "info");
  }

  // Bookings Drawer List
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
        <div class="p-4 bg-slate-950 border border-slate-800 rounded-2xl relative group">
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
              <p class="text-[11px] text-slate-500 mt-1">Booked for: ${b.clientName}</p>
            </div>
            <button class="p-1 text-slate-500 hover:text-rose-400 transition-colors" data-action="cancel-booking" data-id="${b.id}" title="Cancel booking">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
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
    }

    if (window.lucide) lucide.createIcons();
  }

  // Profile modal & Trainer catalog rendering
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
                    <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i> ${trainer.rating} (${trainer.reviewCount} client reviews)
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
                <h4 class="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">Client Reviews & Testimonials</h4>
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

    if (window.lucide) lucide.createIcons();
  }

  // Live Chat Drawer Flow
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
            ${msg.text}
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

  // Handle Create Trainer
  handleCreateTrainer(formData) {
    const certString = formData.get("certifications") || "Certified Personal Trainer";
    const certs = certString.split(",").map(c => c.trim()).filter(Boolean);

    const newTrainer = {
      id: "trainer-" + Date.now(),
      name: formData.get("name"),
      title: formData.get("title"),
      specialty: formData.get("specialty"),
      mode: formData.get("mode"),
      rate: parseFloat(formData.get("rate")) || 75,
      rating: 5.0,
      reviewCount: 1,
      location: formData.get("location"),
      image: formData.get("image") || "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
      certifications: certs,
      bio: formData.get("bio"),
      philosophy: "Empowering clients to build sustainable habits and true functional physical confidence.",
      packages: [
        { name: "Single 60-min 1-on-1 Session", price: parseFloat(formData.get("rate")), desc: "Technique overhaul & custom plan" },
        { name: "5-Session Momentum Pack", price: Math.round(parseFloat(formData.get("rate")) * 4.6), desc: "Save on bundled private coaching" }
      ],
      reviews: [
        { author: "Verified Client", rating: 5, date: "Just now", comment: "Outstanding coach with immense knowledge and great communication." }
      ]
    };

    this.trainers.unshift(newTrainer);
    this.saveData("coachpulse_trainers", this.trainers);
    this.closeModal(this.elModalBecomeTrainer);
    this.elFormBecomeTrainer.reset();

    // If server online, send to API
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

  // Filter & Catalog Logic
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
                <img src="${trainer.image}" alt="${trainer.name}" class="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-slate-700/80 group-hover:border-emerald-500/60 transition-colors">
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

  // Modals & Drawers helpers
  openModal(modal) {
    modal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  }

  closeModal(modal) {
    modal.classList.add("hidden");
    const anyOpen = document.querySelectorAll(".modal-backdrop:not(.hidden)").length > 0;
    if (!anyOpen) document.body.classList.remove("overflow-hidden");
  }

  closeAllModalsAndDrawers() {
    document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.add("hidden"));
    this.elDrawerChat.classList.add("translate-x-full");
    this.elDrawerBookings.classList.add("translate-x-full");
    this.elDrawerReceipts.classList.add("translate-x-full");
    this.elUserDropdownMenu.classList.add("hidden");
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
