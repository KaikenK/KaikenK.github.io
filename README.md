# Dhruv Menon — Portfolio

**Live:** [kaikenk.github.io](https://kaikenk.github.io) · **Résumé:** [Dhruv_Menon_Resume.pdf](https://kaikenk.github.io/Dhruv_Menon_Resume.pdf)

Back-end engineer working on low-latency trading infrastructure. BTech Computer
Science and Engineering at PES University, Bangalore (CGPA 8.84, graduating
July 2027).

## Projects

Ranked by what they show.

1. **[Komplete](https://github.com/KaikenK/Komplete)** — Rust · SQLite · MCP.
   A local-first file retrieval engine that finds documents by description
   rather than filename, reporting calibrated confidence and the evidence
   behind each ranking. Cut memory 8.7× (311 MB to 36 MB) and search latency
   10× (310 ms to 31 ms) across 5,039 documents. Content-hash incremental
   indexing makes warm scans take 74 ms. Exposed as an MCP server; 93 unit
   tests plus a ground-truth retrieval suite in CI on Linux, macOS and Windows.
2. **[Blokdle](https://blokdle.com)** — a live daily puzzle game, built and
   operated end to end: frontend, Postgres, serverless functions, payments,
   ads and analytics. Enumerated all 72,983 board layouts offline and kept the
   2,312 with exactly one solution, taking a 3.9 s solve off the request path.
   Signature-verified payment webhooks, row-level security and a CSP.
3. **[Arbex](https://github.com/KaikenK/Forex-Arbitrage)** — sentiment-aware
   forex arbitrage research. Data ingestion, feature engineering and signal
   generation over market and sentiment data, evaluated through systematic
   backtesting. Python, FastAPI, WebSockets, MetaTrader 5.

### Also on GitHub

- **[webhook-ingest](https://github.com/KaikenK/webhook-ingest)** — Go. Made
  at-least-once webhook ingestion idempotent across Postgres and Redis, and
  fixed duplicate records, drifting counts and a data race.
- **[docksmith](https://github.com/KaikenK/docksmith)** — Go, team project.
  A Docker-like build and container runtime from Linux namespaces and chroot.
- **[SpotifyDashboard](https://github.com/KaikenK/SpotifyDashboard)** — Spring
  Boot and React, with stateless JWT auth and role-based routing.
- **[PitchPal](https://github.com/KaikenK/PitchPal)** — Express, React and
  MySQL, with stored procedures and triggers.

## Experience

- **GoQuant** — Back-End Engineer Intern, Aug 2025 – Mar 2026. CeFi and DeFi
  exchange integration, order entry and market data, in Python (FastAPI), C++
  and Rust.
- **ISFCR Research Lab, PES University** — Research Intern, Jun – Jul 2025.
  NLP-based automation for cybersecurity; an AI lecture summarizer.
- **Tecplix** — Security Operations Intern, Jul – Aug 2024. SOC threat
  analysis, SIEM (Google Chronicle), malware analysis.

**IMC Prosperity 4:** 1,786th of 12,600+ teams (top 15%). **CNR Scholarship:**
top 25%, PES University.

## The site

Next.js 16 (App Router, static export), Tailwind CSS 4, deployed to GitHub
Pages by `.github/workflows/pages.yml` on every push to `main`. All content
lives in [`next/src/lib/content.ts`](next/src/lib/content.ts).

```bash
cd next
npm ci
npm run dev    # http://localhost:3000
npm run build  # static site in next/out
```

## Contact

[dhruvmenon2005@gmail.com](mailto:dhruvmenon2005@gmail.com) ·
[LinkedIn](https://www.linkedin.com/in/dhruv-menon-/) ·
[GitHub](https://github.com/KaikenK)
