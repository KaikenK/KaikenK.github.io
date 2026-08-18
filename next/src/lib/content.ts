/**
 * Single source of truth for everything the site says about Dhruv.
 * Transcribed from Dhruv_Menon_Resume_Aug.pdf - if the resume and this file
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
  end: "Present",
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
  status: "ongoing" | "shipped";
  signal: Signal;
  blurb: string;
  points: string[];
  metrics: Metric[];
  stack: string[];
  href?: string;
};

export const PROJECTS: Project[] = [
  {
    name: "Arbex",
    tagline: "Sentiment-aware forex arbitrage",
    start: "Aug 2025",
    end: "Present",
    status: "ongoing",
    signal: "edge",
    blurb:
      "Built on one claim: price alone is an incomplete signal. Arbex runs market data and sentiment through a single pipeline and trades the gap between what the tape says and what the mood says.",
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
  },
  {
    name: "Quantitative Crypto Arbitrage",
    tagline: "Cross-exchange detection and execution",
    start: "Jun 2025",
    end: "Jul 2025",
    status: "shipped",
    signal: "price",
    blurb:
      "A cross-exchange arbitrage bot where the entire engineering problem was staying under half a second end to end while talking to several venues at once.",
    points: [
      "Built a cross-exchange arbitrage detection and trading bot with REST API integrations.",
      "Implemented statistical arbitrage models covering pattern recognition, mean reversion and volatility forecasting.",
      "Achieved sub-0.5s analysis times using SQLite optimization, caching and async requests.",
    ],
    metrics: [
      { value: "<0.5s", label: "analysis time" },
      { value: "3", label: "statistical models" },
    ],
    stack: ["Python", "REST", "SQLite", "asyncio", "Caching"],
  },
  {
    name: "AI Lecture Summarizer",
    tagline: "Speech in, retrievable meaning out",
    start: "Jun 2025",
    end: "Jul 2025",
    status: "shipped",
    signal: "signal",
    blurb:
      "An end-to-end pipeline that turns recorded lectures into summaries you can interrogate — transcription, semantic retrieval and generation wired together and measured.",
    points: [
      "Built an end-to-end lecture summarization system using Whisper ASR, LLaMA 3.1 and a RAG architecture.",
      "Integrated semantic retrieval with ChromaDB and MiniLM embeddings for context-aware summarization.",
      "Reached 0.89 semantic similarity and 0.78 topic coverage, enabling LMS deployment readiness.",
    ],
    metrics: [
      { value: "0.89", label: "semantic similarity" },
      { value: "0.78", label: "topic coverage" },
    ],
    stack: ["Whisper", "LLaMA 3.1", "RAG", "ChromaDB", "MiniLM"],
  },
];

export type SkillGroup = { title: string; signal: Signal; items: string[] };

export const SKILLS: SkillGroup[] = [
  {
    title: "Languages & Tools",
    signal: "price",
    items: ["C++", "C", "Python", "Rust", "Java", "SQL", "Bash", "Git", "Jira", "Linux"],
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
      "Database Management Systems",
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
 * Public repositories, pulled from github.com/KaikenK. These are not on the
 * resume but they are real, browsable code, which a portfolio can use and a
 * PDF cannot.
 */
export const REPOS = [
  { name: "Forex-Arbitrage", lang: "Python", note: "MT5 market data engine with arbitrage detection" },
  { name: "docksmith", lang: "Go", note: "A container runtime built from OS primitives" },
  { name: "webhook-ingest", lang: "Go", note: "Webhook ingestion service" },
  { name: "static-code-analysis", lang: "Python", note: "Static analysis tooling" },
  { name: "PitchPal", lang: "JavaScript", note: "" },
  { name: "SpotifyDashboard", lang: "Java", note: "" },
] as const;

export const NAV = [
  { href: "/", label: "Index" },
  { href: "/about", label: "Profile" },
  { href: "/projects", label: "Work" },
  { href: "/contact", label: "Contact" },
] as const;
