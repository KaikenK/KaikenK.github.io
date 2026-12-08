/**
 * Single source of truth for everything the site says about Dhruv.
 * Transcribed from Dhruv_Menon_Resume_Nov.pdf - if the resume and this file
 * disagree, the resume wins.
 */

/**
 * The legend the whole site runs on. Introduced in the hero, reused on every
 * card, timeline row and skill group so the colour coding stays meaningful
 * rather than decorative.
 */
export type Signal = "price" | "signal" | "edge" | "base";

export const LEGEND: Record<Signal, { label: string; gloss: string; css: string }> = {
  price: {
    label: "Price",
    gloss: "Execution, systems, latency — the machine",
    css: "text-price",
  },
  signal: {
    label: "Sentiment",
    gloss: "Inference, meaning, research — the mood",
    css: "text-signal",
  },
  edge: {
    label: "Edge",
    gloss: "Where the two cross — the arbitrage",
    css: "text-edge",
  },
  base: {
    label: "Ground",
    gloss: "Fundamentals everything else stands on",
    css: "text-dim",
  },
};

export const PROFILE = {
  name: "Dhruv Menon",
  role: "Back-end engineer, low-latency trading infrastructure",
  location: "Bangalore, India",
  email: "dhruvmenon2005@gmail.com",
  phone: "+91 86608 56770",
  phoneHref: "+918660856770",
  github: "https://github.com/KaikenK",
  githubHandle: "KaikenK",
  linkedin: "https://www.linkedin.com/in/dhruv-menon-/",
  linkedinHandle: "dhruv-menon-",
  resume: "/Dhruv_Menon_Resume.pdf",
  /** The thesis. Everything on the home page is arranged to support this. */
  thesis:
    "I build the plumbing that moves orders between exchanges, and research what moves the prices those orders chase.",
} as const;

export const EDUCATION = {
  degree: "BTech, Computer Science and Engineering",
  school: "PES University",
  city: "Bangalore",
  start: "Aug 2023",
  end: "Jul 2027",
  cgpa: "8.84",
} as const;

export type Role = {
  company: string;
  title: string;
  start: string;
  end: string;
  place: string;
  signal: Signal;
  /** One line explaining why this role belongs to its signal. */
  read: string;
  points: string[];
  stack: string[];
};

