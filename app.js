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
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=640&q=80",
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
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=640&q=80",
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
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=640&q=80",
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
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=640&q=80",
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

// Default Guided Multi-Week Programs (Home Dashboard)
const DEFAULT_PROGRAMS = [
  {
    id: "prog-strong-curves",
    eyebrow: "BACK TO YOU 2026 • WEEK 1 OF 6",
    name: "Strong Curves Gym 3.0",
    coachName: "Coach Elena",
    coachId: "trainer-1",
    totalWorkouts: 24,
    completedWorkouts: 1,
    daysLeft: 39,
    durationLabel: "6 Weeks • 4x/wk",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80",
    schedule: [
      { type: "workout", title: "Lower Body Power", time: "08:30", duration: "50 min", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80", completed: true },
      { type: "workout", title: "Back Precision", time: "09:00", duration: "45 min", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "rest", title: "Active Recovery Stretch", time: "Anytime", duration: "15 min", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "workout", title: "Glute Max", time: "09:00", duration: "50 min", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "workout", title: "Upper Sculpt & Core", time: "09:00", duration: "45 min", image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "rest", title: "Mobility & Walk", time: "Rest", duration: "20 min", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "rest", title: "Full Rest Day", time: "Rest", duration: "0 min", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80", completed: false }
    ]
  },
  {
    id: "prog-athletic-rebuild",
    eyebrow: "STRENGTH BLOCK • WEEK 2 OF 8",
    name: "Athletic Strength & Core Rebuild",
    coachName: "Coach Elena",
    coachId: "trainer-1",
    totalWorkouts: 32,
    completedWorkouts: 6,
    daysLeft: 44,
    durationLabel: "8 Weeks • 4x/wk",
    level: "All Levels",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
    schedule: [
      { type: "workout", title: "Barbell Squat Foundation", time: "08:00", duration: "55 min", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80", completed: true },
      { type: "workout", title: "Posterior Chain & RDL", time: "08:00", duration: "50 min", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "rest", title: "Hip & Spine Flow", time: "Rest", duration: "20 min", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "workout", title: "Overhead Press & Pulls", time: "08:00", duration: "45 min", image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "workout", title: "Athletic Conditioning", time: "09:30", duration: "40 min", image: "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "rest", title: "Zone 2 Recovery", time: "Rest", duration: "30 min", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "rest", title: "Full Rest Day", time: "Rest", duration: "0 min", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80", completed: false }
    ]
  },
  {
    id: "prog-hiit-burn",
    eyebrow: "METABOLIC SPRINT • WEEK 1 OF 4",
    name: "HIIT Fat Loss Accelerator",
    coachName: "Coach Marcus",
    coachId: "trainer-2",
    totalWorkouts: 16,
    completedWorkouts: 3,
    daysLeft: 21,
    durationLabel: "4 Weeks • 4x/wk",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=1200&q=80",
    schedule: [
      { type: "workout", title: "Metabolic Torch 45", time: "07:30", duration: "45 min", image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=1200&q=80", completed: true },
      { type: "workout", title: "Boxing Conditioning", time: "18:00", duration: "45 min", image: "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "rest", title: "10k Steps Recovery", time: "Rest", duration: "30 min", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "workout", title: "Full Body Circuit", time: "18:00", duration: "40 min", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "workout", title: "Core & Sprint Intervals", time: "09:00", duration: "35 min", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "rest", title: "Active Mobility", time: "Rest", duration: "15 min", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "rest", title: "Full Rest Day", time: "Rest", duration: "0 min", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80", completed: false }
    ]
  },
  {
    id: "prog-mobility-reset",
    eyebrow: "POSTURE & FLOW • WEEK 1 OF 4",
    name: "Desk Mobility & Posture Reset",
    coachName: "Coach Maya",
    coachId: "trainer-3",
    totalWorkouts: 20,
    completedWorkouts: 4,
    daysLeft: 23,
    durationLabel: "4 Weeks • 5x/wk",
    level: "Beginner Friendly",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
    schedule: [
      { type: "workout", title: "Thoracic Spine Unwind", time: "08:00", duration: "25 min", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80", completed: true },
      { type: "workout", title: "Back & Core Release", time: "12:30", duration: "20 min", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "workout", title: "Deep Hip Articular Flow", time: "18:00", duration: "30 min", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "rest", title: "Breathwork Reset", time: "Rest", duration: "10 min", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "workout", title: "Full Body Vinyasa Strength", time: "08:30", duration: "35 min", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "workout", title: "Weekend Posture Refresh", time: "10:00", duration: "25 min", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80", completed: false },
      { type: "rest", title: "Full Rest Day", time: "Rest", duration: "0 min", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80", completed: false }
    ]
  }
];

const DEFAULT_COMMUNITY_POSTS = [
  {
    id: "post-1",
    author: "Shelley M.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    tag: "Workout Completed",
    timeAgo: "25m ago",
    text: "Just wrapped Back Precision from Strong Curves Gym 3.0! Feeling way stronger on row control this week.",
    likes: 18,
    likedByMe: false
  },
  {
    id: "post-2",
    author: "Elena Rostova",
    avatar: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=150&q=80",
    tag: "Coach Tip",
    timeAgo: "2h ago",
    text: "Form reminder for everyone doing RDLs today: push your hips straight back toward the wall behind you and keep lats packed tight!",
    likes: 34,
    likedByMe: true
  },
  {
    id: "post-3",
    author: "Daniel T.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    tag: "New PR",
    timeAgo: "5h ago",
    text: "Hit 265 lbs on Barbell Squat after 6 weeks of progressive overload with Coach Marcus. Consistency pays off!",
    likes: 27,
    likedByMe: false
  }
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: "notif-1",
    title: "Today's Workout Ready",
    body: "Back Precision (45 min) is queued in Strong Curves Gym 3.0.",
    time: "10m ago",
    unread: true,
    icon: "dumbbell"
  },
  {
    id: "notif-2",
    title: "Coach Elena shared a cue",
    body: "\"Keep chest proud and drive out of the bottom of your squat!\"",
    time: "1h ago",
    unread: true,
    icon: "message-square"
  },
  {
    id: "notif-3",
    title: "4-Week Streak Milestone 🔥",
    body: "You've stayed 94% compliant with your training block this month.",
    time: "Yesterday",
    unread: false,
    icon: "award"
  }
];

class CoachPulseApp {
  constructor() {
    this.apiBaseUrl = window.location.protocol.startsWith("http") && window.location.port === "5000"
      ? `${window.location.origin}/api`
      : "http://localhost:5000/api";
    this.isBackendOnline = false;
    this.stripeConfigured = false;
    this.googleConfigured = false;
    this.googleClientId = this.loadData("coachpulse_google_client_id", null);
    this.googleTokenClient = null;
    this.authToken = this.loadData("coachpulse_auth_token", null);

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

    // Home Today/Programs, Community & Notifications state
    this.programs = this.loadData("coachpulse_programs", DEFAULT_PROGRAMS);
    this.activeProgramId = this.loadData("coachpulse_active_program_id", DEFAULT_PROGRAMS[0].id);
    this.communityPosts = this.loadData("coachpulse_community_posts", DEFAULT_COMMUNITY_POSTS);
    this.notifications = this.loadData("coachpulse_notifications", DEFAULT_NOTIFICATIONS);
    this.todayWeekIdx = ((new Date().getDay() + 6) % 7); // Mon=0 .. Sun=6
    this.selectedCalendarDayIdx = this.todayWeekIdx;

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

    // Workout Logger rest timer & guided simulation player
    this.loggerRestTimerInterval = null;
    this.loggerRestSeconds = 0;
    this.workoutPlayer = {
      exIdx: 0,
      setIdx: 0,
      phase: "READY", // "READY" | "ACTIVE" | "REST"
      seconds: 10,
      totalSeconds: 10,
      isPaused: false,
      viewMode: "sim", // "sim" | "photo"
      timerInterval: null
    };

    // Review modal active trainer
    this.activeReviewTrainer = null;
    this.selectedStarRating = 5;

    this.initElements();
    this.attachEventListeners();
    this.renderHomeDashboard();
    this.renderCommunityFeed();
    this.renderNotifications();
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

  async apiFetch(endpoint, options = {}) {
    const headers = {
      "Content-Type": "application/json",
      ...(options.headers || {})
    };
    if (this.authToken) {
      headers.Authorization = `Bearer ${this.authToken}`;
    }
    return fetch(`${this.apiBaseUrl}${endpoint}`, {
      ...options,
      headers
    });
  }

  // Check backend health & pull persisted server state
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
        const health = await res.json().catch(() => ({}));
        this.isBackendOnline = true;
        this.stripeConfigured = Boolean(health.stripeConfigured);
        this.googleConfigured = Boolean(health.googleConfigured);
        if (health.googleClientId) {
          this.googleClientId = health.googleClientId;
        }
        this.initGoogleAuth();
        dot.className = "w-2 h-2 rounded-full bg-emerald-500 animate-pulse";
        text.textContent = "Server API: Online";
        text.className = "text-emerald-600 font-semibold";
        pill.title = "Connected to Backend API on :5000";
        await this.syncFromBackend();
        return;
      }
    } catch (e) {}

    this.isBackendOnline = false;
    if (this.googleClientId) this.initGoogleAuth();
    dot.className = "w-2 h-2 rounded-full bg-[#5B5FEF]";
    text.textContent = "Client Mode";
    text.className = "text-slate-600 font-medium";
    pill.title = "Operating in offline local-first mode (localStorage enabled).";
  }

  async syncFromBackend() {
    if (!this.isBackendOnline) return;
    try {
      const requests = [
        this.apiFetch("/trainers"),
        this.apiFetch("/bookings"),
        this.apiFetch("/receipts"),
        this.apiFetch("/community")
      ];
      if (this.authToken) requests.push(this.apiFetch("/auth/me"));

      const responses = await Promise.all(requests.map(p => p.catch(() => null)));
      const [trRes, bkRes, rcRes, cmRes, meRes] = responses;

      if (trRes && trRes.ok) {
        const { trainers } = await trRes.json();
        if (Array.isArray(trainers) && trainers.length > 0) {
          const existingIds = new Set(this.trainers.map(t => t.id));
          const merged = [...trainers.filter(t => !existingIds.has(t.id)), ...this.trainers];
          this.trainers = merged;
          this.saveData("coachpulse_trainers", this.trainers);
        }
      }

      if (bkRes && bkRes.ok) {
        const { bookings } = await bkRes.json();
        if (Array.isArray(bookings) && bookings.length > 0) {
          const map = new Map();
          [...bookings, ...this.bookings].forEach(b => { if (b && b.id) map.set(b.id, b); });
          this.bookings = Array.from(map.values());
          this.saveData("coachpulse_bookings", this.bookings);
        }
      }

      if (rcRes && rcRes.ok) {
        const { receipts } = await rcRes.json();
        if (Array.isArray(receipts) && receipts.length > 0) {
          const map = new Map();
          [...receipts, ...this.receipts].forEach(r => { if (r && r.id) map.set(r.id, r); });
          this.receipts = Array.from(map.values());
          this.saveData("coachpulse_receipts", this.receipts);
        }
      }

      if (cmRes && cmRes.ok) {
        const { posts } = await cmRes.json();
        if (Array.isArray(posts) && posts.length > 0) {
          const map = new Map();
          [...posts, ...this.communityPosts].forEach(p => { if (p && p.id) map.set(p.id, p); });
          this.communityPosts = Array.from(map.values());
          this.saveData("coachpulse_community_posts", this.communityPosts);
        }
      }

      if (meRes) {
        if (meRes.ok) {
          const { user } = await meRes.json();
          if (user) {
            this.currentUser = user;
            this.saveData("coachpulse_current_user", user);
          }
        } else if (meRes.status === 401) {
          this.authToken = null;
          this.saveData("coachpulse_auth_token", null);
        }
      }

      this.render();
      this.updateUserUI();
      this.updateCounters();
      this.renderCommunityFeed();
    } catch (err) {
      console.warn("Backend sync notice:", err);
    }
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
    this.elBtnGoogleSignin = document.getElementById("btn-google-signin");
    this.elGoogleSigninLabel = document.getElementById("google-signin-label");
    this.elGoogleGsiButtonContainer = document.getElementById("google-gsi-button-container");
    this.elGoogleAuthSetupPanel = document.getElementById("google-auth-setup-panel");
    this.elInputGoogleClientId = document.getElementById("input-google-client-id");
    this.elFormGoogleSandbox = document.getElementById("form-google-sandbox");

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
    this.elCoachTabAssign = document.getElementById("coach-tab-assign");
    this.elCoachViewRoster = document.getElementById("coach-view-roster");
    this.elCoachViewAvailability = document.getElementById("coach-view-availability");
    this.elCoachViewAssign = document.getElementById("coach-view-assign");
    this.elCoachDaysContainer = document.getElementById("coach-days-container");
    this.elModalInfoSheet = document.getElementById("modal-info-sheet");

    // 10. Client Hub Modal
    this.elModalClientHub = document.getElementById("modal-client-hub");
    this.elHubTabRoutine = document.getElementById("hub-tab-routine");
    this.elHubTabNutrition = document.getElementById("hub-tab-nutrition");
    this.elHubViewRoutine = document.getElementById("hub-view-routine");
    this.elHubViewNutrition = document.getElementById("hub-view-nutrition");
    this.elHubRoutineSummaryMeta = document.getElementById("hub-routine-summary-meta");
    this.elHubExercisesList = document.getElementById("hub-exercises-list");
    this.elInteractiveLoggerPanel = document.getElementById("interactive-logger-panel");
    this.elLoggerRestTimerDisplay = document.getElementById("logger-rest-timer-display");
    this.elPlayerPhaseBadge = document.getElementById("player-phase-badge");
    this.elPlayerStepCounter = document.getElementById("player-step-counter");
    this.elPlayerVisualStage = document.getElementById("player-visual-stage");
    this.elPlayerExerciseName = document.getElementById("player-exercise-name");
    this.elPlayerExerciseSpecs = document.getElementById("player-exercise-specs");
    this.elPlayerExerciseCue = document.getElementById("player-exercise-cue");
    this.elPlayerRingCircle = document.getElementById("player-ring-circle");
    this.elPlayerRingDigits = document.getElementById("player-ring-digits");
    this.elPlayerRingSublabel = document.getElementById("player-ring-sublabel");
    this.elBtnPlayerPrimaryAction = document.getElementById("btn-player-primary-action");
    this.elPlayerPrimaryActionLabel = document.getElementById("player-primary-action-label");
    this.elBtnPlayerModeSim = document.getElementById("btn-player-mode-sim");
    this.elBtnPlayerModePhoto = document.getElementById("btn-player-mode-photo");
    this.elBtnPlayerPause = document.getElementById("btn-player-pause");
    this.elBtnPlayerPrev = document.getElementById("btn-player-prev");
    this.elBtnPlayerNext = document.getElementById("btn-player-next");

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

    // 14. Home Today/Programs, Community & Notifications
    this.elHomeGreetingText = document.getElementById("home-greeting-text");
    this.elTabHomeToday = document.getElementById("tab-home-today");
    this.elTabHomePrograms = document.getElementById("tab-home-programs");
    this.elHomeViewToday = document.getElementById("home-view-today");
    this.elHomeViewPrograms = document.getElementById("home-view-programs");
    this.elWeeklyCalendarStrip = document.getElementById("weekly-calendar-strip");
    this.elProgramsGrid = document.getElementById("programs-grid");
    this.elCommunityFeedList = document.getElementById("community-feed-list");
    this.elFormCommunityPost = document.getElementById("form-community-post");
    this.elDrawerNotifications = document.getElementById("drawer-notifications");
    this.elNotificationsList = document.getElementById("notifications-list");
    this.elNotificationBadgeDot = document.getElementById("notification-badge-dot");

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
          p.classList.remove("bg-[#5B5FEF]", "text-white", "shadow-sm", "hover:bg-[#4A4EE0]");
          p.classList.add("bg-[#F1F3F8]", "text-slate-600", "hover:text-[#11131C]", "hover:bg-[#E6E8F2]");
        });
        pill.classList.remove("bg-[#F1F3F8]", "text-slate-600", "hover:text-[#11131C]", "hover:bg-[#E6E8F2]");
        pill.classList.add("bg-[#5B5FEF]", "text-white", "shadow-sm", "hover:bg-[#4A4EE0]");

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

    // Nav links & Home Dashboard
    const setDesktopNavActive = (activeId) => {
      ["nav-home", "nav-find-trainers", "nav-community", "nav-saved"].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const icon = el.querySelector("svg, i");
        if (id === activeId) {
          el.className = "px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#5B5FEF] text-white shadow-sm transition-all inline-flex items-center gap-1.5 whitespace-nowrap flex-shrink-0";
          if (icon) {
            icon.classList.remove("text-[#5B5FEF]");
            icon.classList.add("text-white");
          }
        } else {
          el.className = "px-3 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-[#11131C] transition-all inline-flex items-center gap-1.5 whitespace-nowrap flex-shrink-0";
          if (icon) {
            icon.classList.remove("text-white");
            if (id === "nav-community") icon.classList.add("text-[#5B5FEF]");
          }
        }
      });
    };

    const setBottomNavActive = (activeId) => {
      document.querySelectorAll(".bottom-nav-item").forEach((btn) => {
        if (btn.id === activeId) {
          btn.className = "bottom-nav-item flex-1 flex flex-col items-center justify-center py-1.5 px-2 rounded-full bg-[#EEF0FF] text-[#5B5FEF] transition-all font-semibold";
        } else {
          btn.className = "bottom-nav-item flex-1 flex flex-col items-center justify-center py-1.5 px-2 rounded-full text-slate-600 hover:text-[#11131C] transition-all";
        }
      });
    };

    this.bindEvent("nav-home", "click", () => {
      setDesktopNavActive("nav-home");
      setBottomNavActive("bottom-nav-home");
      const homeEl = document.getElementById("section-home-dashboard");
      if (homeEl) homeEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    this.bindEvent("nav-saved", "click", () => {
      setDesktopNavActive("nav-saved");
      this.activeFilters.favoritesOnly = true;
      if (this.elToggleFavoritesOnly) this.elToggleFavoritesOnly.checked = true;
      this.render();
      this.scrollToGrid();
    });

    this.bindEvent("nav-find-trainers", "click", () => {
      setDesktopNavActive("nav-find-trainers");
      this.resetFilters();
      const coachesSec = document.getElementById("section-find-coaches");
      if (coachesSec) coachesSec.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    this.bindEvent("nav-community", "click", () => {
      setDesktopNavActive("nav-community");
      setBottomNavActive("bottom-nav-community");
      const commSec = document.getElementById("section-community");
      if (commSec) commSec.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // Today | Programs Switcher
    this.bindEvent(this.elTabHomeToday, "click", () => {
      this.elTabHomeToday.className = "flex-1 py-2 px-4 rounded-full text-xs font-semibold bg-[#5B5FEF] text-white shadow-sm transition-all";
      this.elTabHomePrograms.className = "flex-1 py-2 px-4 rounded-full text-xs font-semibold text-slate-600 hover:text-[#11131C] transition-all";
      if (this.elHomeViewToday) this.elHomeViewToday.classList.remove("hidden");
      if (this.elHomeViewPrograms) this.elHomeViewPrograms.classList.add("hidden");
    });

    this.bindEvent(this.elTabHomePrograms, "click", () => {
      this.elTabHomePrograms.className = "flex-1 py-2 px-4 rounded-full text-xs font-semibold bg-[#5B5FEF] text-white shadow-sm transition-all";
      this.elTabHomeToday.className = "flex-1 py-2 px-4 rounded-full text-xs font-semibold text-slate-600 hover:text-[#11131C] transition-all";
      if (this.elHomeViewPrograms) this.elHomeViewPrograms.classList.remove("hidden");
      if (this.elHomeViewToday) this.elHomeViewToday.classList.add("hidden");
      this.renderProgramsGrid();
    });

    this.bindEvent("btn-home-view-progress", "click", () => {
      this.openProgressTracker();
    });

    this.bindEvent("btn-home-start-workout", "click", () => {
      this.openClientHub("routine");
    });

    this.bindEvent("btn-home-recovery-card", "click", () => {
      this.launchVirtualRoom({
        trainerName: "Maya Chen",
        trainerTitle: "Mobility & Recovery Specialist",
        trainerImage: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80"
      });
    });

    this.bindEvent("btn-home-up-next", "click", () => {
      const prog = this.getActiveProgram();
      const nextIdx = prog.schedule.findIndex((item, idx) => idx > this.selectedCalendarDayIdx && item.type === "workout");
      if (nextIdx !== -1) {
        this.selectedCalendarDayIdx = nextIdx;
        this.renderHomeDashboard();
      } else {
        this.openClientHub("routine");
      }
    });

    // Floating Bottom Navigation (Mobile)
    this.bindEvent("bottom-nav-home", "click", () => {
      setBottomNavActive("bottom-nav-home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    this.bindEvent("bottom-nav-nutrition", "click", () => {
      setBottomNavActive("bottom-nav-nutrition");
      this.openClientHub("nutrition");
    });
    this.bindEvent("bottom-nav-community", "click", () => {
      setBottomNavActive("bottom-nav-community");
      const commSec = document.getElementById("section-community");
      if (commSec) commSec.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    this.bindEvent("bottom-nav-progress", "click", () => {
      setBottomNavActive("bottom-nav-progress");
      this.openProgressTracker();
    });

    // Notifications Drawer
    this.bindEvent("btn-notifications", "click", () => {
      this.renderNotifications();
      if (this.elDrawerNotifications) this.elDrawerNotifications.classList.remove("translate-x-full");
    });
    this.bindEvent("btn-close-notifications-drawer", "click", () => {
      if (this.elDrawerNotifications) this.elDrawerNotifications.classList.add("translate-x-full");
    });
    this.bindEvent("btn-mark-notifications-read", "click", () => {
      this.markAllNotificationsRead();
    });

    // Community Check-In Form
    this.bindEvent(this.elFormCommunityPost, "submit", (e) => {
      e.preventDefault();
      this.handleCreateCommunityPost();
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

    const switchCoachTab = (activeTabId) => {
      const tabs = [
        { tab: this.elCoachTabRoster, view: this.elCoachViewRoster, id: "coach-tab-roster" },
        { tab: this.elCoachTabAvailability, view: this.elCoachViewAvailability, id: "coach-tab-availability" },
        { tab: this.elCoachTabAssign, view: this.elCoachViewAssign, id: "coach-tab-assign" }
      ];
      tabs.forEach(item => {
        if (!item.tab || !item.view) return;
        if (item.id === activeTabId) {
          item.tab.className = "flex-1 py-2 px-3 rounded-full text-xs font-semibold bg-[#5B5FEF] text-white shadow-sm transition-all";
          item.view.classList.remove("hidden");
        } else {
          item.tab.className = "flex-1 py-2 px-3 rounded-full text-xs font-semibold text-slate-600 hover:text-[#11131C] transition-all";
          item.view.classList.add("hidden");
        }
      });
    };

    this.bindEvent(this.elCoachTabRoster, "click", () => switchCoachTab("coach-tab-roster"));
    this.bindEvent(this.elCoachTabAvailability, "click", () => {
      switchCoachTab("coach-tab-availability");
      this.renderAvailabilitySettings();
    });
    this.bindEvent(this.elCoachTabAssign, "click", () => switchCoachTab("coach-tab-assign"));

    this.bindEvent("form-coach-assign-routine", "submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const name = String(fd.get("exerciseName") || "").trim();
      const targetSets = Math.max(1, parseInt(fd.get("targetSets"), 10) || 3);
      const targetReps = String(fd.get("targetReps") || "10 reps").trim();
      const weightNum = Math.max(0, parseFloat(fd.get("targetWeight")) || 0);
      const cues = String(fd.get("cues") || "Control tempo and brace core.").trim();
      if (!name) return;

      const numericReps = parseInt(targetReps, 10) || 10;
      const newExercise = {
        id: "ex-" + Date.now(),
        name,
        targetSets,
        targetReps,
        targetWeight: weightNum > 0 ? `${weightNum} lbs` : "Bodyweight",
        restSeconds: 60,
        cues,
        sets: Array.from({ length: targetSets }, (_, i) => ({
          setNumber: i + 1,
          reps: numericReps,
          weight: weightNum,
          completed: false
        }))
      };

      this.routines.push(newExercise);
      this.saveData("coachpulse_routines", this.routines);
      e.target.reset();
      this.showToast(`Assigned "${name}" to client Workout Hub!`, "success");
    });

    this.bindEvent("form-coach-assign-macros", "submit", (e) => {
      e.preventDefault();
      this.nutrition.caloriesTarget = parseInt(document.getElementById("coach-macro-calories").value, 10) || 2300;
      this.nutrition.proteinTarget = parseInt(document.getElementById("coach-macro-protein").value, 10) || 160;
      this.nutrition.carbsTarget = parseInt(document.getElementById("coach-macro-carbs").value, 10) || 220;
      this.nutrition.fatsTarget = parseInt(document.getElementById("coach-macro-fats").value, 10) || 65;
      this.saveData("coachpulse_nutrition", this.nutrition);
      this.renderNutrition();
      this.showToast("Client daily macro targets updated!", "success");
    });

    // Client Hub Add Exercise
    this.bindEvent("btn-toggle-add-exercise", "click", () => {
      const form = document.getElementById("form-add-exercise");
      if (form) form.classList.toggle("hidden");
    });

    this.bindEvent("form-add-exercise", "submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const name = String(fd.get("name") || "").trim();
      const sets = Math.max(1, parseInt(fd.get("sets"), 10) || 3);
      const reps = Math.max(1, parseInt(fd.get("reps"), 10) || 10);
      const weight = Math.max(0, parseFloat(fd.get("weight")) || 0);
      if (!name) return;

      this.routines.push({
        id: "ex-" + Date.now(),
        name,
        targetSets: sets,
        targetReps: `${reps} reps`,
        targetWeight: weight > 0 ? `${weight} lbs` : "Bodyweight",
        restSeconds: 60,
        cues: "Focus on smooth full range of motion.",
        sets: Array.from({ length: sets }, (_, i) => ({
          setNumber: i + 1,
          reps,
          weight,
          completed: false
        }))
      });
      this.saveData("coachpulse_routines", this.routines);
      this.renderClientRoutines();
      e.target.reset();
      e.target.classList.add("hidden");
      this.showToast(`Added "${name}" to today's workout!`, "success");
    });

    // Forgot Password handler
    this.bindEvent("btn-forgot-password", "click", () => {
      const emailInput = document.getElementById("signin-email");
      const email = emailInput ? emailInput.value.trim() : "";
      if (!email) {
        this.showToast("Enter your email address above, then click Forgot password.", "info");
        if (emailInput) emailInput.focus();
        return;
      }
      this.notifications.unshift({
        id: "notif-" + Date.now(),
        title: "Password Reset Requested",
        body: `A password reset link was prepared for ${email}.`,
        time: "Just now",
        unread: true,
        icon: "key"
      });
      this.saveData("coachpulse_notifications", this.notifications);
      this.renderNotifications();
      this.showToast(`Password reset instructions sent to ${email}`, "success");
    });

    // Footer Trust & Policy Sheet Links
    document.querySelectorAll(".footer-info-link").forEach(btn => {
      btn.addEventListener("click", () => {
        this.openInfoSheet(btn.dataset.topic);
      });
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
      if (this.elGoogleAuthSetupPanel) this.elGoogleAuthSetupPanel.classList.add("hidden");
      this.openModal(this.elModalAuth);
    });

    this.bindEvent(this.elAuthTabSignin, "click", () => {
      this.elAuthTabSignin.className = "flex-1 py-2 rounded-full text-xs font-semibold bg-[#5B5FEF] text-white shadow-sm transition-all";
      this.elAuthTabSignup.className = "flex-1 py-2 rounded-full text-xs font-semibold text-slate-600 hover:text-[#11131C] transition-all";
      this.elFormSignin.classList.remove("hidden");
      this.elFormSignup.classList.add("hidden");
    });

    this.bindEvent(this.elAuthTabSignup, "click", () => {
      this.elAuthTabSignup.className = "flex-1 py-2 rounded-full text-xs font-semibold bg-[#5B5FEF] text-white shadow-sm transition-all";
      this.elAuthTabSignin.className = "flex-1 py-2 rounded-full text-xs font-semibold text-slate-600 hover:text-[#11131C] transition-all";
      this.elFormSignup.classList.remove("hidden");
      this.elFormSignin.classList.add("hidden");
    });

    document.querySelectorAll(".role-radio-opt").forEach(card => {
      card.addEventListener("click", () => {
        document.querySelectorAll(".role-radio-opt").forEach(c => {
          c.className = "border border-slate-200 bg-[#F6F7FB] text-center p-3 rounded-2xl cursor-pointer role-radio-opt transition-all";
        });
        card.className = "border border-[#5B5FEF] bg-[#EEF0FF] text-center p-3 rounded-2xl cursor-pointer role-radio-opt transition-all";
        const radio = card.querySelector("input");
        if (radio) radio.checked = true;
      });
    });

    // 1-Click Demo Logins
    this.bindEvent("demo-login-client", "click", () => {
      this.loginUser({ ...DEMO_USERS.client, isDemo: true });
    });
    this.bindEvent("demo-login-coach", "click", () => {
      this.loginUser({ ...DEMO_USERS.coach, isDemo: true });
    });

    // Sign in with Google Controls
    this.bindEvent(this.elBtnGoogleSignin, "click", () => {
      this.handleGoogleSignInClick();
    });

    this.bindEvent("btn-close-google-setup", "click", () => {
      if (this.elGoogleAuthSetupPanel) this.elGoogleAuthSetupPanel.classList.add("hidden");
    });

    document.querySelectorAll(".google-quick-account-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.dataset.name || "Google User";
        const email = btn.dataset.email || "user@gmail.com";
        const isSignupVisible = this.elFormSignup && !this.elFormSignup.classList.contains("hidden");
        const role = isSignupVisible ? this.getSelectedAuthRole() : (btn.dataset.role || "client");
        const avatar = btn.dataset.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80";
        if (this.elGoogleAuthSetupPanel) this.elGoogleAuthSetupPanel.classList.add("hidden");
        this.loginUser({
          id: "google-" + email.replace(/[^a-z0-9]/gi, "-"),
          name,
          email,
          role,
          avatar,
          authProvider: "google",
          isDemo: true
        }, true);
      });
    });

    this.bindEvent("btn-save-google-client-id", "click", () => {
      const val = this.elInputGoogleClientId ? this.elInputGoogleClientId.value.trim() : "";
      if (!val || !val.includes(".apps.googleusercontent.com")) {
        this.showToast("Enter a valid Google Web Client ID ending in .apps.googleusercontent.com", "info");
        return;
      }
      this.googleClientId = val;
      this.saveData("coachpulse_google_client_id", val);
      this.googleTokenClient = null;
      this.initGoogleAuth();
      if (this.elGoogleAuthSetupPanel) this.elGoogleAuthSetupPanel.classList.add("hidden");
      this.showToast("Google Client ID saved! Opening Google Sign-In...", "success");
      setTimeout(() => this.handleGoogleSignInClick(), 250);
    });

    this.bindEvent(this.elFormGoogleSandbox, "submit", (e) => {
      e.preventDefault();
      this.completeGoogleSandboxLogin();
    });

    this.bindEvent(this.elFormSignin, "submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("signin-email").value.trim();
      const password = document.getElementById("signin-password").value;
      const role = email.toLowerCase().includes("coach") ? "trainer" : "client";
      const name = email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, l => l.toUpperCase());

      if (this.isBackendOnline) {
        try {
          const res = await this.apiFetch("/auth/login", {
            method: "POST",
            body: JSON.stringify({ email, password })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            this.showToast(data.error || data.detail || "Sign in failed", "info");
            return;
          }
          if (data.token) {
            this.authToken = data.token;
            this.saveData("coachpulse_auth_token", data.token);
          }
          this.loginUser(data.user, true);
          return;
        } catch (err) {
          console.log("Auth fallback to local mode:", err);
        }
      }

      this.loginUser({
        id: "user-" + Date.now(),
        name: name,
        email: email,
        role: role,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
      });
    });

    this.bindEvent(this.elFormSignup, "submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("signup-name").value.trim();
      const email = document.getElementById("signup-email").value.trim();
      const password = document.getElementById("signup-password").value;
      const roleRadio = document.querySelector("input[name='signup-role']:checked");
      const role = roleRadio ? roleRadio.value : "client";

      if (!name || !email || password.length < 6) {
        this.showToast("Please enter your name, email, and a password (at least 6 characters).", "info");
        return;
      }

      if (this.isBackendOnline) {
        try {
          const res = await this.apiFetch("/auth/register", {
            method: "POST",
            body: JSON.stringify({ name, email, password, role })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            this.showToast(data.error || data.detail || "Registration failed", "info");
            return;
          }
          if (data.token) {
            this.authToken = data.token;
            this.saveData("coachpulse_auth_token", data.token);
          }
          this.loginUser(data.user, true);
          return;
        } catch (err) {
          console.log("Register fallback to local mode:", err);
        }
      }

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
      this.authToken = null;
      this.saveData("coachpulse_current_user", null);
      this.saveData("coachpulse_auth_token", null);
      if (window.google && window.google.accounts && window.google.accounts.id) {
        window.google.accounts.id.disableAutoSelect();
      }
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
      this.elHubTabRoutine.className = "flex-1 py-2 px-4 rounded-full text-xs font-semibold bg-[#5B5FEF] text-white shadow-sm transition-all";
      this.elHubTabNutrition.className = "flex-1 py-2 px-4 rounded-full text-xs font-semibold text-slate-600 hover:text-[#11131C] transition-all";
      this.elHubViewRoutine.classList.remove("hidden");
      this.elHubViewNutrition.classList.add("hidden");
    });

    this.bindEvent(this.elHubTabNutrition, "click", () => {
      this.elHubTabNutrition.className = "flex-1 py-2 px-4 rounded-full text-xs font-semibold bg-[#5B5FEF] text-white shadow-sm transition-all";
      this.elHubTabRoutine.className = "flex-1 py-2 px-4 rounded-full text-xs font-semibold text-slate-600 hover:text-[#11131C] transition-all";
      this.elHubViewNutrition.classList.remove("hidden");
      this.elHubViewRoutine.classList.add("hidden");
    });

    this.bindEvent("btn-start-interactive-workout", "click", () => {
      this.startInteractiveWorkout(0, 0);
    });

    this.bindEvent("btn-trigger-rest-timer", "click", () => {
      const currentEx = this.routines[this.workoutPlayer.exIdx];
      this.startRestTimer((currentEx && currentEx.restSeconds) || 60);
    });

    this.bindEvent("btn-player-mode-sim", "click", () => {
      this.workoutPlayer.viewMode = "sim";
      this.renderInteractivePlayerVisual();
    });

    this.bindEvent("btn-player-mode-photo", "click", () => {
      this.workoutPlayer.viewMode = "photo";
      this.renderInteractivePlayerVisual();
    });

    this.bindEvent("btn-close-interactive-player", "click", () => {
      this.stopWorkoutPlayerTimers();
      if (this.elInteractiveLoggerPanel) this.elInteractiveLoggerPanel.classList.add("hidden");
    });

    this.bindEvent("btn-player-primary-action", "click", () => {
      if (this.workoutPlayer.phase === "READY") {
        this.setWorkoutPlayerPhase("ACTIVE");
      } else if (this.workoutPlayer.phase === "ACTIVE") {
        this.completeActivePlayerSet();
      } else {
        this.advanceWorkoutPlayer(1);
      }
    });

    this.bindEvent("btn-player-prev", "click", () => {
      this.advanceWorkoutPlayer(-1);
    });

    this.bindEvent("btn-player-next", "click", () => {
      this.advanceWorkoutPlayer(1);
    });

    this.bindEvent("btn-player-add-time", "click", () => {
      this.workoutPlayer.seconds += 20;
      this.workoutPlayer.totalSeconds = Math.max(this.workoutPlayer.totalSeconds, this.workoutPlayer.seconds);
      this.updateWorkoutPlayerRing();
      this.showToast("Added +20s to timer", "info");
    });

    this.bindEvent("btn-player-pause", "click", () => {
      this.workoutPlayer.isPaused = !this.workoutPlayer.isPaused;
      this.renderInteractivePlayerControls();
      this.playBeep(this.workoutPlayer.isPaused ? 420 : 660, 0.08);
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
      document.getElementById("room-tab-checklist").className = "flex-1 py-1.5 text-xs font-semibold rounded-full bg-[#5B5FEF] text-white shadow-sm transition-all";
      document.getElementById("room-tab-chat").className = "flex-1 py-1.5 text-xs font-semibold rounded-full text-slate-600 hover:text-[#11131C] transition-all";
      document.getElementById("room-panel-checklist").classList.remove("hidden");
      document.getElementById("room-panel-chat").classList.add("hidden");
    });

    this.bindEvent("room-tab-chat", "click", () => {
      document.getElementById("room-tab-chat").className = "flex-1 py-1.5 text-xs font-semibold rounded-full bg-[#5B5FEF] text-white shadow-sm transition-all";
      document.getElementById("room-tab-checklist").className = "flex-1 py-1.5 text-xs font-semibold rounded-full text-slate-600 hover:text-[#11131C] transition-all";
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
        chip.classList.toggle("border-[#5B5FEF]");
        chip.classList.toggle("bg-[#EEF0FF]");
        chip.classList.toggle("text-[#4A4EE0]");
        chip.classList.toggle("border-slate-200");
        chip.classList.toggle("bg-[#F6F7FB]");
        chip.classList.toggle("text-slate-600");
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
      this.elModalClientHub, this.elModalPostReview, this.elModalProgressTracker,
      this.elModalInfoSheet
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
  // HOME TODAY/PROGRAMS DASHBOARD, COMMUNITY & NOTIFICATIONS
  // ===================================================================
  getActiveProgram() {
    return this.programs.find(p => p.id === this.activeProgramId) || this.programs[0];
  }

  updateGreeting() {
    if (!this.elHomeGreetingText) return;
    const hour = new Date().getHours();
    const part = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    const firstName = this.currentUser && this.currentUser.name
      ? this.currentUser.name.split(" ")[0]
      : "Alex";
    this.elHomeGreetingText.textContent = `${part}, ${firstName}`;
  }

  renderHomeDashboard() {
    this.updateGreeting();
    const prog = this.getActiveProgram();
    if (!prog) return;

    // 1. Render 7-Day Weekly Calendar Strip (Mon-Sun of current week)
    if (this.elWeeklyCalendarStrip) {
      const now = new Date();
      const dayOfWeekMon0 = (now.getDay() + 6) % 7;
      const monday = new Date(now);
      monday.setDate(now.getDate() - dayOfWeekMon0);

      const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      this.elWeeklyCalendarStrip.innerHTML = dayNames.map((dayName, idx) => {
        const d = new Date(monday);
        d.setDate(monday.getDate() + idx);
        const dateNum = d.getDate();
        const sched = prog.schedule[idx] || { type: "rest", title: "Rest Day", completed: false };
        const isSelected = idx === this.selectedCalendarDayIdx;
        const isToday = idx === this.todayWeekIdx;
        const isRest = sched.type === "rest";

        let circleHtml = "";
        if (sched.completed) {
          circleHtml = `
            <span class="w-9 h-9 rounded-full bg-[#11131C] text-white flex items-center justify-center shadow-sm ${isSelected ? 'ring-2 ring-[#5B5FEF] ring-offset-2 ring-offset-[#F7F8FC]' : ''}">
              <i data-lucide="check" class="w-4 h-4 stroke-[2.75]"></i>
            </span>
          `;
        } else if (isSelected || isToday) {
          circleHtml = `
            <span class="w-9 h-9 rounded-full ${isSelected ? 'bg-[#5B5FEF] text-white shadow-md shadow-[#5B5FEF]/25' : 'bg-[#EEF0FF] text-[#5B5FEF] border border-[#C7CCFE]'} flex items-center justify-center text-xs font-bold tabular-nums">
              ${dateNum}
            </span>
          `;
        } else {
          circleHtml = `
            <span class="w-9 h-9 rounded-full bg-white border border-slate-200/80 ${isRest ? 'text-slate-400' : 'text-[#11131C]'} flex items-center justify-center text-xs font-bold tabular-nums hover:border-[#5B5FEF]/50 transition-colors">
              ${dateNum}
            </span>
          `;
        }

        let bottomLabel = "";
        if (isRest) {
          bottomLabel = `<span class="text-[10px] font-medium text-slate-400">Rest</span>`;
        } else if (sched.completed) {
          bottomLabel = `<span class="w-1.5 h-1.5 rounded-full bg-[#11131C]"></span>`;
        } else {
          bottomLabel = `<span class="w-1.5 h-1.5 rounded-full bg-[#5B5FEF]"></span>`;
        }

        return `
          <button type="button" class="calendar-day-btn flex flex-col items-center gap-1.5 py-1 rounded-2xl transition-all cursor-pointer" data-day-idx="${idx}">
            <span class="text-[11px] font-semibold ${isSelected || isToday ? 'text-[#5B5FEF]' : 'text-slate-500'}">${dayName}</span>
            ${circleHtml}
            <div class="h-3 flex items-center justify-center">${bottomLabel}</div>
          </button>
        `;
      }).join("");

      this.elWeeklyCalendarStrip.querySelectorAll(".calendar-day-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          this.selectedCalendarDayIdx = parseInt(btn.dataset.dayIdx, 10);
          this.renderHomeDashboard();
        });
      });
    }

    // 2. Active Program Progress Card
    const pct = Math.min(100, Math.max(4, Math.round((prog.completedWorkouts / prog.totalWorkouts) * 100)));
    const eyebrowEl = document.getElementById("home-program-eyebrow");
    const progCountEl = document.getElementById("home-program-workouts-progress");
    const progNameEl = document.getElementById("home-program-name");
    const progBarEl = document.getElementById("home-program-progress-bar");
    const daysLeftEl = document.getElementById("home-program-days-left");
    const coachNameEl = document.getElementById("home-program-coach-name");

    if (eyebrowEl) eyebrowEl.textContent = prog.eyebrow;
    if (progCountEl) progCountEl.textContent = `${prog.completedWorkouts} of ${prog.totalWorkouts} workouts`;
    if (progNameEl) progNameEl.textContent = prog.name;
    if (progBarEl) progBarEl.style.width = `${pct}%`;
    if (daysLeftEl) daysLeftEl.textContent = `${prog.daysLeft} days left`;
    if (coachNameEl) coachNameEl.textContent = `with ${prog.coachName}`;

    // 3. Featured Workout Hero Card for Selected Day
    const selectedSched = prog.schedule[this.selectedCalendarDayIdx] || prog.schedule[0];
    const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const wEyebrow = document.getElementById("home-workout-eyebrow");
    const wStatus = document.getElementById("home-workout-status-label");
    const wTitle = document.getElementById("home-workout-title");
    const wMeta = document.getElementById("home-workout-meta");
    const wImg = document.getElementById("home-workout-bg-img");
    const startLabel = document.getElementById("btn-home-start-label");
    const upNextText = document.getElementById("home-up-next-text");

    if (wEyebrow) wEyebrow.textContent = `${prog.eyebrow.split("•")[0].trim()} • DAY ${this.selectedCalendarDayIdx + 1}`;
    if (wStatus) {
      wStatus.textContent = selectedSched.completed
        ? "COMPLETED ✓"
        : selectedSched.type === "rest"
          ? "REST & RECOVERY"
          : this.selectedCalendarDayIdx < this.todayWeekIdx
            ? "CATCH UP"
            : "TODAY'S WORKOUT";
    }
    if (wTitle) wTitle.textContent = selectedSched.title;
    if (wMeta) wMeta.textContent = `${prog.name} • ${selectedSched.time} • ${selectedSched.duration}`;
    if (wImg && selectedSched.image) wImg.src = selectedSched.image;
    if (startLabel) {
      startLabel.textContent = selectedSched.completed
        ? "Repeat workout"
        : selectedSched.type === "rest"
          ? "Start recovery flow"
          : "Start workout";
    }

    // Find next upcoming workout after selected day
    let nextIdx = prog.schedule.findIndex((item, idx) => idx > this.selectedCalendarDayIdx && item.type === "workout");
    if (nextIdx === -1) nextIdx = prog.schedule.findIndex(item => item.type === "workout");
    if (upNextText && nextIdx !== -1) {
      upNextText.textContent = `${dayNames[nextIdx]} • ${prog.schedule[nextIdx].title}`;
    }

    // 4. Update Weekly Challenge Card in Community
    const completedThisWeek = prog.schedule.filter(s => s.completed).length;
    const challengePct = Math.min(100, Math.round((completedThisWeek / 4) * 100));
    const chText = document.getElementById("challenge-progress-text");
    const chPct = document.getElementById("challenge-progress-pct");
    const chBar = document.getElementById("challenge-progress-bar");
    if (chText) chText.textContent = `${completedThisWeek} of 4 sessions`;
    if (chPct) chPct.textContent = `${challengePct}%`;
    if (chBar) chBar.style.width = `${challengePct}%`;

    if (window.lucide) lucide.createIcons();
  }

  renderProgramsGrid() {
    if (!this.elProgramsGrid) return;
    this.elProgramsGrid.innerHTML = this.programs.map(prog => {
      const isActive = prog.id === this.activeProgramId;
      const pct = Math.min(100, Math.round((prog.completedWorkouts / prog.totalWorkouts) * 100));
      return `
        <div class="bg-white border ${isActive ? 'border-[#5B5FEF] ring-2 ring-[#5B5FEF]/15' : 'border-slate-200/90'} rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between card-hover-effect">
          <div>
            <div class="h-36 relative bg-[#11131C]">
              <img src="${this.escapeHtml(prog.image)}" alt="${this.escapeHtml(prog.name)}" class="w-full h-full object-cover opacity-85">
              <div class="absolute inset-0 bg-gradient-to-t from-[#11131C]/85 via-transparent to-transparent"></div>
              <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/90 text-[#11131C]">
                ${this.escapeHtml(prog.level)}
              </span>
              <span class="absolute bottom-3 left-3 text-xs font-bold text-white">${this.escapeHtml(prog.durationLabel)}</span>
            </div>
            <div class="p-4">
              <span class="text-[10px] font-bold uppercase tracking-[0.08em] text-[#5B5FEF] block">${this.escapeHtml(prog.coachName)}</span>
              <h4 class="text-base font-bold text-[#11131C] mt-0.5">${this.escapeHtml(prog.name)}</h4>
              <div class="mt-3">
                <div class="flex justify-between text-[11px] text-slate-500 mb-1 tabular-nums">
                  <span>${prog.completedWorkouts}/${prog.totalWorkouts} workouts</span>
                  <span class="font-semibold text-[#5B5FEF]">${pct}%</span>
                </div>
                <div class="w-full h-1.5 bg-[#F1F3F8] rounded-full overflow-hidden">
                  <div class="h-full bg-[#5B5FEF] rounded-full" style="width: ${pct}%"></div>
                </div>
              </div>
            </div>
          </div>
          <div class="p-4 pt-0">
            <button type="button" class="btn-activate-program w-full py-2 rounded-full text-xs font-semibold transition-all ${
              isActive
                ? 'bg-[#EEF0FF] text-[#5B5FEF] border border-[#C7CCFE]'
                : 'bg-[#5B5FEF] hover:bg-[#4A4EE0] text-white shadow-sm'
            }" data-program-id="${prog.id}">
              ${isActive ? 'Active Program ✓' : 'Set Active Program'}
            </button>
          </div>
        </div>
      `;
    }).join("");

    this.elProgramsGrid.querySelectorAll(".btn-activate-program").forEach(btn => {
      btn.addEventListener("click", () => {
        this.activeProgramId = btn.dataset.programId;
        this.saveData("coachpulse_active_program_id", this.activeProgramId);
        this.renderProgramsGrid();
        this.renderHomeDashboard();
        if (this.elTabHomeToday) this.elTabHomeToday.click();
        const prog = this.getActiveProgram();
        this.showToast(`Switched active program to ${prog.name}`, "success");
      });
    });
  }

  renderCommunityFeed() {
    if (!this.elCommunityFeedList) return;
    this.elCommunityFeedList.innerHTML = this.communityPosts.map(post => `
      <article class="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-[0_4px_20px_rgba(17,19,28,0.04)] space-y-3">
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <img src="${this.escapeHtml(post.avatar)}" alt="${this.escapeHtml(post.author)}" class="w-10 h-10 rounded-full object-cover border border-slate-200">
            <div>
              <div class="flex items-center gap-2">
                <h4 class="text-sm font-bold text-[#11131C]">${this.escapeHtml(post.author)}</h4>
                <span class="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EEF0FF] text-[#5B5FEF]">${this.escapeHtml(post.tag)}</span>
              </div>
              <span class="text-[11px] text-slate-400">${this.escapeHtml(post.timeAgo)}</span>
            </div>
          </div>
        </div>
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${this.escapeHtml(post.text)}</p>
        <div class="pt-2 border-t border-slate-100 flex items-center justify-between">
          <button type="button" class="btn-like-post inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
            post.likedByMe ? 'bg-[#EEF0FF] text-[#5B5FEF]' : 'bg-[#F7F8FC] text-slate-600 hover:bg-[#EEF0FF] hover:text-[#5B5FEF]'
          }" data-post-id="${post.id}">
            <i data-lucide="heart" class="w-3.5 h-3.5 ${post.likedByMe ? 'fill-[#5B5FEF] text-[#5B5FEF]' : ''}"></i>
            <span class="tabular-nums">${post.likes}</span> Cheer
          </button>
        </div>
      </article>
    `).join("");

    this.elCommunityFeedList.querySelectorAll(".btn-like-post").forEach(btn => {
      btn.addEventListener("click", () => {
        const post = this.communityPosts.find(p => p.id === btn.dataset.postId);
        if (!post) return;
        post.likedByMe = !post.likedByMe;
        post.likes += post.likedByMe ? 1 : -1;
        this.saveData("coachpulse_community_posts", this.communityPosts);
        this.renderCommunityFeed();
        if (this.isBackendOnline) {
          this.apiFetch(`/community/${encodeURIComponent(post.id)}/cheer`, {
            method: "POST",
            body: JSON.stringify({ likes: post.likes, likedByMe: post.likedByMe })
          }).catch(() => {});
        }
      });
    });

    if (window.lucide) lucide.createIcons();
  }

  handleCreateCommunityPost() {
    const input = document.getElementById("community-post-input");
    const tagSel = document.getElementById("community-post-tag");
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;

    const newPost = {
      id: "post-" + Date.now(),
      author: this.currentUser ? this.currentUser.name : "Alex Rivera",
      avatar: this.currentUser && this.currentUser.avatar
        ? this.currentUser.avatar
        : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      tag: tagSel ? tagSel.value : "Workout Completed",
      timeAgo: "Just now",
      text: text,
      likes: 1,
      likedByMe: true
    };

    this.communityPosts.unshift(newPost);
    this.saveData("coachpulse_community_posts", this.communityPosts);
    if (this.isBackendOnline) {
      this.apiFetch("/community", { method: "POST", body: JSON.stringify(newPost) }).catch(() => {});
    }
    input.value = "";
    this.renderCommunityFeed();
    this.showToast("Check-in posted to the community!", "success");
  }

  renderNotifications() {
    if (!this.elNotificationsList) return;
    const unreadCount = this.notifications.filter(n => n.unread).length;
    if (this.elNotificationBadgeDot) {
      if (unreadCount > 0) this.elNotificationBadgeDot.classList.remove("hidden");
      else this.elNotificationBadgeDot.classList.add("hidden");
    }

    if (this.notifications.length === 0) {
      this.elNotificationsList.innerHTML = `
        <div class="text-center py-16 text-slate-500">
          <i data-lucide="bell-off" class="w-10 h-10 mx-auto mb-3 text-slate-300"></i>
          <p class="text-sm font-semibold text-[#11131C]">All caught up</p>
          <p class="text-xs text-slate-500 mt-1">New workout reminders and coach notes appear here.</p>
        </div>
      `;
    } else {
      this.elNotificationsList.innerHTML = this.notifications.map(n => `
        <div class="p-4 rounded-2xl border ${n.unread ? 'bg-white border-[#5B5FEF]/40 shadow-sm' : 'bg-white/70 border-slate-200/80'} flex items-start gap-3">
          <div class="w-9 h-9 rounded-full ${n.unread ? 'bg-[#5B5FEF] text-white' : 'bg-[#EEF0FF] text-[#5B5FEF]'} flex items-center justify-center flex-shrink-0">
            <i data-lucide="${this.escapeHtml(n.icon || 'bell')}" class="w-4 h-4"></i>
          </div>
          <div class="flex-grow min-w-0">
            <div class="flex items-center justify-between gap-2">
              <h5 class="text-xs font-bold text-[#11131C]">${this.escapeHtml(n.title)}</h5>
              <span class="text-[10px] text-slate-400 whitespace-nowrap">${this.escapeHtml(n.time)}</span>
            </div>
            <p class="text-xs text-slate-600 mt-0.5 leading-relaxed">${this.escapeHtml(n.body)}</p>
          </div>
        </div>
      `).join("");
    }
    if (window.lucide) lucide.createIcons();
  }

  markAllNotificationsRead() {
    this.notifications = this.notifications.map(n => ({ ...n, unread: false }));
    this.saveData("coachpulse_notifications", this.notifications);
    this.renderNotifications();
    this.showToast("All notifications marked as read", "info");
  }

  // ===================================================================
  // FEATURE 1: CLIENT WORKOUT & NUTRITION HUB
  // ===================================================================
  getExerciseMedia(exerciseOrName) {
    const name = typeof exerciseOrName === "string"
      ? exerciseOrName
      : (exerciseOrName && exerciseOrName.name) || "";
    const customImage = typeof exerciseOrName === "object" && exerciseOrName && exerciseOrName.image
      ? exerciseOrName.image
      : null;
    const lower = name.toLowerCase();

    if (/squat|lunge|split|goblet|leg press/.test(lower)) {
      return {
        type: "squat",
        badge: "Lower Strength",
        photo: customImage || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=640&q=80"
      };
    }
    if (/rdl|deadlift|hinge|good morning|kettlebell swing/.test(lower)) {
      return {
        type: "rdl",
        badge: "Posterior Hinge",
        photo: customImage || "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=640&q=80"
      };
    }
    if (/shoulder|overhead|ohp|arnold|lateral|curl|press/.test(lower) && !/push|bench|chest/.test(lower)) {
      return {
        type: "press",
        badge: "Overhead Power",
        photo: customImage || "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=640&q=80"
      };
    }
    if (/raise|hanging|plank|crunch|core|ab|sit-up/.test(lower)) {
      return {
        type: "legraise",
        badge: "Core Control",
        photo: customImage || "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=640&q=80"
      };
    }
    if (/push-up|pushup|bench|chest|dip/.test(lower)) {
      return {
        type: "pushup",
        badge: "Upper Push",
        photo: customImage || "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=640&q=80"
      };
    }
    if (/jack|jump|burpee|cardio|hiit|sprint/.test(lower)) {
      return {
        type: "jacks",
        badge: "HIIT Conditioning",
        photo: customImage || "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=640&q=80"
      };
    }
    return {
      type: "generic",
      badge: "Strength Movement",
      photo: customImage || "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=640&q=80"
    };
  }

  renderExerciseSimulationSvg(exerciseOrName, sizeClass = "w-full h-full") {
    const { type } = this.getExerciseMedia(exerciseOrName);
    let inner = "";

    if (type === "squat") {
      inner = `
        <ellipse cx="60" cy="106" rx="28" ry="4" fill="#CBD5E1" opacity="0.65"/>
        <line x1="47" y1="74" x2="42" y2="104" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="73" y1="74" x2="78" y2="104" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        <g class="sim-squat-body">
          <path d="M46 72 L60 72 L74 72 L71 84 L49 84 Z" fill="#1E293B"/>
          <path d="M48 44 L72 44 L69 72 L51 72 Z" fill="#5B5FEF"/>
          <line x1="34" y1="43" x2="86" y2="43" stroke="#11131C" stroke-width="3.2" stroke-linecap="round"/>
          <rect x="27" y="34" width="6" height="18" rx="2" fill="#5B5FEF"/>
          <rect x="87" y="34" width="6" height="18" rx="2" fill="#5B5FEF"/>
          <line x1="48" y1="47" x2="36" y2="43" stroke="#F5B895" stroke-width="4" stroke-linecap="round"/>
          <line x1="72" y1="47" x2="84" y2="43" stroke="#F5B895" stroke-width="4" stroke-linecap="round"/>
          <circle cx="60" cy="30" r="8" fill="#F5B895"/>
          <path d="M53 27 Q60 20 67 27" stroke="#1E293B" stroke-width="3" fill="none" stroke-linecap="round"/>
        </g>
        <path d="M98 46 L98 76 M94 72 L98 78 L102 72" stroke="#5B5FEF" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
      `;
    } else if (type === "rdl") {
      inner = `
        <ellipse cx="60" cy="106" rx="26" ry="4" fill="#CBD5E1" opacity="0.65"/>
        <line x1="54" y1="68" x2="54" y2="104" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="65" y1="68" x2="66" y2="104" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        <g class="sim-rdl-torso">
          <rect x="52" y="36" width="16" height="32" rx="6" fill="#5B5FEF"/>
          <circle cx="60" cy="24" r="7.5" fill="#F5B895"/>
          <line x1="60" y1="42" x2="66" y2="66" stroke="#F5B895" stroke-width="4.2" stroke-linecap="round"/>
        </g>
        <g class="sim-rdl-bar">
          <line x1="36" y1="72" x2="86" y2="72" stroke="#11131C" stroke-width="3" stroke-linecap="round"/>
          <rect x="31" y="64" width="6" height="16" rx="2" fill="#5B5FEF"/>
          <rect x="85" y="64" width="6" height="16" rx="2" fill="#5B5FEF"/>
        </g>
        <path d="M88 42 Q98 56 88 70" stroke="#5B5FEF" stroke-width="1.8" fill="none" stroke-dasharray="3 2" opacity="0.7"/>
      `;
    } else if (type === "press") {
      inner = `
        <ellipse cx="60" cy="106" rx="24" ry="4" fill="#CBD5E1" opacity="0.65"/>
        <line x1="51" y1="74" x2="49" y2="104" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
        <line x1="69" y1="74" x2="71" y2="104" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
        <path d="M48 70 L72 70 L70 84 L50 84 Z" fill="#1E293B"/>
        <path d="M48 42 L72 42 L70 71 L50 71 Z" fill="#5B5FEF"/>
        <circle cx="60" cy="30" r="7.5" fill="#F5B895"/>
        <g class="sim-press-arms">
          <polyline points="48,45 36,44 36,28" fill="none" stroke="#F5B895" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="72,45 84,44 84,28" fill="none" stroke="#F5B895" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="29" y="23" width="14" height="5.5" rx="2" fill="#11131C"/>
          <rect x="77" y="23" width="14" height="5.5" rx="2" fill="#11131C"/>
        </g>
        <path d="M22 46 L22 22 M18 26 L22 20 L26 26" stroke="#5B5FEF" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
      `;
    } else if (type === "legraise") {
      inner = `
        <line x1="26" y1="16" x2="94" y2="16" stroke="#11131C" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="48" y1="16" x2="51" y2="38" stroke="#F5B895" stroke-width="4" stroke-linecap="round"/>
        <line x1="72" y1="16" x2="69" y2="38" stroke="#F5B895" stroke-width="4" stroke-linecap="round"/>
        <circle cx="60" cy="28" r="7" fill="#F5B895"/>
        <rect x="51" y="36" width="18" height="28" rx="6" fill="#5B5FEF"/>
        <g class="sim-leg-raise">
          <rect x="51" y="61" width="18" height="12" rx="3" fill="#1E293B"/>
          <line x1="55" y1="71" x2="55" y2="101" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
          <line x1="65" y1="71" x2="65" y2="101" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
        </g>
        <path d="M74 92 Q90 80 88 58" stroke="#5B5FEF" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.7"/>
      `;
    } else if (type === "pushup") {
      inner = `
        <ellipse cx="60" cy="96" rx="40" ry="4" fill="#CBD5E1" opacity="0.65"/>
        <line x1="34" y1="68" x2="34" y2="94" stroke="#F5B895" stroke-width="4.5" stroke-linecap="round"/>
        <g class="sim-pushup-body">
          <line x1="36" y1="64" x2="88" y2="88" stroke="#5B5FEF" stroke-width="10" stroke-linecap="round"/>
          <circle cx="28" cy="56" r="7" fill="#F5B895"/>
          <line x1="64" y1="77" x2="92" y2="92" stroke="#1E293B" stroke-width="7" stroke-linecap="round"/>
        </g>
      `;
    } else {
      inner = `
        <ellipse cx="60" cy="106" rx="26" ry="4" fill="#CBD5E1" opacity="0.65"/>
        <rect x="51" y="40" width="18" height="28" rx="6" fill="#5B5FEF"/>
        <circle cx="60" cy="28" r="7.5" fill="#F5B895"/>
        <g class="sim-jack-arm-l">
          <line x1="51" y1="44" x2="34" y2="62" stroke="#F5B895" stroke-width="4" stroke-linecap="round"/>
        </g>
        <g class="sim-jack-arm-r">
          <line x1="69" y1="44" x2="86" y2="62" stroke="#F5B895" stroke-width="4" stroke-linecap="round"/>
        </g>
        <g class="sim-jack-leg-l">
          <line x1="55" y1="68" x2="48" y2="103" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
        </g>
        <g class="sim-jack-leg-r">
          <line x1="65" y1="68" x2="72" y2="103" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
        </g>
      `;
    }

    return `<svg viewBox="0 0 120 120" class="${sizeClass}" aria-hidden="true">${inner}</svg>`;
  }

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
    const totalSets = this.routines.reduce((acc, ex) => acc + (ex.sets ? ex.sets.length : 0), 0);
    const doneSets = this.routines.reduce(
      (acc, ex) => acc + (ex.sets ? ex.sets.filter(s => s.completed).length : 0),
      0
    );
    if (this.elHubRoutineSummaryMeta) {
      this.elHubRoutineSummaryMeta.textContent = `${this.routines.length} exercises • ${doneSets}/${totalSets} sets complete`;
    }

    this.elHubExercisesList.innerHTML = this.routines.map((ex, exIdx) => {
      const media = this.getExerciseMedia(ex);
      const exDone = ex.sets.filter(s => s.completed).length;
      const isCurrentlyActive = !this.elInteractiveLoggerPanel?.classList.contains("hidden") && this.workoutPlayer.exIdx === exIdx;

      return `
      <div class="p-4 bg-[#F6F7FB] rounded-3xl border ${isCurrentlyActive ? 'border-[#5B5FEF] ring-2 ring-[#5B5FEF]/15' : 'border-slate-200/80'} space-y-3 transition-all">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-3.5 min-w-0">
            <button type="button" class="btn-preview-exercise-sim relative group w-20 h-20 rounded-2xl bg-white border border-slate-200 flex-shrink-0 overflow-hidden shadow-sm hover:border-[#5B5FEF] transition-all cursor-pointer" data-ex-idx="${exIdx}" title="Click to preview & start guided simulation">
              <div class="w-full h-full p-1 bg-[radial-gradient(#E2E8F0_1px,transparent_1px)] [background-size:8px_8px]">
                ${this.renderExerciseSimulationSvg(ex)}
              </div>
              <img src="${this.escapeHtml(media.photo)}" alt="${this.escapeHtml(ex.name)}" class="w-7 h-7 rounded-lg object-cover border-2 border-white shadow absolute bottom-1 right-1" onerror="this.style.display='none'">
              <span class="absolute top-1 left-1 w-4 h-4 rounded-full bg-[#EEF0FF] text-[#5B5FEF] text-[9px] font-bold flex items-center justify-center opacity-90 group-hover:bg-[#5B5FEF] group-hover:text-white transition-colors">
                ▶
              </span>
            </button>
            <div class="min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="w-6 h-6 rounded-full bg-[#EEF0FF] text-[#5B5FEF] font-bold text-xs flex items-center justify-center tabular-nums flex-shrink-0">
                  ${exIdx + 1}
                </span>
                <h5 class="text-sm font-bold text-[#11131C] truncate">${this.escapeHtml(ex.name)}</h5>
                <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">${media.badge}</span>
              </div>
              <p class="text-xs text-slate-500 italic mt-1 line-clamp-2">"${this.escapeHtml(ex.cues)}"</p>
              <div class="flex items-center gap-2 mt-1.5 text-[11px] font-semibold text-slate-500">
                <span>${exDone}/${ex.sets.length} sets logged</span>
                <span>•</span>
                <button type="button" class="btn-preview-exercise-sim text-[#5B5FEF] hover:underline font-bold cursor-pointer" data-ex-idx="${exIdx}">Simulate &amp; Guide →</button>
              </div>
            </div>
          </div>
          <div class="flex items-center gap-2 self-start sm:self-center text-xs flex-shrink-0">
            <span class="bg-white border border-slate-200 px-3 py-1 rounded-full text-slate-700 font-semibold tabular-nums">
              ${ex.targetSets} sets × ${this.escapeHtml(ex.targetReps)}
            </span>
            <span class="bg-[#EEF0FF] border border-[#D8DCFE] px-3 py-1 rounded-full text-[#5B5FEF] font-bold tabular-nums">
              ${this.escapeHtml(ex.targetWeight)}
            </span>
          </div>
        </div>

        <!-- Sets logger table (editable weight & reps) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
          ${ex.sets.map((s, sIdx) => `
            <div class="p-2.5 rounded-2xl border ${s.completed ? 'border-[#5B5FEF] bg-[#EEF0FF]' : 'border-slate-200 bg-white'} flex items-center justify-between gap-2 transition-colors">
              <div class="min-w-0">
                <span class="text-[10px] uppercase font-bold text-slate-400 block">Set ${s.setNumber}</span>
                <div class="flex items-center gap-1 mt-0.5 text-[11px] font-bold text-[#11131C] tabular-nums">
                  <input type="number" min="0" step="5" value="${s.weight}" class="set-weight-input w-12 bg-[#F4F5F9] border border-slate-200 rounded-lg px-1.5 py-0.5 text-center text-[11px] font-bold text-[#11131C] focus:outline-none focus:ring-1 focus:ring-[#5B5FEF]" data-ex-idx="${exIdx}" data-set-idx="${sIdx}" title="Weight (lbs)">
                  <span class="text-slate-400 font-normal">×</span>
                  <input type="number" min="1" value="${s.reps}" class="set-reps-input w-10 bg-[#F4F5F9] border border-slate-200 rounded-lg px-1 py-0.5 text-center text-[11px] font-bold text-[#11131C] focus:outline-none focus:ring-1 focus:ring-[#5B5FEF]" data-ex-idx="${exIdx}" data-set-idx="${sIdx}" title="Reps">
                </div>
              </div>
              <input type="checkbox" class="set-complete-checkbox rounded text-[#5B5FEF] focus:ring-0 bg-white border-slate-300 cursor-pointer flex-shrink-0"
                     data-ex-idx="${exIdx}" data-set-idx="${sIdx}" ${s.completed ? 'checked' : ''}>
            </div>
          `).join('')}
        </div>
      </div>
    `}).join("");

    // Bind interactive simulation launchers on each exercise card
    this.elHubExercisesList.querySelectorAll(".btn-preview-exercise-sim").forEach(btn => {
      btn.addEventListener("click", () => {
        const exIdx = parseInt(btn.dataset.exIdx, 10) || 0;
        const ex = this.routines[exIdx];
        const firstIncomplete = ex ? ex.sets.findIndex(s => !s.completed) : 0;
        this.startInteractiveWorkout(exIdx, firstIncomplete >= 0 ? firstIncomplete : 0);
        if (this.elInteractiveLoggerPanel) {
          this.elInteractiveLoggerPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });

    // Bind editable weight & reps inputs
    this.elHubExercisesList.querySelectorAll(".set-weight-input").forEach(inp => {
      inp.addEventListener("change", (e) => {
        const exIdx = parseInt(e.target.dataset.exIdx, 10);
        const setIdx = parseInt(e.target.dataset.setIdx, 10);
        this.routines[exIdx].sets[setIdx].weight = Math.max(0, parseFloat(e.target.value) || 0);
        this.saveData("coachpulse_routines", this.routines);
      });
    });

    this.elHubExercisesList.querySelectorAll(".set-reps-input").forEach(inp => {
      inp.addEventListener("change", (e) => {
        const exIdx = parseInt(e.target.dataset.exIdx, 10);
        const setIdx = parseInt(e.target.dataset.setIdx, 10);
        this.routines[exIdx].sets[setIdx].reps = Math.max(1, parseInt(e.target.value, 10) || 1);
        this.saveData("coachpulse_routines", this.routines);
      });
    });

    // Bind checkboxes to save completion and play audio feedback
    this.elHubExercisesList.querySelectorAll(".set-complete-checkbox").forEach(cb => {
      cb.addEventListener("change", (e) => {
        const exIdx = parseInt(e.target.dataset.exIdx, 10);
        const setIdx = parseInt(e.target.dataset.setIdx, 10);
        this.routines[exIdx].sets[setIdx].completed = e.target.checked;
        this.saveData("coachpulse_routines", this.routines);
        this.renderClientRoutines();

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
    const targetEl = document.getElementById("nutrition-calories-target");
    if (targetEl) targetEl.textContent = n.caloriesTarget.toLocaleString();
    const remEl = document.getElementById("nutrition-calories-remaining");
    if (remEl) {
      const rem = Math.max(0, n.caloriesTarget - n.caloriesCurrent);
      remEl.textContent = rem > 0
        ? `${rem.toLocaleString()} kcal remaining to hit your daily goal`
        : "Daily calorie target reached!";
    }
    const calPct = Math.min(100, Math.round((n.caloriesCurrent / n.caloriesTarget) * 100));
    document.getElementById("bar-calories").style.width = calPct + "%";

    const pPct = Math.min(100, Math.round((n.proteinCurrent / n.proteinTarget) * 100));
    document.getElementById("text-protein-val").innerHTML = `${n.proteinCurrent}g <span class="text-xs font-normal text-slate-400">/ ${n.proteinTarget}g</span>`;
    document.getElementById("text-protein-pct").textContent = pPct + "%";
    document.getElementById("bar-protein").style.width = pPct + "%";

    const cPct = Math.min(100, Math.round((n.carbsCurrent / n.carbsTarget) * 100));
    document.getElementById("text-carbs-val").innerHTML = `${n.carbsCurrent}g <span class="text-xs font-normal text-slate-400">/ ${n.carbsTarget}g</span>`;
    document.getElementById("text-carbs-pct").textContent = cPct + "%";
    document.getElementById("bar-carbs").style.width = cPct + "%";

    const fPct = Math.min(100, Math.round((n.fatsCurrent / n.fatsTarget) * 100));
    document.getElementById("text-fats-val").innerHTML = `${n.fatsCurrent}g <span class="text-xs font-normal text-slate-400">/ ${n.fatsTarget}g</span>`;
    document.getElementById("text-fats-pct").textContent = fPct + "%";
    document.getElementById("bar-fats").style.width = fPct + "%";

    const wPct = Math.min(100, Math.round((n.waterCurrent / n.waterTarget) * 100));
    document.getElementById("text-water-val").innerHTML = `${n.waterCurrent.toFixed(1)}L <span class="text-xs font-normal text-slate-400">/ ${n.waterTarget}L</span>`;
    document.getElementById("text-water-pct").textContent = wPct + "%";
    document.getElementById("bar-water").style.width = wPct + "%";
  }

  startInteractiveWorkout(startExIdx = 0, startSetIdx = 0) {
    if (!this.routines || this.routines.length === 0) return;
    const exIdx = Math.max(0, Math.min(startExIdx, this.routines.length - 1));
    const ex = this.routines[exIdx];
    const setIdx = Math.max(0, Math.min(startSetIdx, (ex.sets ? ex.sets.length - 1 : 0)));

    this.workoutPlayer.exIdx = exIdx;
    this.workoutPlayer.setIdx = setIdx;
    this.workoutPlayer.isPaused = false;
    this.elInteractiveLoggerPanel.classList.remove("hidden");

    this.setWorkoutPlayerPhase("READY");
    this.renderClientRoutines();
    this.playBeep(650, 0.16);
    this.showToast(`Guided workout ready: ${ex.name}`, "success");
  }

  setWorkoutPlayerPhase(phase) {
    const ex = this.routines[this.workoutPlayer.exIdx] || this.routines[0];
    if (!ex) return;

    this.workoutPlayer.phase = phase;
    this.workoutPlayer.isPaused = false;

    if (phase === "READY") {
      this.workoutPlayer.seconds = 10;
      this.workoutPlayer.totalSeconds = 10;
    } else if (phase === "ACTIVE") {
      this.workoutPlayer.seconds = 45;
      this.workoutPlayer.totalSeconds = 45;
    } else {
      const restSec = ex.restSeconds || 60;
      this.workoutPlayer.seconds = restSec;
      this.workoutPlayer.totalSeconds = restSec;
    }

    clearInterval(this.workoutPlayer.timerInterval);
    this.workoutPlayer.timerInterval = setInterval(() => this.tickWorkoutPlayer(), 1000);
    this.renderInteractivePlayer();
  }

  renderInteractivePlayer() {
    const ex = this.routines[this.workoutPlayer.exIdx];
    if (!ex) return;
    const totalSets = ex.sets ? ex.sets.length : 1;
    const currentSet = (ex.sets && ex.sets[this.workoutPlayer.setIdx]) || { setNumber: 1, weight: 0, reps: 10 };

    if (this.elPlayerStepCounter) {
      this.elPlayerStepCounter.textContent = `Exercise ${this.workoutPlayer.exIdx + 1}/${this.routines.length} • Set ${this.workoutPlayer.setIdx + 1}/${totalSets}`;
    }
    if (this.elPlayerExerciseName) {
      this.elPlayerExerciseName.textContent = ex.name;
    }
    if (this.elPlayerExerciseSpecs) {
      const weightLabel = currentSet.weight > 0 ? `${currentSet.weight} lbs` : "Bodyweight";
      this.elPlayerExerciseSpecs.textContent = `Set ${this.workoutPlayer.setIdx + 1} of ${totalSets} • ${weightLabel} × ${currentSet.reps} reps`;
    }
    if (this.elPlayerExerciseCue) {
      this.elPlayerExerciseCue.textContent = `"${ex.cues}"`;
    }

    this.renderInteractivePlayerVisual();
    this.renderInteractivePlayerControls();
    this.updateWorkoutPlayerRing();
    if (window.lucide) lucide.createIcons();
  }

  renderInteractivePlayerVisual() {
    const ex = this.routines[this.workoutPlayer.exIdx];
    if (!ex || !this.elPlayerVisualStage) return;
    const media = this.getExerciseMedia(ex);

    if (this.elBtnPlayerModeSim && this.elBtnPlayerModePhoto) {
      if (this.workoutPlayer.viewMode === "sim") {
        this.elBtnPlayerModeSim.className = "px-2.5 py-1 rounded-full bg-[#5B5FEF] text-white transition-all cursor-pointer";
        this.elBtnPlayerModePhoto.className = "px-2.5 py-1 rounded-full text-slate-600 hover:text-[#11131C] transition-all cursor-pointer";
      } else {
        this.elBtnPlayerModePhoto.className = "px-2.5 py-1 rounded-full bg-[#5B5FEF] text-white transition-all cursor-pointer";
        this.elBtnPlayerModeSim.className = "px-2.5 py-1 rounded-full text-slate-600 hover:text-[#11131C] transition-all cursor-pointer";
      }
    }

    if (this.workoutPlayer.viewMode === "photo") {
      this.elPlayerVisualStage.innerHTML = `
        <img src="${this.escapeHtml(media.photo)}" alt="${this.escapeHtml(ex.name)}" class="w-full h-full object-cover" onerror="this.style.display='none'">
        <div class="absolute bottom-2 left-2 px-2.5 py-1 rounded-full bg-[#11131C]/80 backdrop-blur-sm text-white text-[10px] font-bold">
          Form Reference Photo
        </div>
        <div class="w-12 h-12 rounded-xl bg-white/95 border border-slate-200 p-1 shadow-md absolute bottom-2 right-2">
          ${this.renderExerciseSimulationSvg(ex)}
        </div>
      `;
    } else {
      this.elPlayerVisualStage.innerHTML = `
        <div class="w-40 h-40">
          ${this.renderExerciseSimulationSvg(ex)}
        </div>
        <img src="${this.escapeHtml(media.photo)}" alt="${this.escapeHtml(ex.name)}" class="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-md absolute bottom-2.5 right-2.5" onerror="this.style.display='none'" title="Live photo guide">
        <span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/90 border border-slate-200 text-[10px] font-bold text-[#5B5FEF]">
          ${media.badge}
        </span>
      `;
    }
  }

  renderInteractivePlayerControls() {
    const phase = this.workoutPlayer.phase;
    if (this.elPlayerPhaseBadge) {
      if (phase === "READY") {
        this.elPlayerPhaseBadge.textContent = "Ready to go!";
        this.elPlayerPhaseBadge.className = "text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EEF0FF] text-[#5B5FEF]";
      } else if (phase === "ACTIVE") {
        this.elPlayerPhaseBadge.textContent = "Live Set Active";
        this.elPlayerPhaseBadge.className = "text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700";
      } else {
        this.elPlayerPhaseBadge.textContent = "Rest Recovery";
        this.elPlayerPhaseBadge.className = "text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-700";
      }
    }

    if (this.elPlayerRingSublabel) {
      this.elPlayerRingSublabel.textContent = this.workoutPlayer.isPaused
        ? "PAUSED"
        : (phase === "READY" ? "GET READY" : phase === "ACTIVE" ? "SET ACTIVE" : "REST");
    }

    if (this.elPlayerPrimaryActionLabel) {
      this.elPlayerPrimaryActionLabel.textContent = phase === "READY"
        ? "Start Set Now"
        : phase === "ACTIVE"
          ? "Complete Set & Rest"
          : "Next Set Now";
    }

    if (this.elBtnPlayerPause) {
      this.elBtnPlayerPause.innerHTML = this.workoutPlayer.isPaused
        ? '<i data-lucide="play" class="w-3.5 h-3.5"></i>'
        : '<i data-lucide="pause" class="w-3.5 h-3.5"></i>';
    }
  }

  updateWorkoutPlayerRing() {
    const total = Math.max(1, this.workoutPlayer.totalSeconds);
    const secs = Math.max(0, this.workoutPlayer.seconds);
    const circumference = 282.74;
    const progress = secs / total;
    const offset = circumference * (1 - progress);

    if (this.elPlayerRingCircle) {
      this.elPlayerRingCircle.style.strokeDashoffset = offset.toFixed(2);
      this.elPlayerRingCircle.style.stroke = this.workoutPlayer.phase === "REST"
        ? "#F59E0B"
        : this.workoutPlayer.phase === "ACTIVE"
          ? "#10B981"
          : "#5B5FEF";
    }
    if (this.elPlayerRingDigits) {
      this.elPlayerRingDigits.textContent = secs;
    }
    if (this.elLoggerRestTimerDisplay) {
      const mins = Math.floor(secs / 60);
      const rem = secs % 60;
      this.elLoggerRestTimerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
    }
  }

  tickWorkoutPlayer() {
    if (this.workoutPlayer.isPaused) return;
    if (this.elInteractiveLoggerPanel && this.elInteractiveLoggerPanel.classList.contains("hidden")) {
      clearInterval(this.workoutPlayer.timerInterval);
      return;
    }

    this.workoutPlayer.seconds = Math.max(0, this.workoutPlayer.seconds - 1);
    this.updateWorkoutPlayerRing();

    if (this.workoutPlayer.seconds <= 3 && this.workoutPlayer.seconds > 0) {
      this.playBeep(520, 0.08);
    }

    if (this.workoutPlayer.seconds <= 0) {
      if (this.workoutPlayer.phase === "READY") {
        this.playBeep(820, 0.22);
        this.setWorkoutPlayerPhase("ACTIVE");
      } else if (this.workoutPlayer.phase === "ACTIVE") {
        this.completeActivePlayerSet();
      } else {
        this.playBeep(880, 0.25);
        this.advanceWorkoutPlayer(1);
      }
    }
  }

  completeActivePlayerSet() {
    const ex = this.routines[this.workoutPlayer.exIdx];
    if (ex && ex.sets && ex.sets[this.workoutPlayer.setIdx]) {
      ex.sets[this.workoutPlayer.setIdx].completed = true;
      this.saveData("coachpulse_routines", this.routines);
      this.renderClientRoutines();
    }
    this.playBeep(840, 0.18, "sine");

    const hasMoreSets = ex && ex.sets && this.workoutPlayer.setIdx < ex.sets.length - 1;
    const hasMoreExercises = this.workoutPlayer.exIdx < this.routines.length - 1;
    if (!hasMoreSets && !hasMoreExercises) {
      this.showToast("Final set logged! Click Complete & Log Workout to finish.", "success");
      this.setWorkoutPlayerPhase("REST");
      return;
    }

    this.showToast("Set logged! Rest recovery countdown started.", "info");
    this.setWorkoutPlayerPhase("REST");
  }

  advanceWorkoutPlayer(direction = 1) {
    if (!this.routines || this.routines.length === 0) return;
    let exIdx = this.workoutPlayer.exIdx;
    let setIdx = this.workoutPlayer.setIdx;

    if (direction >= 0) {
      const curEx = this.routines[exIdx];
      if (curEx && curEx.sets && setIdx < curEx.sets.length - 1) {
        setIdx += 1;
      } else if (exIdx < this.routines.length - 1) {
        exIdx += 1;
        setIdx = 0;
      } else {
        exIdx = 0;
        setIdx = 0;
        this.showToast("Reached end of routine — looping back to Exercise 1.", "info");
      }
    } else {
      if (setIdx > 0) {
        setIdx -= 1;
      } else if (exIdx > 0) {
        exIdx -= 1;
        const prevEx = this.routines[exIdx];
        setIdx = prevEx && prevEx.sets ? Math.max(0, prevEx.sets.length - 1) : 0;
      } else {
        this.showToast("Already at Exercise 1, Set 1.", "info");
        return;
      }
    }

    this.workoutPlayer.exIdx = exIdx;
    this.workoutPlayer.setIdx = setIdx;
    this.renderClientRoutines();
    this.setWorkoutPlayerPhase("READY");
    this.playBeep(640, 0.12);
  }

  stopWorkoutPlayerTimers() {
    clearInterval(this.workoutPlayer.timerInterval);
    clearInterval(this.loggerRestTimerInterval);
  }

  startRestTimer(seconds = 60) {
    clearInterval(this.loggerRestTimerInterval);
    clearInterval(this.workoutPlayer.timerInterval);
    this.loggerRestSeconds = seconds;

    if (this.elInteractiveLoggerPanel && !this.elInteractiveLoggerPanel.classList.contains("hidden")) {
      this.workoutPlayer.phase = "REST";
      this.workoutPlayer.seconds = seconds;
      this.workoutPlayer.totalSeconds = seconds;
      this.workoutPlayer.isPaused = false;
      this.workoutPlayer.timerInterval = setInterval(() => this.tickWorkoutPlayer(), 1000);
      this.renderInteractivePlayer();
      return;
    }

    const updateDisplay = () => {
      const mins = Math.floor(this.loggerRestSeconds / 60);
      const secs = this.loggerRestSeconds % 60;
      if (this.elLoggerRestTimerDisplay) {
        this.elLoggerRestTimerDisplay.textContent = 
          `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      }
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
    this.stopWorkoutPlayerTimers();
    this.elInteractiveLoggerPanel.classList.add("hidden");
    this.playBeep(880, 0.4);

    // Update progress stats
    const currentCount = parseInt(localStorage.getItem("coachpulse_workouts_count") || "18") + 1;
    localStorage.setItem("coachpulse_workouts_count", currentCount.toString());
    const el = document.getElementById("stat-workouts-count");
    if (el) el.textContent = currentCount.toString();

    // Sync active program & calendar day completion
    const prog = this.getActiveProgram();
    if (prog) {
      prog.completedWorkouts = Math.min(prog.totalWorkouts, (prog.completedWorkouts || 0) + 1);
      if (prog.schedule && prog.schedule[this.selectedCalendarDayIdx]) {
        prog.schedule[this.selectedCalendarDayIdx].completed = true;
      }
      this.saveData("coachpulse_programs", this.programs);
      this.renderHomeDashboard();
    }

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
        <div class="p-3 rounded-2xl bg-white border border-slate-200/80 text-[#11131C]">
          <span class="font-bold text-[#5B5FEF] block text-[10px]">Coach ${this.escapeHtml(trainerFirstName)}:</span>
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
      <label class="flex items-center gap-2.5 p-3 rounded-2xl bg-white border border-slate-200/80 text-xs text-[#11131C] font-medium cursor-pointer hover:border-[#5B5FEF]/40 transition-colors">
        <input type="checkbox" ${item.completed ? 'checked' : ''} class="rounded text-[#5B5FEF] focus:ring-0 bg-white border-slate-300">
        <span>${this.escapeHtml(item.name)}</span>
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
    if (this.elHudTimerDigits) this.elHudTimerDigits.className = "text-4xl font-bold font-mono text-white tabular-nums";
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
      toggleBtn.innerHTML = `<i data-lucide="${iconName}" id="icon-timer-toggle" class="w-4 h-4 fill-white"></i>`;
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
          this.elHudTimerDigits.className = "text-4xl font-bold font-mono text-[#C7CCFE] tabular-nums";
          this.elRoomLiveFormCue.textContent = '"Shake out the legs and take deep belly breaths. Next round begins in 15 seconds."';
          this.updateVirtualTimerHUD();
        } else {
          this.virtualTimerMode = "WORK";
          this.virtualTimerSeconds = 45;
          this.virtualRound = Math.min(this.virtualTotalRounds, this.virtualRound + 1);
          this.playBeep(920, 0.35);
          this.elHudTimerModeLabel.textContent = "WORK INTERVAL";
          this.elHudTimerDigits.className = "text-4xl font-bold font-mono text-white tabular-nums";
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
    this.elHudTimerDigits.className = "text-4xl font-bold font-mono text-white tabular-nums";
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
    msgDiv.className = "p-3 rounded-2xl bg-[#5B5FEF] text-white text-xs ml-4 shadow-sm";
    msgDiv.innerHTML = `<span class="font-bold text-white/80 block text-[10px]">You:</span> ${this.escapeHtml(text)}`;
    this.elRoomChatMessages.appendChild(msgDiv);
    this.elRoomChatMessages.scrollTop = this.elRoomChatMessages.scrollHeight;

    const coachFirstName = this.activeVirtualSession && this.activeVirtualSession.trainerName
      ? this.activeVirtualSession.trainerName.split(" ")[0]
      : "Elena";

    setTimeout(() => {
      const coachReply = document.createElement("div");
      coachReply.className = "p-3 rounded-2xl bg-white border border-slate-200/80 text-[#11131C] text-xs mr-4";
      coachReply.innerHTML = `<span class="font-bold text-[#5B5FEF] block text-[10px]">Coach ${this.escapeHtml(coachFirstName)}:</span> Roger that! Form looked super crisp on that last set. Let's finish strong!`;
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
      <div class="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-2xl text-xs">
        <label class="flex items-center gap-2.5 cursor-pointer">
          <input type="checkbox" class="day-toggle-cb rounded text-[#5B5FEF] bg-white border-slate-300" 
                 data-idx="${idx}" ${d.active ? 'checked' : ''}>
          <span class="font-bold ${d.active ? 'text-[#11131C]' : 'text-slate-400'}">${d.day}</span>
        </label>
        <div class="flex items-center gap-2">
          <select class="bg-[#F4F5F9] border border-slate-200 rounded-xl px-2.5 py-1 text-[#11131C] day-start-select" 
                  data-idx="${idx}" ${!d.active ? 'disabled' : ''}>
            <option value="07:00 AM" ${d.start === '07:00 AM' ? 'selected' : ''}>07:00 AM</option>
            <option value="08:00 AM" ${d.start === '08:00 AM' ? 'selected' : ''}>08:00 AM</option>
            <option value="09:00 AM" ${d.start === '09:00 AM' ? 'selected' : ''}>09:00 AM</option>
          </select>
          <span class="text-slate-400">to</span>
          <select class="bg-[#F4F5F9] border border-slate-200 rounded-xl px-2.5 py-1 text-[#11131C] day-end-select" 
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
        this.saveData("coachpulse_coach_availability", this.coachAvailability);
        this.renderAvailabilitySettings();
      });
    });

    this.elCoachDaysContainer.querySelectorAll(".day-start-select").forEach(sel => {
      sel.addEventListener("change", (e) => {
        const idx = parseInt(e.target.dataset.idx, 10);
        this.coachAvailability.days[idx].start = e.target.value;
        this.saveData("coachpulse_coach_availability", this.coachAvailability);
      });
    });

    this.elCoachDaysContainer.querySelectorAll(".day-end-select").forEach(sel => {
      sel.addEventListener("change", (e) => {
        const idx = parseInt(e.target.dataset.idx, 10);
        this.coachAvailability.days[idx].end = e.target.value;
        this.saveData("coachpulse_coach_availability", this.coachAvailability);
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
      <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 border border-rose-200 text-rose-700 rounded-full text-xs font-semibold">
        <i data-lucide="calendar-x" class="w-3.5 h-3.5"></i> ${this.escapeHtml(dateStr)}
        <button class="remove-block-date-btn text-rose-400 hover:text-rose-700 ml-1" data-date="${this.escapeHtml(dateStr)}">&times;</button>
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
        btn.className = "star-rating-btn text-slate-300 p-1";
        if (icon) icon.setAttribute("class", "w-7 h-7 fill-transparent text-slate-300 pointer-events-none");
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
    const activeTags = Array.from(document.querySelectorAll(".review-tag-chip"))
      .filter(chip => chip.classList.contains("border-[#5B5FEF]"))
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
        diffEl.className = diff <= 0 ? "text-[10px] text-[#5B5FEF] font-bold tabular-nums" : "text-[10px] text-slate-600 font-bold tabular-nums";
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
      <div class="p-3.5 bg-white border border-slate-200/80 rounded-2xl shadow-sm">
        <span class="text-[10px] uppercase font-bold text-slate-500 block truncate">${this.escapeHtml(pr.exercise)}</span>
        <h5 class="text-base font-bold text-[#11131C] mt-0.5 tabular-nums">${this.escapeHtml(pr.record)}</h5>
        <span class="text-[10px] text-[#5B5FEF] font-semibold">Logged: ${this.escapeHtml(pr.date)}</span>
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
            <stop offset="0%" stop-color="#5B5FEF" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#5B5FEF" stop-opacity="0.0"/>
          </linearGradient>
        </defs>

        <!-- Baseline Gridlines -->
        <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="#E2E8F0" stroke-dasharray="4"/>
        <line x1="${padding}" y1="${padding}" x2="${width - padding}" y2="${padding}" stroke="#E2E8F0" stroke-dasharray="4"/>

        <!-- Filled Gradient Area -->
        <path d="${areaD}" fill="url(#chartGradient)"/>

        <!-- Stroke Line -->
        <path d="${pathD}" fill="none" stroke="#5B5FEF" stroke-width="3" stroke-linecap="round"/>

        <!-- Data Point Nodes -->
        ${points.map(p => `
          <circle cx="${p.x}" cy="${p.y}" r="5" fill="#FFFFFF" stroke="#5B5FEF" stroke-width="3"/>
          <text x="${p.x}" y="${p.y - 11}" fill="#11131C" font-size="11" font-weight="bold" text-anchor="middle">
            ${p.weight}
          </text>
          <text x="${p.x}" y="${height - 8}" fill="#64748B" font-size="10" text-anchor="middle">
            ${this.escapeHtml(p.date)}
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
  getSelectedAuthRole() {
    const isSignupVisible = this.elFormSignup && !this.elFormSignup.classList.contains("hidden");
    if (!isSignupVisible) return "client";
    const roleRadio = document.querySelector("input[name='signup-role']:checked");
    return roleRadio ? roleRadio.value : "client";
  }

  initGoogleAuth(retryCount = 0) {
    if (!this.googleClientId || window.location.protocol === "file:") return;
    const gsi = window.google && window.google.accounts;
    if (!gsi) {
      if (retryCount < 6) {
        setTimeout(() => this.initGoogleAuth(retryCount + 1), 600);
      }
      return;
    }

    try {
      if (gsi.id) {
        gsi.id.initialize({
          client_id: this.googleClientId,
          callback: (response) => this.handleGoogleCredentialResponse(response)
        });
      }
      if (gsi.oauth2) {
        this.googleTokenClient = gsi.oauth2.initTokenClient({
          client_id: this.googleClientId,
          scope: "openid email profile",
          callback: (tokenResponse) => this.handleGoogleAccessTokenResponse(tokenResponse),
          error_callback: (err) => {
            console.warn("Google OAuth popup error:", err);
            this.showToast("Google popup blocked or origin not authorized. Choose an account below instead.", "info");
            if (this.elGoogleAuthSetupPanel) {
              this.elGoogleAuthSetupPanel.classList.remove("hidden");
            }
          }
        });
      }
      if (this.elGoogleSigninLabel) {
        this.elGoogleSigninLabel.textContent = "Continue with Google";
      }
    } catch (err) {
      console.warn("Google Identity init notice:", err);
    }
  }

  handleGoogleSignInClick() {
    const canUseLiveOAuth =
      Boolean(this.googleClientId) &&
      window.location.protocol !== "file:";

    if (canUseLiveOAuth && this.googleTokenClient) {
      this.googleTokenClient.requestAccessToken({ prompt: "select_account" });
      return;
    }

    if (canUseLiveOAuth && window.google && window.google.accounts && window.google.accounts.id) {
      window.google.accounts.id.prompt();
      return;
    }

    if (this.elGoogleAuthSetupPanel) {
      const opening = this.elGoogleAuthSetupPanel.classList.contains("hidden");
      this.elGoogleAuthSetupPanel.classList.toggle("hidden");
      if (opening) {
        this.elGoogleAuthSetupPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  async handleGoogleCredentialResponse(response) {
    if (!response || !response.credential) {
      this.showToast("Google Sign-In did not return a credential.", "info");
      return;
    }

    const role = this.getSelectedAuthRole();
    if (this.isBackendOnline && this.googleConfigured) {
      try {
        const res = await this.apiFetch("/auth/google", {
          method: "POST",
          body: JSON.stringify({ credential: response.credential, role })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          this.showToast(data.error || data.detail || "Google authentication failed", "info");
          return;
        }
        if (data.token) {
          this.authToken = data.token;
          this.saveData("coachpulse_auth_token", data.token);
        }
        this.loginUser(data.user, true);
        return;
      } catch (err) {
        console.warn("Backend Google login error:", err);
      }
    }

    // Client-side ID token decode when backend is offline or Client ID was added only in UI
    try {
      const payloadSegment = response.credential.split(".")[1] || "";
      const padded = payloadSegment.replace(/-/g, "+").replace(/_/g, "/");
      const bytes = Uint8Array.from(atob(padded), c => c.charCodeAt(0));
      const profile = JSON.parse(new TextDecoder().decode(bytes));
      this.loginUser({
        id: "google-" + (profile.sub || Date.now()),
        name: profile.name || profile.email.split("@")[0],
        email: profile.email,
        role,
        avatar: profile.picture || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
        authProvider: "google"
      }, true);
    } catch (err) {
      this.showToast("Could not parse Google credential token.", "info");
    }
  }

  async handleGoogleAccessTokenResponse(tokenResponse) {
    if (!tokenResponse || tokenResponse.error || !tokenResponse.access_token) {
      if (tokenResponse && tokenResponse.error !== "popup_closed_by_user") {
        this.showToast("Google sign-in was cancelled or failed.", "info");
      }
      return;
    }

    const role = this.getSelectedAuthRole();
    if (this.isBackendOnline && this.googleConfigured) {
      try {
        const res = await this.apiFetch("/auth/google", {
          method: "POST",
          body: JSON.stringify({ accessToken: tokenResponse.access_token, role })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          this.showToast(data.error || data.detail || "Google verification failed", "info");
          return;
        }
        if (data.token) {
          this.authToken = data.token;
          this.saveData("coachpulse_auth_token", data.token);
        }
        this.loginUser(data.user, true);
        return;
      } catch (err) {
        console.warn("Backend Google token verification notice:", err);
      }
    }

    try {
      const userRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
      });
      if (!userRes.ok) throw new Error("Failed to fetch Google userinfo");
      const profile = await userRes.json();
      this.loginUser({
        id: "google-" + (profile.sub || Date.now()),
        name: profile.name || profile.email.split("@")[0],
        email: profile.email,
        role,
        avatar: profile.picture || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
        authProvider: "google"
      }, true);
    } catch (err) {
      this.showToast("Unable to retrieve Google profile details.", "info");
    }
  }

  completeGoogleSandboxLogin() {
    const nameInput = document.getElementById("google-sandbox-name");
    const emailInput = document.getElementById("google-sandbox-email");
    const name = (nameInput ? nameInput.value.trim() : "") || "Alex Google";
    const email = (emailInput ? emailInput.value.trim() : "") || "alex.fit@gmail.com";
    const role = this.getSelectedAuthRole();

    if (this.elGoogleAuthSetupPanel) {
      this.elGoogleAuthSetupPanel.classList.add("hidden");
    }

    this.loginUser({
      id: "google-preview-" + Date.now(),
      name,
      email,
      role,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
      authProvider: "google",
      isDemo: true
    }, true);
  }

  // ===================================================================
  async loginUser(user, alreadySynced = false) {
    const { isDemo, ...cleanUser } = user;
    this.currentUser = cleanUser;
    this.saveData("coachpulse_current_user", cleanUser);
    this.updateUserUI();
    this.closeModal(this.elModalAuth);
    this.showToast(`Signed in as ${cleanUser.name} (${cleanUser.role === 'trainer' ? 'Coach' : 'Client'})`, "success");

    if (this.isBackendOnline && !alreadySynced) {
      try {
        const res = await this.apiFetch("/auth/login", {
          method: "POST",
          body: JSON.stringify({
            email: cleanUser.email,
            name: cleanUser.name,
            role: cleanUser.role,
            isDemo: Boolean(isDemo)
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.token) {
            this.authToken = data.token;
            this.saveData("coachpulse_auth_token", data.token);
          }
          if (data.user) {
            this.currentUser = data.user;
            this.saveData("coachpulse_current_user", data.user);
            this.updateUserUI();
          }
        }
      } catch (err) {
        console.log("Backend notice:", err);
      }
    }
  }

  updateUserUI() {
    if (this.currentUser) {
      this.elBtnOpenAuth.classList.add("hidden");
      this.elUserMenuContainer.classList.remove("hidden");
      this.elUserDisplayName.textContent = this.currentUser.name.split(" ")[0];
      this.elUserRoleBadge.textContent = this.currentUser.role === "trainer" ? "Coach" : "Client";
      this.elUserRoleBadge.className = this.currentUser.role === "trainer"
        ? "text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#11131C] text-white"
        : "text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#EEF0FF] text-[#5B5FEF]";
      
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
    this.updateGreeting();
    if (window.lucide) lucide.createIcons();
  }

  setupStripeInputs() {
    this.elStripeCardNumber.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, "").substring(0, 16);
      val = val.replace(/(.{4})/g, "$1 ").trim();
      e.target.value = val;

      if (val.startsWith("4")) {
        this.elCardBrandIcon.textContent = "VISA";
        this.elCardBrandIcon.className = "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-xs font-bold text-[#5B5FEF]";
      } else if (val.startsWith("5")) {
        this.elCardBrandIcon.textContent = "MASTERCARD";
        this.elCardBrandIcon.className = "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-xs font-bold text-amber-600";
      } else if (val.startsWith("3")) {
        this.elCardBrandIcon.textContent = "AMEX";
        this.elCardBrandIcon.className = "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-xs font-bold text-sky-600";
      } else {
        this.elCardBrandIcon.textContent = "CARD";
        this.elCardBrandIcon.className = "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-xs font-bold text-slate-500";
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
      this.elCardBrandIcon.className = "absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-xs font-bold text-[#5B5FEF]";
      this.showToast("Stripe Test Card 4242 inserted", "info");
    });

    this.bindEvent("btn-apply-promo", "click", () => {
      const code = this.elPromoInput.value.trim().toUpperCase();
      if (code === "FIT2026" || code === "COACH15") {
        this.appliedDiscount = 15;
        this.elPromoStatusMsg.textContent = "✓ Promo Applied: $15.00 discount!";
        this.elPromoStatusMsg.className = "text-[11px] text-[#5B5FEF] font-semibold mt-1";
        this.updateStripeCheckoutSummary();
        this.showToast("Promo code activated: -$15.00", "success");
      } else if (code) {
        this.elPromoStatusMsg.textContent = "Invalid code. Try FIT2026";
        this.elPromoStatusMsg.className = "text-[11px] text-rose-600 font-semibold mt-1";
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
      <div class="flex justify-between items-center text-[#11131C]">
        <span>Session with <strong>${this.escapeHtml(this.pendingCheckout.trainerName)}</strong></span>
        <span class="font-bold text-[#11131C] tabular-nums">$${baseAmount.toFixed(2)}</span>
      </div>
      <div class="flex justify-between items-center text-slate-500 text-[11px]">
        <span>Format: ${this.escapeHtml(this.pendingCheckout.sessionType)}</span>
        <span>Scheduled: ${this.escapeHtml(this.pendingCheckout.date)}</span>
      </div>
      <div class="flex justify-between items-center text-slate-500 text-[11px]">
        <span>CoachPulse Platform Fee</span>
        <span class="text-[#5B5FEF] font-semibold">$0.00 (Waived)</span>
      </div>
      ${discount > 0 ? `
        <div class="flex justify-between items-center text-[#5B5FEF] font-bold text-xs pt-1">
          <span>Promo Discount</span>
          <span class="tabular-nums">-$${discount.toFixed(2)}</span>
        </div>
      ` : ''}
      <div class="border-t border-slate-200 pt-2.5 flex justify-between items-center text-sm font-bold text-[#11131C]">
        <span>Total Due Now</span>
        <span class="text-[#5B5FEF] text-base tabular-nums">$${total.toFixed(2)} USD</span>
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

    let txId = "pi_3M" + Math.random().toString(36).substring(2, 10).toUpperCase();
    const chargeId = "ch_" + Math.random().toString(36).substring(2, 10).toUpperCase();
    const last4 = this.elStripeCardNumber.value.replace(/\s+/g, "").slice(-4) || "4242";

    if (this.isBackendOnline) {
      try {
        const res = await this.apiFetch("/checkout/create-payment-intent", {
          method: "POST",
          body: JSON.stringify({
            amount: Math.round(this.pendingCheckout.finalAmount * 100),
            trainerId: this.pendingCheckout.trainerId,
            sessionType: this.pendingCheckout.sessionType,
            clientEmail: this.pendingCheckout.clientEmail
          })
        });
        if (res.ok) {
          const intentData = await res.json();
          if (intentData.paymentIntentId) txId = intentData.paymentIntentId;
        }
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
        this.apiFetch("/receipts", { method: "POST", body: JSON.stringify(receipt) })
          .catch(err => console.log("Backend receipt sync notice:", err));
        this.apiFetch("/bookings", { method: "POST", body: JSON.stringify(bookingData) })
          .catch(err => console.log("Backend booking sync notice:", err));
      }

      this.closeModal(this.elModalStripe);
      this.openModal(this.elModalBooking);
      this.renderBookingSuccess(bookingData, receipt);
      this.showToast("Stripe Payment Succeeded!", "success");
    }, 1400);
  }

  // Booking Flow with Dynamic Coach Availability & Package Selection
  parseTimeToMinutes(timeStr) {
    const match = String(timeStr).trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (!match) return 8 * 60;
    let hours = parseInt(match[1], 10);
    const mins = parseInt(match[2], 10);
    const period = match[3].toUpperCase();
    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;
    return hours * 60 + mins;
  }

  formatMinutesToTime(totalMins) {
    const h24 = Math.floor(totalMins / 60) % 24;
    const m = totalMins % 60;
    const period = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${period}`;
  }

  generateSlotsForDay(trainer, weekdayName, dateLabel) {
    const avail = this.coachAvailability || DEFAULT_COACH_AVAILABILITY;
    const dayCfg = (avail.days || []).find(d => d.day === weekdayName) || { active: true, start: "08:00 AM", end: "06:00 PM" };
    if (!dayCfg.active) return [];

    const step = (parseInt(avail.slotDuration, 10) || 60) + (parseInt(avail.bufferTime, 10) || 15);
    const startMins = this.parseTimeToMinutes(dayCfg.start || "08:00 AM");
    const endMins = this.parseTimeToMinutes(dayCfg.end || "06:00 PM");

    const bookedSlots = new Set(
      this.bookings
        .filter(b => b.trainerId === trainer.id && b.date === dateLabel)
        .map(b => b.slot)
    );

    const slots = [];
    for (let t = startMins; t + (parseInt(avail.slotDuration, 10) || 60) <= endMins && slots.length < 9; t += step) {
      const label = this.formatMinutesToTime(t);
      slots.push({ label, isBooked: bookedSlots.has(label) });
    }
    return slots;
  }

  openBookingModal(trainer, preselectedPackage = null) {
    this.selectedBookingTrainer = trainer;

    const avail = this.coachAvailability || DEFAULT_COACH_AVAILABILITY;
    const blockedSet = new Set(avail.blockedDates || []);
    const activeWeekdays = new Set((avail.days || []).filter(d => d.active).map(d => d.day));
    const dates = [];
    const now = new Date();
    let offset = 1;
    while (dates.length < 5 && offset <= 28) {
      const d = new Date(now);
      d.setDate(d.getDate() + offset);
      const iso = d.toISOString().split("T")[0];
      const weekdayName = d.toLocaleDateString("en-US", { weekday: "long" });
      if (!blockedSet.has(iso) && (activeWeekdays.size === 0 || activeWeekdays.has(weekdayName))) {
        dates.push({
          label: d.toLocaleDateString("en-US", { weekday: 'short', month: 'short', day: 'numeric' }),
          weekdayName,
          val: iso
        });
      }
      offset++;
    }

    const sessionOptions = [
      { name: "Free 15-min Discovery Call", subtitle: "15 mins • $0 (Introductory)", price: 0 },
      ...(trainer.packages && trainer.packages.length > 0
        ? trainer.packages.map(pkg => ({
            name: pkg.name,
            subtitle: `${pkg.desc} • $${pkg.price} via Stripe`,
            price: pkg.price
          }))
        : [{ name: "60-min 1-on-1 Workout", subtitle: `60 mins • $${trainer.rate} via Stripe`, price: trainer.rate }])
    ];

    const initialOption = sessionOptions.find(opt => opt.name === preselectedPackage) || sessionOptions[0];
    const initialSlots = dates.length > 0 ? this.generateSlotsForDay(trainer, dates[0].weekdayName, dates[0].label) : [];
    const defaultClientName = this.escapeHtml(this.currentUser ? this.currentUser.name : "");
    const defaultClientEmail = this.escapeHtml(this.currentUser ? this.currentUser.email : "");

    const renderSlotsHtml = (slotsList) => {
      if (!slotsList || slotsList.length === 0) {
        return `<p class="col-span-3 text-xs text-slate-500 text-center py-3">No open slots on this date.</p>`;
      }
      const firstOpenIdx = slotsList.findIndex(s => !s.isBooked);
      return slotsList.map((slotObj, idx) => {
        const isChecked = idx === (firstOpenIdx >= 0 ? firstOpenIdx : 0) && !slotObj.isBooked;
        if (slotObj.isBooked) {
          return `
            <label class="border border-slate-200 bg-slate-100 text-slate-400 text-center py-2 px-2 rounded-full text-xs font-medium line-through cursor-not-allowed tabular-nums" title="Already booked">
              ${slotObj.label}
            </label>
          `;
        }
        return `
          <label class="border ${isChecked ? 'border-[#5B5FEF] bg-[#5B5FEF] text-white shadow-sm' : 'border-slate-200 bg-[#F6F7FB] text-slate-700'} hover:border-[#5B5FEF]/50 text-center py-2 px-2 rounded-full cursor-pointer text-xs font-semibold transition-all slot-chip tabular-nums">
            <input type="radio" name="bookingSlot" value="${slotObj.label}" ${isChecked ? 'checked' : ''} class="hidden">
            ${slotObj.label}
          </label>
        `;
      }).join('');
    };

    this.elBookingBody.innerHTML = `
      <div class="text-center mb-6">
        <img src="${this.escapeHtml(trainer.image)}" alt="${this.escapeHtml(trainer.name)}" class="w-16 h-16 rounded-2xl object-cover mx-auto mb-3 ring-2 ring-[#5B5FEF]/30 shadow-sm">
        <h3 class="text-xl font-bold text-[#11131C] tracking-tight">Schedule with ${this.escapeHtml(trainer.name)}</h3>
        <p class="text-xs text-slate-500 mt-0.5">${this.escapeHtml(trainer.title)} • <span class="font-semibold text-[#5B5FEF] tabular-nums">$${trainer.rate}/hr</span></p>
      </div>

      <form id="form-booking-flow" class="space-y-5">
        <div>
          <label class="block text-[11px] font-bold text-[#5B5FEF] uppercase tracking-[0.08em] mb-2">1. Choose Session or Package</label>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${sessionOptions.map(opt => {
              const isSelected = opt.name === initialOption.name;
              return `
                <label class="session-type-option border ${isSelected ? 'border-[#5B5FEF] bg-[#EEF0FF]' : 'border-slate-200 bg-[#F6F7FB]'} p-3 rounded-2xl cursor-pointer flex items-center justify-between gap-2 transition-all">
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-[#11131C] truncate">${this.escapeHtml(opt.name)}</div>
                    <div class="text-[11px] ${opt.price === 0 ? 'text-[#5B5FEF] font-semibold' : 'text-slate-500 font-medium'} line-clamp-1">${this.escapeHtml(opt.subtitle)}</div>
                  </div>
                  <input type="radio" name="sessionType" value="${this.escapeHtml(opt.name)}" data-price="${opt.price}" ${isSelected ? 'checked' : ''} class="text-[#5B5FEF] focus:ring-0 flex-shrink-0">
                </label>
              `;
            }).join('')}
          </div>
        </div>

        <div>
          <label class="block text-[11px] font-bold text-[#5B5FEF] uppercase tracking-[0.08em] mb-2">2. Pick an Available Date</label>
          <div class="grid grid-cols-3 sm:grid-cols-5 gap-2">
            ${dates.map((d, idx) => `
              <label class="border ${idx === 0 ? 'border-[#5B5FEF] bg-[#EEF0FF]' : 'border-slate-200 bg-[#F6F7FB]'} hover:border-[#5B5FEF]/50 text-center p-2.5 rounded-2xl cursor-pointer transition-all date-chip">
                <input type="radio" name="bookingDate" value="${d.label}" data-weekday="${d.weekdayName}" ${idx === 0 ? 'checked' : ''} class="hidden">
                <span class="block text-xs font-bold text-[#11131C]">${d.label.split(',')[0]}</span>
                <span class="block text-[11px] text-slate-500 tabular-nums">${d.label.split(',')[1] || ''}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div>
          <label class="block text-[11px] font-bold text-[#5B5FEF] uppercase tracking-[0.08em] mb-2">3. Available Time Slots <span class="font-normal normal-case text-slate-400">(${avail.slotDuration || 60}m + ${avail.bufferTime || 15}m buffer)</span></label>
          <div id="booking-slots-grid" class="grid grid-cols-3 gap-2">
            ${renderSlotsHtml(initialSlots)}
          </div>
        </div>

        <div class="space-y-3 pt-3 border-t border-slate-100">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Your Full Name *</label>
              <input type="text" name="clientName" required value="${defaultClientName}" placeholder="Alex Rivera" class="w-full bg-[#F4F5F9] border border-slate-200 text-sm text-[#11131C] rounded-2xl px-3.5 py-2 focus:ring-2 focus:ring-[#5B5FEF] focus:bg-white focus:outline-none">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Email Address *</label>
              <input type="email" name="clientEmail" required value="${defaultClientEmail}" placeholder="alex@example.com" class="w-full bg-[#F4F5F9] border border-slate-200 text-sm text-[#11131C] rounded-2xl px-3.5 py-2 focus:ring-2 focus:ring-[#5B5FEF] focus:bg-white focus:outline-none">
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Your Primary Goal or Any Injuries (optional)</label>
            <input type="text" name="clientGoal" placeholder="e.g. Fat loss, fix shoulder impingement, strength program" class="w-full bg-[#F4F5F9] border border-slate-200 text-sm text-[#11131C] rounded-2xl px-3.5 py-2 focus:ring-2 focus:ring-[#5B5FEF] focus:bg-white focus:outline-none">
          </div>
        </div>

        <div class="flex items-center gap-3 pt-2">
          <button type="button" class="btn-cancel-modal flex-1 py-3 bg-[#F1F3F8] hover:bg-slate-200 text-slate-700 font-semibold text-sm rounded-full transition-all">
            Cancel
          </button>
          <button type="submit" id="btn-booking-next" class="flex-1 py-3 bg-[#5B5FEF] hover:bg-[#4A4EE0] text-white font-semibold text-sm rounded-full shadow-md shadow-[#5B5FEF]/20 transition-all flex items-center justify-center gap-2">
            ${initialOption.price > 0
              ? `<span>Proceed to Checkout ($${initialOption.price})</span> <i data-lucide="arrow-right" class="w-4 h-4"></i>`
              : `<span>Book Free Discovery Call</span>`}
          </button>
        </div>
      </form>
    `;

    const form = document.getElementById("form-booking-flow");
    const nextBtn = document.getElementById("btn-booking-next");
    const slotsGrid = document.getElementById("booking-slots-grid");
    const typeRadios = form.querySelectorAll("input[name='sessionType']");

    const bindSlotListeners = () => {
      if (!slotsGrid) return;
      slotsGrid.querySelectorAll("input[name='bookingSlot']").forEach(r => {
        r.addEventListener("change", () => {
          slotsGrid.querySelectorAll(".slot-chip").forEach(c => {
            c.classList.remove("border-[#5B5FEF]", "bg-[#5B5FEF]", "text-white", "shadow-sm");
            c.classList.add("border-slate-200", "bg-[#F6F7FB]", "text-slate-700");
          });
          const chip = r.closest(".slot-chip");
          if (chip) {
            chip.classList.remove("border-slate-200", "bg-[#F6F7FB]", "text-slate-700");
            chip.classList.add("border-[#5B5FEF]", "bg-[#5B5FEF]", "text-white", "shadow-sm");
          }
        });
      });
    };

    bindSlotListeners();

    typeRadios.forEach(r => {
      r.addEventListener("change", () => {
        form.querySelectorAll(".session-type-option").forEach(opt => {
          opt.classList.remove("border-[#5B5FEF]", "bg-[#EEF0FF]");
          opt.classList.add("border-slate-200", "bg-[#F6F7FB]");
        });
        const parentOpt = r.closest(".session-type-option");
        if (parentOpt) {
          parentOpt.classList.remove("border-slate-200", "bg-[#F6F7FB]");
          parentOpt.classList.add("border-[#5B5FEF]", "bg-[#EEF0FF]");
        }

        const price = parseFloat(r.dataset.price);
        if (price > 0) {
          nextBtn.innerHTML = `<span>Proceed to Checkout ($${price})</span> <i data-lucide="arrow-right" class="w-4 h-4"></i>`;
        } else {
          nextBtn.innerHTML = `<span>Book Free Discovery Call</span>`;
        }
        nextBtn.className = "flex-1 py-3 bg-[#5B5FEF] hover:bg-[#4A4EE0] text-white font-semibold text-sm rounded-full shadow-md shadow-[#5B5FEF]/20 transition-all flex items-center justify-center gap-2";
        if (window.lucide) lucide.createIcons();
      });
    });

    form.querySelectorAll("input[name='bookingDate']").forEach(r => {
      r.addEventListener("change", () => {
        form.querySelectorAll(".date-chip").forEach(c => {
          c.classList.remove("border-[#5B5FEF]", "bg-[#EEF0FF]");
          c.classList.add("border-slate-200", "bg-[#F6F7FB]");
        });
        const chip = r.closest(".date-chip");
        if (chip) {
          chip.classList.remove("border-slate-200", "bg-[#F6F7FB]");
          chip.classList.add("border-[#5B5FEF]", "bg-[#EEF0FF]");
        }
        if (slotsGrid) {
          const daySlots = this.generateSlotsForDay(trainer, r.dataset.weekday, r.value);
          slotsGrid.innerHTML = renderSlotsHtml(daySlots);
          bindSlotListeners();
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const selectedTypeRadio = form.querySelector("input[name='sessionType']:checked");
      const price = parseFloat(selectedTypeRadio.dataset.price);
      const chosenSlot = formData.get("bookingSlot");
      if (!chosenSlot) {
        this.showToast("Please pick an available time slot.", "info");
        return;
      }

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
          this.apiFetch("/bookings", {
            method: "POST",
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
        <div class="w-16 h-16 rounded-full bg-[#EEF0FF] text-[#5B5FEF] border border-[#C7CCFE] flex items-center justify-center mx-auto mb-4 animate-bounce">
          <i data-lucide="check" class="w-8 h-8 stroke-[3]"></i>
        </div>
        <h3 class="text-2xl font-bold text-[#11131C] mb-1 tracking-tight">Session Confirmed!</h3>
        <p class="text-sm text-slate-600">Your session with <span class="text-[#5B5FEF] font-semibold">${this.escapeHtml(booking.trainerName)}</span> is locked in.</p>

        <div class="mt-6 p-4 rounded-2xl bg-[#F6F7FB] border border-slate-200/80 text-left space-y-2.5 max-w-sm mx-auto text-xs">
          <div class="flex justify-between gap-2">
            <span class="text-slate-500">Session:</span>
            <span class="font-semibold text-[#11131C] text-right">${this.escapeHtml(booking.sessionType)}</span>
          </div>
          <div class="flex justify-between gap-2">
            <span class="text-slate-500">Scheduled Date:</span>
            <span class="font-semibold text-[#11131C] text-right tabular-nums">${this.escapeHtml(booking.date)} at ${this.escapeHtml(booking.slot)}</span>
          </div>
          <div class="flex justify-between gap-2">
            <span class="text-slate-500">Payment:</span>
            <span class="font-bold text-[#5B5FEF] text-right">${this.escapeHtml(booking.paymentStatus)}</span>
          </div>
          ${receipt ? `
            <div class="flex justify-between gap-2">
              <span class="text-slate-500">Stripe Ref:</span>
              <span class="font-mono text-slate-700">${this.escapeHtml(receipt.transactionId)}</span>
            </div>
          ` : ''}
          <div class="flex justify-between gap-2">
            <span class="text-slate-500">Client:</span>
            <span class="text-slate-700 text-right">${this.escapeHtml(booking.clientName)} (${this.escapeHtml(booking.clientEmail)})</span>
          </div>
        </div>

        <div class="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button id="btn-view-bookings-after" type="button" class="w-full sm:w-auto px-5 py-2.5 bg-white border border-[#5B5FEF]/40 hover:bg-[#EEF0FF] text-[#5B5FEF] rounded-full text-xs font-semibold transition-colors">
            View All Bookings
          </button>
          <button id="btn-download-ics" type="button" class="w-full sm:w-auto px-5 py-2.5 bg-[#5B5FEF] hover:bg-[#4A4EE0] text-white rounded-full text-xs font-semibold transition-all flex items-center justify-center gap-1.5 shadow-sm">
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
        <div class="text-center py-16 text-slate-500">
          <i data-lucide="receipt" class="w-12 h-12 mx-auto mb-3 text-slate-300"></i>
          <p class="text-sm font-semibold text-[#11131C]">No payment receipts yet</p>
          <p class="text-xs text-slate-500 mt-1">Paid workouts via Stripe will generate transaction invoices here.</p>
        </div>
      `;
    } else {
      this.elReceiptsList.innerHTML = this.receipts.map((r) => `
        <div class="p-4 bg-white border border-slate-200/80 rounded-2xl relative space-y-2 shadow-sm">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-[#11131C]">${this.escapeHtml(r.trainerName)}</span>
            <span class="text-xs font-bold text-[#5B5FEF] tabular-nums">$${(Number(r.amount) || 0).toFixed(2)} USD</span>
          </div>
          <p class="text-[11px] text-slate-500">${this.escapeHtml(r.sessionType)}</p>
          <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
            <span>${this.escapeHtml(r.cardBrand)} •••• ${this.escapeHtml(r.last4)}</span>
            <span>${this.escapeHtml(r.transactionId)}</span>
          </div>
          <div class="flex items-center justify-between text-[11px] pt-1">
            <span class="text-slate-500">${this.escapeHtml(r.date)}</span>
            <span class="text-emerald-600 font-semibold flex items-center gap-1">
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

    const coachBookings = this.bookings.filter(b => (b.trainerName || "").toLowerCase().includes(this.currentUser.name.toLowerCase().split(" ")[0]));
    const totalEarnings = this.receipts.reduce((acc, r) => acc + (Number(r.amount) || 0), 0) + 1280;

    document.getElementById("coach-stat-earnings").textContent = `$${totalEarnings.toFixed(2)}`;
    document.getElementById("coach-stat-bookings").textContent = coachBookings.length || 3;
    const matchedTrainer = this.trainers.find(t => (t.name || "").toLowerCase() === this.currentUser.name.toLowerCase());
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
        <tr class="hover:bg-[#F7F8FC] transition-colors">
          <td class="p-3.5 font-semibold text-[#11131C]">${this.escapeHtml(b.clientName)}</td>
          <td class="p-3.5 text-slate-600">${this.escapeHtml(b.sessionType)}</td>
          <td class="p-3.5 text-slate-600 tabular-nums">${this.escapeHtml(b.date)} • ${this.escapeHtml(b.slot)}</td>
          <td class="p-3.5 text-slate-500 max-w-[180px] truncate">${this.escapeHtml(b.clientGoal)}</td>
          <td class="p-3.5">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${(b.paymentStatus || '').includes('Paid') ? 'bg-[#EEF0FF] text-[#5B5FEF]' : 'bg-emerald-50 text-emerald-700'}">
              ${this.escapeHtml(b.paymentStatus || 'Confirmed')}
            </span>
          </td>
          <td class="p-3.5 text-right">
            <button class="px-3 py-1 bg-[#5B5FEF] hover:bg-[#4A4EE0] text-white text-[10px] font-semibold rounded-full btn-start-coach-session transition-colors" data-booking-id="${b.id}">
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
    const calInput = document.getElementById("coach-macro-calories");
    const proInput = document.getElementById("coach-macro-protein");
    const carbInput = document.getElementById("coach-macro-carbs");
    const fatInput = document.getElementById("coach-macro-fats");
    if (calInput) calInput.value = this.nutrition.caloriesTarget;
    if (proInput) proInput.value = this.nutrition.proteinTarget;
    if (carbInput) carbInput.value = this.nutrition.carbsTarget;
    if (fatInput) fatInput.value = this.nutrition.fatsTarget;

    this.openModal(this.elModalDashboard);
    if (window.lucide) lucide.createIcons();
  }

  openInfoSheet(topic) {
    const contentMap = {
      verification: {
        eyebrow: "CoachPulse Standards",
        title: "Trainer Verification",
        body: "<p>Every coach listed on CoachPulse undergoes credential verification for nationally accredited fitness certifications (NSCA-CSCS, NASM-CPT, ACE, ISSA, USAW, or E-RYT).</p><p>Identity, coaching history, and active CPR/AED certifications are reviewed before a coach profile goes live in the marketplace.</p>"
      },
      safety: {
        eyebrow: "Health & Safety",
        title: "Safety Standards",
        body: "<p>All training blocks include movement screening and discovery consultations so coaches adapt exercises around existing injuries or mobility restrictions.</p><p>In-person sessions take place at vetted partner gyms or approved public training spaces, and Live Virtual Rooms run over encrypted streams.</p>"
      },
      privacy: {
        eyebrow: "Data Protection",
        title: "Privacy Policy",
        body: "<p>Your workout logs, body metrics, messages, and bookings are stored locally in your browser in Client Mode, or transmitted over HTTPS when connected to your backend server.</p><p>Payment card data is tokenized directly through Stripe and is never stored on CoachPulse servers.</p>"
      },
      terms: {
        eyebrow: "Platform Guidelines",
        title: "Terms of Service",
        body: "<p>Discovery calls are complimentary. Paid 1-on-1 sessions and multi-session packages are held in escrow and may be rescheduled or cancelled up to 12 hours prior at no charge.</p><p>Fitness coaching is educational and does not replace licensed medical advice.</p>"
      }
    };
    const info = contentMap[topic] || contentMap.verification;
    const eyebrowEl = document.getElementById("info-sheet-eyebrow");
    const titleEl = document.getElementById("info-sheet-title");
    const bodyEl = document.getElementById("info-sheet-body");
    if (eyebrowEl) eyebrowEl.textContent = info.eyebrow;
    if (titleEl) titleEl.textContent = info.title;
    if (bodyEl) bodyEl.innerHTML = info.body;
    this.openModal(this.elModalInfoSheet);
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
        <div class="text-center py-16 text-slate-500">
          <i data-lucide="calendar-x" class="w-12 h-12 mx-auto mb-3 text-slate-300"></i>
          <p class="text-sm font-semibold text-[#11131C]">No active appointments yet</p>
          <p class="text-xs text-slate-500 mt-1">Select a trainer from the catalog to book a session.</p>
        </div>
      `;
    } else {
      this.elBookingsList.innerHTML = this.bookings.map((b) => `
        <div class="p-4 bg-white border border-slate-200/80 rounded-3xl relative group space-y-3 shadow-sm">
          <div class="flex items-start gap-3">
            <img src="${this.escapeHtml(b.trainerImage)}" alt="${this.escapeHtml(b.trainerName)}" class="w-12 h-12 rounded-2xl object-cover border border-slate-200">
            <div class="flex-grow">
              <div class="flex items-center justify-between gap-2">
                <h4 class="text-sm font-bold text-[#11131C]">${this.escapeHtml(b.trainerName)}</h4>
                <span class="text-[10px] font-semibold ${b.paymentStatus && b.paymentStatus.includes('Paid') ? 'text-[#5B5FEF] bg-[#EEF0FF] px-2.5 py-0.5 rounded-full' : 'text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full'}">
                  ${this.escapeHtml(b.paymentStatus || 'Confirmed')}
                </span>
              </div>
              <p class="text-xs text-slate-600 font-medium mt-0.5">${this.escapeHtml(b.sessionType)}</p>
              <div class="mt-2 text-xs text-slate-500 flex items-center gap-1.5 tabular-nums">
                <i data-lucide="clock" class="w-3.5 h-3.5 text-[#5B5FEF]"></i>
                <span>${this.escapeHtml(b.date)} • ${this.escapeHtml(b.slot)}</span>
              </div>
            </div>
            <button class="p-1 text-slate-400 hover:text-rose-500 transition-colors" data-action="cancel-booking" data-id="${b.id}" title="Cancel booking">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>

          <!-- Session Action Buttons -->
          <div class="pt-2.5 border-t border-slate-100 flex items-center gap-2">
            <button class="flex-1 py-2 bg-[#5B5FEF] hover:bg-[#4A4EE0] text-white text-xs font-semibold rounded-full transition-all flex items-center justify-center gap-1.5 btn-join-virtual-room shadow-sm" data-booking-id="${b.id}">
              <i data-lucide="video" class="w-3.5 h-3.5"></i> Launch Live Room
            </button>
            <button class="py-2 px-4 bg-white border border-[#5B5FEF]/40 hover:bg-[#EEF0FF] text-[#5B5FEF] text-xs font-semibold rounded-full transition-colors btn-open-review" data-trainer-name="${this.escapeHtml(b.trainerName)}">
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
          if (this.isBackendOnline) {
            this.apiFetch(`/bookings/${encodeURIComponent(id)}`, { method: "DELETE" })
              .catch(err => console.log("Backend booking delete notice:", err));
          }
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
        <div class="h-44 sm:h-52 w-full bg-gradient-to-br from-[#5B5FEF] via-[#4A4EE0] to-[#11131C] relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.18),transparent_55%)]"></div>
        </div>

        <div class="px-6 pb-8 pt-0 relative -mt-16 sm:-mt-20">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div class="flex items-end gap-4">
              <img src="${this.escapeHtml(trainer.image)}" alt="${this.escapeHtml(trainer.name)}" class="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover border-4 border-white shadow-xl bg-white">
              <div class="pb-1">
                <div class="flex items-center gap-2 flex-wrap">
                  <h2 class="text-2xl font-bold text-[#11131C] tracking-tight">${this.escapeHtml(trainer.name)}</h2>
                  <span class="bg-[#EEF0FF] text-[#5B5FEF] border border-[#D8DCFE] text-[11px] px-2.5 py-0.5 rounded-full font-semibold flex items-center gap-1">
                    <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i> Vetted Coach
                  </span>
                </div>
                <p class="text-sm text-slate-600 font-medium">${this.escapeHtml(trainer.title)}</p>
                <div class="flex items-center gap-3 mt-1.5 text-xs text-slate-500">
                  <span class="flex items-center gap-1 text-[#11131C] font-bold tabular-nums">
                    <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i> ${trainer.rating} (${trainer.reviewCount} reviews)
                  </span>
                  <span>•</span>
                  <span><i data-lucide="map-pin" class="w-3.5 h-3.5 inline mr-1 text-[#5B5FEF]"></i>${this.escapeHtml(trainer.location)}</span>
                </div>
              </div>
            </div>

            <div class="flex items-center gap-2.5 sm:self-end">
              <button id="modal-profile-chat" class="p-3 bg-[#F1F3F8] hover:bg-slate-200 text-[#11131C] rounded-full transition-colors">
                <i data-lucide="message-square" class="w-5 h-5"></i>
              </button>
              <button id="modal-profile-book" class="px-5 py-3 bg-[#5B5FEF] hover:bg-[#4A4EE0] text-white font-semibold text-sm rounded-full shadow-md shadow-[#5B5FEF]/25 transition-all flex items-center gap-2 tabular-nums">
                <i data-lucide="calendar" class="w-4 h-4 stroke-[2.25]"></i> Book Session ($${trainer.rate}/hr)
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div class="md:col-span-2 space-y-6">
              <div>
                <h4 class="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5B5FEF] mb-2">About &amp; Background</h4>
                <p class="text-sm text-slate-600 leading-relaxed">${this.escapeHtml(trainer.bio)}</p>
              </div>

              <div>
                <h4 class="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5B5FEF] mb-2">Training Philosophy</h4>
                <div class="p-4 rounded-2xl bg-[#F6F7FB] border border-slate-200/80 text-sm text-slate-700 italic border-l-4 border-l-[#5B5FEF]">
                  "${this.escapeHtml(trainer.philosophy)}"
                </div>
              </div>

              <div>
                <h4 class="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5B5FEF] mb-2.5">Accreditations &amp; Certifications</h4>
                <div class="flex flex-wrap gap-2">
                  ${trainer.certifications.map(c => `
                    <div class="flex items-center gap-1.5 px-3 py-1.5 bg-[#F6F7FB] border border-slate-200 rounded-full text-xs font-semibold text-[#11131C]">
                      <i data-lucide="shield-check" class="w-4 h-4 text-[#5B5FEF]"></i> ${this.escapeHtml(c)}
                    </div>
                  `).join('')}
                </div>
              </div>

              <div>
                <div class="flex items-center justify-between mb-3">
                  <h4 class="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5B5FEF]">Client Reviews (${trainer.reviews ? trainer.reviews.length : 0})</h4>
                  <button id="btn-write-review-profile" class="text-xs text-[#5B5FEF] hover:text-[#4A4EE0] font-semibold">
                    + Write Review
                  </button>
                </div>
                <div class="space-y-3">
                  ${trainer.reviews ? trainer.reviews.map(rev => `
                    <div class="p-4 bg-[#F6F7FB] border border-slate-200/80 rounded-2xl">
                      <div class="flex items-center justify-between mb-1.5">
                        <div class="flex items-center gap-2">
                          <span class="font-bold text-sm text-[#11131C]">${this.escapeHtml(rev.author)}</span>
                          <span class="text-[11px] text-[#5B5FEF] font-semibold bg-[#EEF0FF] px-2.5 py-0.5 rounded-full">Verified Client</span>
                        </div>
                        <span class="text-xs text-slate-400">${this.escapeHtml(rev.date)}</span>
                      </div>
                      <div class="flex items-center gap-1 mb-2">
                        ${Array(rev.rating).fill('<i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i>').join('')}
                      </div>
                      <p class="text-xs text-slate-600 leading-relaxed">${this.escapeHtml(rev.comment)}</p>
                    </div>
                  `).join('') : '<p class="text-xs text-slate-500">No client reviews yet.</p>'}
                </div>
              </div>
            </div>

            <div class="space-y-4">
              <div class="p-5 bg-[#F6F7FB] border border-slate-200/80 rounded-3xl">
                <h4 class="text-xs font-bold uppercase tracking-[0.06em] text-[#11131C] mb-4 flex items-center justify-between">
                  <span>Coaching Packages</span>
                  <span class="text-[#5B5FEF] font-bold tabular-nums">$${trainer.rate}/hr</span>
                </h4>

                <div class="space-y-3">
                  ${trainer.packages ? trainer.packages.map(pkg => `
                    <div class="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-[#5B5FEF]/50 transition-colors shadow-sm">
                      <div class="flex items-center justify-between font-bold text-sm text-[#11131C] mb-1">
                        <span>${this.escapeHtml(pkg.name)}</span>
                        <span class="text-[#5B5FEF] tabular-nums">$${pkg.price}</span>
                      </div>
                      <p class="text-xs text-slate-500 mb-2.5">${this.escapeHtml(pkg.desc)}</p>
                      <button type="button" class="btn-book-package w-full py-1.5 rounded-full bg-[#EEF0FF] hover:bg-[#5B5FEF] text-[#5B5FEF] hover:text-white text-[11px] font-semibold transition-colors" data-package-name="${this.escapeHtml(pkg.name)}">
                        Select Package ($${pkg.price})
                      </button>
                    </div>
                  `).join('') : ''}
                </div>

                <div class="mt-5 pt-4 border-t border-slate-200 text-center">
                  <p class="text-xs text-slate-500 mb-3">All new clients are eligible for a free 15-minute consultation</p>
                  <button id="modal-package-book-btn" class="w-full py-2.5 bg-[#5B5FEF] hover:bg-[#4A4EE0] text-white font-semibold text-xs rounded-full transition-all shadow-sm">
                    Book Discovery Session
                  </button>
                </div>
              </div>

              <div class="p-4 bg-[#F6F7FB] border border-slate-200/80 rounded-2xl space-y-2 text-xs text-slate-500">
                <div class="flex items-center gap-2 text-[#11131C] font-semibold">
                  <i data-lucide="lock" class="w-4 h-4 text-[#5B5FEF]"></i> CoachPulse Protection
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

    this.elProfileContent.querySelectorAll(".btn-book-package").forEach(btn => {
      btn.addEventListener("click", () => {
        const pkgName = btn.dataset.packageName;
        this.closeModal(this.elModalProfile);
        this.openBookingModal(trainer, pkgName);
      });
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
              ? 'bg-[#5B5FEF] text-white font-medium rounded-br-sm shadow-sm' 
              : 'bg-white text-[#11131C] border border-slate-200 rounded-bl-sm shadow-sm'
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

    if (this.isBackendOnline) {
      this.apiFetch(`/chats/${encodeURIComponent(trainer.id)}`, {
        method: "POST",
        body: JSON.stringify({ from: "client", text })
      }).catch(() => {});
    }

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

      if (this.isBackendOnline) {
        this.apiFetch(`/chats/${encodeURIComponent(trainer.id)}`, {
          method: "POST",
          body: JSON.stringify({ from: "coach", text: reply })
        }).catch(() => {});
      }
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
      this.apiFetch("/trainers", {
        method: "POST",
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
        "in-person": '<span class="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5B5FEF] bg-[#EEF0FF] border border-[#D8DCFE] px-2.5 py-0.5 rounded-full"><i data-lucide="map-pin" class="w-3 h-3"></i> In-Person</span>',
        "online": '<span class="inline-flex items-center gap-1 text-[11px] font-semibold text-[#11131C] bg-[#F1F3F8] border border-slate-200 px-2.5 py-0.5 rounded-full"><i data-lucide="video" class="w-3 h-3 text-[#5B5FEF]"></i> Live Online</span>',
        "hybrid": '<span class="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4A4EE0] bg-[#EEF0FF] border border-[#D8DCFE] px-2.5 py-0.5 rounded-full"><i data-lucide="repeat" class="w-3 h-3"></i> In-Person &amp; Online</span>'
      }[trainer.mode] || '';

      return `
        <article class="bg-white border border-slate-200/90 rounded-3xl overflow-hidden card-hover-effect flex flex-col justify-between relative group shadow-[0_4px_20px_rgba(17,19,28,0.04)]">
          <div class="p-5">
            <div class="flex items-start gap-4">
              <div class="relative flex-shrink-0">
                <img src="${this.escapeHtml(trainer.image)}" alt="${this.escapeHtml(trainer.name)}" class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-slate-200 group-hover:border-[#5B5FEF]/50 transition-colors">
                <span class="absolute -bottom-1 -right-1 bg-[#11131C] text-white p-1 rounded-full shadow-md ring-2 ring-white" title="Verified Credential">
                  <i data-lucide="badge-check" class="w-3.5 h-3.5 stroke-[2.5]"></i>
                </span>
              </div>

              <div class="flex-grow min-w-0">
                <div class="flex items-center justify-between gap-1">
                  <h3 class="font-bold text-lg text-[#11131C] tracking-tight truncate cursor-pointer hover:text-[#5B5FEF] transition-colors" data-action="view-profile" data-id="${trainer.id}">
                    ${this.escapeHtml(trainer.name)}
                  </h3>
                  <button class="p-1.5 rounded-full text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors" data-action="toggle-save" data-id="${trainer.id}" title="${isSaved ? 'Remove from saved' : 'Save coach'}">
                    <i data-lucide="heart" class="w-5 h-5 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}"></i>
                  </button>
                </div>

                <p class="text-xs text-slate-500 mt-0.5 line-clamp-1">${this.escapeHtml(trainer.title)}</p>

                <div class="flex items-center gap-3 mt-2 text-xs">
                  <span class="inline-flex items-center gap-1 font-bold text-[#11131C] tabular-nums">
                    <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i> ${trainer.rating}
                    <span class="font-normal text-slate-400">(${trainer.reviewCount})</span>
                  </span>
                  <span class="text-slate-300">•</span>
                  <span class="text-[#11131C] font-bold text-sm tabular-nums">$${trainer.rate}<span class="text-xs font-normal text-slate-400">/hr</span></span>
                </div>
              </div>
            </div>

            <div class="mt-4 flex flex-wrap items-center gap-2">
              ${modeBadge}
              <span class="text-[11px] text-slate-500 flex items-center gap-1 truncate max-w-[200px]">
                <i data-lucide="navigation" class="w-3 h-3 text-slate-400"></i> ${this.escapeHtml(trainer.location)}
              </span>
            </div>

            <div class="mt-3 flex flex-wrap gap-1.5">
              ${trainer.certifications.slice(0, 2).map(c => `
                <span class="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 bg-[#F6F7FB] text-slate-600 rounded-full border border-slate-200/80">
                  ${this.escapeHtml(c)}
                </span>
              `).join('')}
              ${trainer.certifications.length > 2 ? `<span class="text-[10px] text-slate-400 self-center">+${trainer.certifications.length - 2} more</span>` : ''}
            </div>

            <p class="mt-3 text-xs text-slate-600 leading-relaxed line-clamp-2">
              ${this.escapeHtml(trainer.bio)}
            </p>
          </div>

          <div class="p-4 bg-[#F9FAFD] border-t border-slate-100 flex items-center gap-2">
            <button class="flex-1 py-2.5 px-4 bg-[#5B5FEF] hover:bg-[#4A4EE0] text-white font-semibold text-xs rounded-full shadow-sm shadow-[#5B5FEF]/20 transition-all flex items-center justify-center gap-1.5" data-action="book" data-id="${trainer.id}">
              <i data-lucide="calendar" class="w-3.5 h-3.5 stroke-[2.25]"></i> Book Session
            </button>
            <button class="p-2.5 bg-white border border-slate-200 hover:border-[#5B5FEF]/40 text-slate-600 hover:text-[#5B5FEF] rounded-full transition-colors" data-action="chat" data-id="${trainer.id}" title="Send message">
              <i data-lucide="message-square" class="w-4 h-4"></i>
            </button>
            <button class="p-2.5 bg-white border border-slate-200 hover:border-[#5B5FEF]/40 text-slate-600 hover:text-[#5B5FEF] rounded-full transition-colors" data-action="view-profile" data-id="${trainer.id}" title="View profile">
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
        p.classList.remove("bg-[#F1F3F8]", "text-slate-600", "hover:text-[#11131C]", "hover:bg-[#E6E8F2]");
        p.classList.add("bg-[#5B5FEF]", "text-white", "shadow-sm", "hover:bg-[#4A4EE0]");
      } else {
        p.classList.remove("bg-[#5B5FEF]", "text-white", "shadow-sm", "hover:bg-[#4A4EE0]");
        p.classList.add("bg-[#F1F3F8]", "text-slate-600", "hover:text-[#11131C]", "hover:bg-[#E6E8F2]");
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
    if (modal === this.elModalClientHub) {
      this.stopWorkoutPlayerTimers();
    }
    modal.classList.add("hidden");
    const anyOpen = document.querySelectorAll(".modal-backdrop:not(.hidden)").length > 0;
    if (!anyOpen) document.body.classList.remove("overflow-hidden");
  }

  closeAllModalsAndDrawers() {
    this.stopVirtualRoomMedia();
    this.stopWorkoutPlayerTimers();
    document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.add("hidden"));
    if (this.elDrawerChat) this.elDrawerChat.classList.add("translate-x-full");
    if (this.elDrawerBookings) this.elDrawerBookings.classList.add("translate-x-full");
    if (this.elDrawerReceipts) this.elDrawerReceipts.classList.add("translate-x-full");
    if (this.elDrawerNotifications) this.elDrawerNotifications.classList.add("translate-x-full");
    if (this.elUserDropdownMenu) this.elUserDropdownMenu.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }

  showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast-slide p-3.5 rounded-2xl border text-xs font-semibold shadow-xl flex items-center justify-between gap-3 pointer-events-auto ${
      type === "success" 
        ? 'bg-white border-[#5B5FEF]/40 text-[#11131C]' 
        : 'bg-white border-slate-200 text-[#11131C]'
    }`;

    toast.innerHTML = `
      <div class="flex items-center gap-2">
        <i data-lucide="${type === 'success' ? 'check-circle' : 'info'}" class="w-4 h-4 text-[#5B5FEF]"></i>
        <span>${this.escapeHtml(message)}</span>
      </div>
      <button class="text-slate-400 hover:text-[#11131C] p-1 rounded-full" onclick="this.parentElement.remove()">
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
