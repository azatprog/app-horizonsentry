// All page copy and company details live here so they can be edited
// without touching layout code.
//
// Copy is based on the seed pitch deck. Deliberately left out: the amount
// being raised, use of funds, team names, revenue projections and margins.
// Dates are plans and are worded as plans.

export const site = {
  name: "HorizonSentry",
  alternateName: "Horizon Sentry",
  url: "https://horizonsentry.com",
  contactEmail: "contact@horizonsentry.com",
  title:
    "HorizonSentry | Counter-UAS (C-UAS) and Anti-Drone Defense Systems",
  description:
    "HorizonSentry is developing affordable counter-UAS (C-UAS) systems: Sentry ID drone detection and the HS30kW 30 kW laser drone defense system, an anti-drone system built on one shared sensor core.",
  // Google ignores the keywords meta tag; the phrases matter because they
  // appear in the title, headings and body copy below.
  keywords: [
    "counter-UAS system",
    "C-UAS",
    "anti-drone system",
    "drone defense system",
    "drone detection system",
    "counter-drone laser",
    "laser drone defense",
  ],
};

export const nav = [
  { label: "Products", href: "#products" },
  { label: "Sentry ID", href: "#sentry-id" },
  { label: "HS30kW", href: "#hs30kw" },
  { label: "Investors", href: "#investors" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  eyebrow: "Counter-UAS · Drone detection · Laser defense",
  title: "Affordable systems that find, identify and stop small drones.",
  body: "HorizonSentry is developing a counter-UAS (C-UAS) product line on one shared sensor core: Sentry ID, a drone detection and identification system, and the HS30kW, a 30 kW laser drone defense system.",
  coreLabel: "Shared sensor core",
  core: ["35 GHz radar", "Lidar camera", "Optical head", "Tracking software"],
};

export const products = {
  title: "One sensor core, three anti-drone products",
  body: "Detection comes first and the laser second. Each product reuses the same radar, cameras and tracking software, so nothing is thrown away between steps.",
  cards: [
    {
      name: "Sentry ID",
      kind: "Drone detection system",
      when: "Planned for sale in 2028",
      body: "Detects and identifies drones for military bases, Border Patrol, police and private security.",
      image: "sensors",
      alt: "Concept rendering of a radar panel and a multi-lens camera head on a mast",
      href: "#sentry-id",
    },
    {
      name: "HS30kW",
      kind: "Laser drone defense system",
      when: "First deliveries planned for 2029",
      body: "Detects drones and defeats them with a 30 kW laser, for Army air defense and Air Force bases.",
      image: "system-dusk",
      alt: "Concept rendering of a laser beam director and sensor mast at sunset with two drones overhead",
      href: "#hs30kw",
    },
  ],
  next: {
    when: "After 2030",
    name: "Sentry Compact and Sentry Pack",
    body: "Concepts for portable and personal drone defense, for outposts, convoys and soldiers on foot.",
  },
};

export const sentryId = {
  eyebrow: "Sentry ID · Drone detection system",
  title: "See and identify every drone",
  body: "Sentry ID is the detection half of the system, sold on its own. It finds small drones, tells them apart from birds, and sends alerts to the people who need them.",
  image: "command-station",
  alt: "Concept rendering of an operator watching drone tracks and camera video on two rugged displays",
  doesLabel: "What it does",
  does: [
    "A 35 GHz radar finds and tracks small drones",
    "A lidar camera tells drones from birds",
    "Alerts go to base, police or guard screens",
  ],
  buyersLabel: "Who it is for",
  buyers: [
    "Military bases",
    "Border Patrol",
    "Police and corrections",
    "Private security",
  ],
};

export const hs30kw = {
  eyebrow: "HS30kW · Laser drone defense system",
  title: "Detect and defeat on one sled",
  body: "The HS30kW adds a 30 kW laser to the Sentry ID sensor core. Everything sits on a single sled that moves between vehicles or stays on a fixed pad.",
  image: "system-trailer",
  alt: "Concept rendering of a vehicle-mounted counter-UAS system with radar, camera head and laser beam director",
  parts: [
    {
      name: "35 GHz radar",
      body: "Finds and tracks small drones around the site.",
    },
    {
      name: "Lidar and optical head",
      body: "Identifies the target and holds the beam on it.",
    },
    {
      name: "30 kW laser",
      body: "Defeats the drone with electrical power instead of an interceptor missile.",
    },
    {
      name: "Battery and generator",
      body: "Powers the system without an external supply.",
    },
  ],
  facts: [
    { value: "$2.5M", label: "target price per system" },
    { value: "Any truck", label: "the sled moves between vehicles" },
    { value: "Service", label: "turnkey base defense by subscription" },
  ],
};

export const reasons = [
  {
    title: "Affordable by design",
    body: "Small drones cost little, so the defense has to as well. A low system price is a design goal from the start.",
  },
  {
    title: "Detection first, laser second",
    body: "Sentry ID reaches customers first. The laser system then builds on the same sensors and software.",
  },
  {
    title: "Moves with the mission",
    body: "The sled transfers between vehicles or sits on a fixed pad, so one design covers bases and mobile units.",
  },
  {
    title: "Protection as a service",
    body: "A base can buy turnkey drone defense as a yearly subscription instead of owning and maintaining the equipment.",
  },
];

export const investors = {
  title: "Counter-drone lasers are moving from lab to production",
  body: "Drone incursions are rising, the first production contracts have been signed, and bases are asking for protection as a service. HorizonSentry is building the low-cost option.",
  stats: [
    {
      value: "420",
      label:
        "drone incursions over US military sites in one year, up 82% year on year",
    },
    {
      value: "$464.8M",
      label:
        "first US Army production contract for 30 kW counter-drone lasers, September 2026",
    },
    {
      value: "$29.7B",
      label:
        "forecast global counter-drone market in 2031, up from $9.17B in 2026",
    },
    {
      value: "$500M",
      label: "FEMA grants for state and local counter-drone equipment",
    },
  ],
  sources:
    "Sources: Breaking Defense, US Army, DefenseScoop, MarketsandMarkets, Inside Unmanned Systems.",
  milestonesLabel: "Planned milestones",
  milestones: [
    { when: "Oct 2027", what: "Sensor demonstration" },
    { when: "2028", what: "Sentry ID on sale" },
    { when: "Jun 2028", what: "30 kW laser range test" },
    { when: "2029", what: "First HS30kW deliveries" },
    { when: "2030+", what: "Sentry Compact and Sentry Pack" },
  ],
  revenueLabel: "How we plan to earn revenue",
  revenue: [
    "Sentry ID detection system sales",
    "HS30kW laser system sales",
    "Sustainment contracts for fielded systems",
    "Base defense as a yearly service",
  ],
  cta: "Request the investor deck",
  note: "We share our deck and financial model with qualified investors on request.",
  disclaimer:
    "This page is for information only and is not an offer to sell securities. Dates and prices are plans and targets, and may change.",
};

export const faq = [
  {
    q: "What is a counter-UAS (C-UAS) system?",
    a: "A counter-UAS system, also called a C-UAS or anti-drone system, detects, identifies and stops unmanned aircraft that should not be in an area. It usually combines sensors such as radar and cameras with a way to defeat the drone, such as jamming, interceptors or a laser.",
  },
  {
    q: "How does a drone detection system tell a drone from a bird?",
    a: "Radar alone sees both as small moving objects. Sentry ID points a lidar camera at each object the radar finds to tell drones from birds, so birds are ignored instead of raising an alert.",
  },
  {
    q: "Why use a laser in a drone defense system?",
    a: "A laser engagement uses electrical power, so each shot costs far less than an interceptor missile, and the system keeps working for as long as it has power. That matters when the drones being stopped are cheap and arrive in numbers.",
  },
  {
    q: "Who are HorizonSentry's anti-drone systems for?",
    a: "Sentry ID is intended for military bases, Border Patrol, police, corrections and private security. The HS30kW laser drone defense system is intended for Army air defense and Air Force bases.",
  },
  {
    q: "When will the systems be available?",
    a: "Both are in development. Sentry ID is planned for sale in 2028, and first deliveries of the HS30kW are planned for 2029.",
  },
];