export const ROLES: Role[] = [
  {
    company: "GoQuant",
    title: "Back-End Engineer Intern",
    start: "Aug 2025",
    end: "Mar 2026",
    place: "Remote",
    signal: "price",
    read: "Production order flow. Latency is the product.",
    points: [
      "Worked on backend integration of CeFi and DeFi exchanges within GoQuant's trading infrastructure.",
      "Contributed to Order Entry and Market Data systems for low-latency trade handling.",
      "Developed backend modules in Python (FastAPI), C++ and Rust, improving exchange integration reliability.",
      "Implemented REST and WebSocket interfaces for secure exchange connectivity and data streaming.",
      "Integrated and benchmarked REST/WebSocket APIs across CeFi and DeFi venues for market data and order execution.",
      "Worked on production infrastructure supporting low-latency order routing and market data processing.",
    ],
    stack: ["C++", "Rust", "Python", "FastAPI", "WebSockets", "REST"],
  },
  {
    company: "ISFCR Research Lab, PES University",
    title: "Research Intern",
    start: "Jun 2025",
    end: "Jul 2025",
    place: "Bangalore, India",
    signal: "signal",
    read: "Language models pointed at a security problem.",
    points: [
      "Researched AI applications in cybersecurity, focusing on NLP-based automation.",
      "Developed an AI-powered lecture summarizer using deep learning models for secure and scalable academic tools.",
    ],
    stack: ["NLP", "Deep Learning", "Python"],
  },
  {
    company: "Tecplix",
    title: "Security Operations Intern",
    start: "Jul 2024",
    end: "Aug 2024",
    place: "Bangalore, India",
    signal: "base",
    read: "Where the habit of watching live systems started.",
    points: [
      "Analyzed real-time threats in a SOC environment and supported incident response.",
      "Explored IDS and SIEM integrations, including Google Chronicle.",
      "Assisted in malware analysis, threat intelligence and risk mitigation.",
    ],
    stack: ["SIEM", "Google Chronicle", "IDS", "Malware Analysis"],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  name: string;
  tagline: string;
  start: string;
  end: string;
  status: "ongoing" | "live" | "shipped";
  signal: Signal;
  blurb: string;
  points: string[];
  metrics: Metric[];
  stack: string[];
  href?: string;
  hrefLabel?: string;
  /** A real artifact the system produces, shown in a bezel on the Work page. */
  readout?: { caption: string; text: string };
};

export const STATUS_LABEL: Record<Project["status"], string> = {
  ongoing: "Ongoing",
  live: "Live",
  shipped: "Shipped",
};

export const PROJECTS: Project[] = [
  {
    name: "Komplete",
    tagline: "Find a file by what it is, not what you named it",
    start: "Jul 2026",
    end: "Present",
    status: "ongoing",
    signal: "price",
    blurb:
      "A local-first retrieval engine in Rust. Ask for “the resume I sent to the fintech startup” with nine near-identical versions on disk, and it tells you which one, how sure it is, and the evidence behind the ranking.",
    points: [
      "Reports calibrated confidence as two numbers: right document × right version, so it can be certain of the file and honest about the version.",
      "Cut memory 8.7× (311 MB to 36 MB) and search latency 10× (310 ms to 31 ms) across 5,039 documents with token interning and an O(k²) to O(k) scoring fix.",
      "Replaced a 58-second all-pairs comparison with MinHash/LSH clustering for near-duplicate detection.",
      "Content-hash incremental indexing: a git checkout that rewrites every mtime re-indexes nothing. Warm scans of 5,039 files finish in 74 ms without opening a file.",
      "Exposes the index as an MCP server over stdio for agents. CI gates on a ground-truth retrieval suite plus 93 unit tests on Linux, macOS and Windows.",
    ],
    metrics: [
      { value: "8.7×", label: "less memory" },
      { value: "31ms", label: "search, 5,039 docs" },
      { value: "74ms", label: "warm re-scan" },
    ],
    stack: ["Rust", "SQLite", "MCP", "MinHash/LSH"],
    href: "https://github.com/KaikenK/Komplete",
    hrefLabel: "Read the source",
    readout: {
      caption: "komplete find · real output",
      text: `$ komplete find "the resume I sent
    to the fintech startup"

confident: applications/
  fintech-ledgerly/resume.txt

confidence 0.78
  right document 1.00
  right version  0.78
why:
  type     3.00  structurally a resume
  path     1.80  resume, fintech
  context  1.03  next to cover_letter
  recency  0.42  modified 45 days ago
  content  0.00  no query terms`,
    },
  },
  {
    name: "Blokdle",
    tagline: "A daily puzzle game, run end to end",
    start: "Nov 2026",
    end: "Present",
    status: "live",
    signal: "edge",
    blurb:
      "One puzzle a day, one solution each. I build and operate all of it: the frontend, Postgres, serverless functions, live payments, ads and analytics.",
    points: [
      "Profiled board-solution counting at up to 3.9 s, over the serverless CPU limit. Enumerated all 72,983 layouts offline and kept the 2,312 with exactly one solution.",
      "Shipped signature-verified payment webhooks that revoke purchases on refunds and disputes.",
      "Hardened production with server-side result checks, row-level security and a Content Security Policy.",
    ],
    metrics: [
      { value: "72,983", label: "layouts enumerated" },
      { value: "2,312", label: "with one solution" },
      { value: "3.9s", label: "solve cost, moved offline" },
    ],
    stack: ["Postgres", "Serverless", "Payments", "Row-level security", "CSP"],
    href: "https://blokdle.com",
    hrefLabel: "Play today’s puzzle",
    readout: {
      caption: "offline enumeration · board pool",
      text: `layouts enumerated    72,983
  0 solutions         discarded
  2+ solutions        discarded
  exactly 1 solution  2,312  kept

runtime solve cost
  before  up to 3.9 s  (over CPU limit)
  after   lookup       (precomputed)

payment webhooks
  signature    verified
  refund       revokes purchase
  dispute      revokes purchase`,
    },
  },
  {
    name: "Arbex",
    tagline: "Sentiment-aware forex arbitrage research",
    start: "Aug 2025",
    end: "Present",
    status: "ongoing",
    signal: "signal",
    blurb:
      "Built on one claim: price alone is an incomplete signal. Arbex runs market data and sentiment through a single pipeline and tests whether the gap between what the tape says and what the mood says is tradeable.",
    points: [
      "Developed a sentiment-aware forex arbitrage pipeline as part of an academic research project.",
      "Built data ingestion, feature engineering and signal-generation modules integrating market and sentiment data.",
      "Designed and evaluated trading strategies through systematic backtesting and performance analysis.",
    ],
    metrics: [
      { value: "2", label: "signals fused" },
      { value: "Live", label: "MT5 tick stream" },
      { value: "100ms", label: "finest candle interval" },
    ],
    stack: ["Python", "FastAPI", "WebSockets", "MetaTrader 5", "Backtesting"],
    href: "https://github.com/KaikenK/Forex-Arbitrage",
    hrefLabel: "Read the source",
    readout: {
      caption: "opportunity state machine",
      text: `IDLE ──► CANDIDATE ──► CONFIRMED ──► COOLING
           │                           │
           └──────── decays ◄──────────┘

sources   MT5 · synthetic · REST · playback
window    20 ms time-aligned micro-batches
score     composite, EMA-weighted profit
context   NLP sentiment risk check`,
    },
  },
];

export type SkillGroup = { title: string; signal: Signal; items: string[] };

export const SKILLS: SkillGroup[] = [
  {
    title: "Languages & Tools",
    signal: "price",
    items: ["C++", "C", "Python", "Rust", "Java", "SQL", "Bash", "Git", "Linux"],
  },
  {
    title: "Infrastructure",
    signal: "price",
    items: ["Docker", "Kubernetes", "CI/CD", "Message Queues"],
  },
  {
    title: "Backend & APIs",
    signal: "price",
    items: [
      "REST APIs",
      "WebSockets",
      "FastAPI",
      "Authentication & Authorization",
      "Microservices",
    ],
  },
  {
    title: "Databases",
    signal: "price",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "SQLite",
      "Neo4j",
      "NoSQL",
      "Database Indexing",
      "Query Optimization",
      "Caching",
    ],
  },
  {
    title: "Machine Learning",
    signal: "signal",
    items: [
      "PyTorch",
      "Keras",
      "scikit-learn",
      "NLP",
      "Retrieval-Augmented Generation",
      "Agentic AI",
    ],
  },
  {
    title: "Core CS",
    signal: "base",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export type Achievement = {
  title: string;
  detail: string;
  figure: string;
  figureLabel: string;
  signal: Signal;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "IMC Prosperity 4",
    detail:
      "Global algorithmic trading challenge. Placed 1,786th out of more than 12,600 teams worldwide.",
    figure: "Top 15%",
    figureLabel: "of 12,600+ teams",
    signal: "edge",
  },
  {
    title: "CNR Scholarship",
    detail: "Awarded at PES University for standing in the top quartile of the cohort.",
    figure: "Top 25%",
    figureLabel: "PES University",
    signal: "base",
  },
];

/**
 * Public repositories, pulled from github.com/KaikenK. Not on the resume, but
 * real, browsable code, which a portfolio can show and a PDF cannot.
 */
export type Repo = { name: string; lang: string; note: string; detail: string };

export const REPOS: Repo[] = [
  {
    name: "docksmith",
    lang: "Go",
    note: "Team project · a container runtime from OS primitives",
    detail:
      "Content-addressed image layers, a deterministic build cache, and process isolation with Linux namespaces and chroot. No Docker, no runc.",
  },
  {
    name: "webhook-ingest",
    lang: "Go",
    note: "At-least-once webhooks, made idempotent",
    detail:
      "Diagnosed duplicate records, drifting counts and a data race in a production-style ingest service, then made ingestion idempotent on event_id across Postgres and Redis.",
  },
  {
    name: "SpotifyDashboard",
    lang: "Java",
    note: "Spring Boot + React artist analytics",
    detail:
      "Layered Spring Boot API with stateless JWT auth and role-based routing for artists, fans and admins, with a React and Recharts front end.",
  },
  {
    name: "PitchPal",
    lang: "JavaScript",
    note: "Startup-investor matching on MySQL",
    detail:
      "Founder, investor and admin dashboards on Express and MySQL, with stored procedures and triggers enforcing investment ranges in the database.",
  },
];

export const NAV = [
  { href: "/", label: "Index" },
  { href: "/about", label: "Profile" },
  { href: "/projects", label: "Work" },
  { href: "/contact", label: "Contact" },
] as const;
