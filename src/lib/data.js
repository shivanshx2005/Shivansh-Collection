// Shared data for the SHIVANSH COLLECTION experience

export const SPECS = [
  { label: "ENGINE", value: "4.0L", suffix: "", sub: "Twin Turbo V8", numeric: null },
  { label: "POWER", value: 650, suffix: " HP", sub: "Peak output", numeric: 650 },
  { label: "TORQUE", value: 850, suffix: " Nm", sub: "Peak torque", numeric: 850 },
  { label: "0–100 KM/H", value: 3.2, suffix: " s", sub: "Launch control", numeric: 3.2, decimals: 1 },
  { label: "TOP SPEED", value: 320, suffix: " KM/H", sub: "Vmax", numeric: 320 },
  { label: "DRIVETRAIN", value: "AWD", suffix: "", sub: "Rear-biased", numeric: null },
];

export const HOTSPOTS = [
  {
    id: "headlights",
    title: "LED Matrix Headlights",
    body: "Adaptive HD matrix beams carve the dark with pixel-level precision, shaping light around oncoming traffic.",
    // normalized position over the car canvas [x, y] in % of container
    pos: { x: 22, y: 52 },
    scrollRange: [0.05, 0.2],
  },
  {
    id: "carbon",
    title: "Carbon Fiber Body",
    body: "A full monocoque shell in autoclaved carbon fiber — 1,340 kg of obsessive engineering.",
    pos: { x: 50, y: 40 },
    scrollRange: [0.15, 0.35],
  },
  {
    id: "wheels",
    title: "Performance Wheels",
    body: "Forged 21-inch monoblock wheels wrapped in bespoke semi-slick compound rubber.",
    pos: { x: 68, y: 68 },
    scrollRange: [0.25, 0.5],
  },
  {
    id: "brakes",
    title: "Ceramic Brakes",
    body: "Carbon-ceramic discs shed heat and fade — 100 to 0 in under 30 meters.",
    pos: { x: 30, y: 70 },
    scrollRange: [0.25, 0.5],
  },
  {
    id: "aero",
    title: "Aerodynamic Side Panels",
    body: "Sculpted air channels feed the rear brakes and flatten turbulence along the flanks.",
    pos: { x: 55, y: 58 },
    scrollRange: [0.4, 0.6],
  },
  {
    id: "interior",
    title: "Premium Interior",
    body: "Hand-stitched Nappa leather, machined aluminium switchgear, absolute silence at speed.",
    pos: { x: 48, y: 46 },
    scrollRange: [0.45, 0.65],
  },
  {
    id: "engine",
    title: "Twin-Turbo Engine",
    body: "A hot-vee 4.0L V8 breathing through twin ball-bearing turbos. 650 hp of controlled violence.",
    pos: { x: 62, y: 44 },
    scrollRange: [0.6, 0.8],
  },
  {
    id: "exhaust",
    title: "Quad Exhaust",
    body: "Titanium quad outlets tuned to a baritone howl — valved, weightless, unmistakable.",
    pos: { x: 78, y: 56 },
    scrollRange: [0.7, 0.9],
  },
  {
    id: "wing",
    title: "Active Rear Wing",
    body: "Deploys automatically above 120 km/h, adding 180 kg of downforce exactly when needed.",
    pos: { x: 84, y: 38 },
    scrollRange: [0.8, 1.0],
  },
];

export const PERFORMANCE = [
  { label: "ACCELERATION", value: 96, note: "0–100 in 3.2s" },
  { label: "BRAKING", value: 92, note: "Ceramic carbon discs" },
  { label: "HANDLING", value: 94, note: "Active aero + AWD" },
  { label: "AERODYNAMICS", value: 89, note: "Cd 0.29" },
  { label: "POWER", value: 98, note: "650 HP / 850 Nm" },
];

export const COLLECTION = [
  {
    name: "SHIVANSH GT-R1",
    desc: "The flagship. A twin-turbo V8 grand tourer built for continents.",
    power: "650 HP",
    speed: "320 KM/H",
    accel: "3.2 s",
    hue: 220,
  },
  {
    name: "SHIVANSH AERO-S",
    desc: "Track-bred aerodynamics fused with daily drivability.",
    power: "580 HP",
    speed: "305 KM/H",
    accel: "3.5 s",
    hue: 160,
  },
  {
    name: "SHIVANSH NOIR",
    desc: "Murdered-out stealth trim. Same violence, zero announcement.",
    power: "620 HP",
    speed: "315 KM/H",
    accel: "3.3 s",
    hue: 280,
  },
  {
    name: "SHIVANSH EON-X",
    desc: "All-electric hyper GT. Instant torque, silent dominance.",
    power: "750 KW",
    speed: "330 KM/H",
    accel: "2.8 s",
    hue: 40,
  },
];
