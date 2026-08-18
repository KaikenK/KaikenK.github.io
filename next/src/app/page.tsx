"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import { SentimentField } from "@/components/sentiment-field";
import {
  Reveal,
  SectionHead,
  SignalTag,
  TickRule,
} from "@/components/primitives";
import { signalBorder, signalText } from "@/lib/signal";
import {
  ACHIEVEMENTS,
  EDUCATION,
  LEGEND,
  PROFILE,
  PROJECTS,
  ROLES,
  SKILLS,
} from "@/lib/content";

/* The tape: the handful of numbers worth stating flatly, in the mono face that
   carries every figure on the site. */
const TAPE = [
  { k: "Degree", v: "BTech CSE" },
  { k: "CGPA", v: EDUCATION.cgpa },
  { k: "Internships", v: "3" },
  { k: "IMC Prosperity 4", v: "Top 15%" },
  { k: "Base", v: "Bangalore" },
];

function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <SentimentField className="size-full" intensity={0.9} />
        {/* Keeps headline contrast well clear of the field beneath it. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_5%,var(--color-void)_78%)]" />
      </div>

      <div className="shell flex min-h-[92svh] flex-col justify-center pb-20 pt-32">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="annot flex flex-wrap items-center gap-x-4 gap-y-2"
        >
          <span className="flex items-center gap-2 text-edge">
            <span aria-hidden className="size-1.5 rounded-full bg-edge" />
            Open to opportunities
          </span>
          <span aria-hidden className="text-seam">/</span>
          <span>{PROFILE.location}</span>
          <span aria-hidden className="text-seam">/</span>
          <span>PES University · Final year</span>
        </motion.p>

        <h1 className="mt-8">
          <span className="sr-only">{PROFILE.name}</span>
          {["Dhruv", "Menon"].map((word, i) => (
            <motion.span
              key={word}
              aria-hidden
              className="d-xl block text-chalk"
              initial={{ opacity: 0, y: reduce ? 0 : 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: reduce ? 0 : 0.1 + i * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: reduce ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-end"
        >
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-chalk sm:text-xl">
              {PROFILE.thesis}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="btn btn-primary"
              >
                See the work
              </Link>
              <Link
                href="/contact"
                className="btn btn-ghost"
              >
                Get in touch
              </Link>
            </div>
          </div>

          {/* Reading of the field above: what the two lines actually are. */}
          <dl className="panel grid grid-cols-3 divide-x divide-seam/60">
            {(["price", "signal", "edge"] as const).map((key) => (
              <div key={key} className="px-4 py-5">
                <dt className={`annot ${signalText(key)}`}>{LEGEND[key].label}</dt>
                <dd className="mt-2 text-xs leading-snug text-dim">{LEGEND[key].gloss}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

function Tape() {
  return (
    <section aria-label="At a glance" className="border-y border-seam/60 bg-haze/50">
      <div className="shell flex flex-wrap items-center gap-x-10 gap-y-4 py-5">
        {TAPE.map((item) => (
          <div key={item.k} className="flex items-baseline gap-2.5">
            <span className="annot">{item.k}</span>
            <span className="num text-sm text-chalk">{item.v}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="shell py-28" aria-labelledby="experience-heading">
      <div id="experience-heading">
        <SectionHead
          eyebrow="Where I've worked"
          title="Three rooms, one habit"
          note="A security desk, a research lab, then a trading firm — each one about watching live systems and reacting to what they say."
        />
      </div>

      <TickRule className="my-14" />

      <ol className="space-y-px">
        {ROLES.map((role, i) => (
          <Reveal
            key={role.company}
            delay={i * 0.06}
            as="li"
            className={`group grid gap-6 border-l-2 bg-haze/30 p-6 transition-colors duration-300 hover:bg-haze/70 md:grid-cols-[15rem_1fr] md:p-8 ${signalBorder(
              role.signal
            )}`}
          >
              <div>
                <p className="num text-xs text-faint">
                  {role.start} — {role.end}
                </p>
                <p className="annot mt-2">{role.place}</p>
                <div className="mt-4">
                  <SignalTag signal={role.signal} />
                </div>
              </div>

              <div>
                <h3 className="d-sm text-chalk">{role.company}</h3>
                <p className={`annot mt-2 ${signalText(role.signal)}`}>{role.title}</p>
                <p className="mt-4 text-sm italic text-dim">{role.read}</p>

                <ul className="mt-5 space-y-2.5">
                  {role.points.map((point) => (
                    <li
                      key={point}
                      className="text-sm leading-relaxed text-dim before:mr-3 before:text-faint before:content-['—']"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {role.stack.map((tech) => (
                    <li
                      key={tech}
                      className="annot border border-seam/70 px-2.5 py-1 text-dim"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function Work() {
  return (
    <section className="shell py-28" aria-labelledby="work-heading">
      <div id="work-heading">
        <SectionHead
          eyebrow="Selected work"
          title="Built and measured"
          note="Every project here states what it achieved as a number, because that is the only part a reader can check."
        />
      </div>

      <div className="mt-14 grid gap-px bg-seam/50 md:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.name} delay={i * 0.07} className="bg-void">
            <article className="flex h-full flex-col p-7">
              <div className="flex items-start justify-between gap-4">
                <SignalTag signal={project.signal} />
                <span className="annot">
                  {project.status === "ongoing" ? "Ongoing" : "Shipped"}
                </span>
              </div>

              <h3 className="d-sm mt-6 text-chalk">{project.name}</h3>
              <p className={`annot mt-2 ${signalText(project.signal)}`}>
                {project.tagline}
              </p>

              <p className="mt-5 flex-1 text-sm leading-relaxed text-dim">
                {project.blurb}
              </p>

              <dl className="mt-6 flex flex-wrap gap-x-7 gap-y-3 border-t border-seam/60 pt-5">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt className="sr-only">{metric.label}</dt>
                    <dd>
                      <span
                        className={`num block text-xl ${signalText(project.signal)}`}
                      >
                        {metric.value}
                      </span>
                      <span className="annot">{metric.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>

              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="annot mt-6 inline-block py-2 text-chalk underline decoration-seam underline-offset-4 transition-colors hover:text-edge hover:decoration-edge"
                >
                  Source ↗
                </a>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10">
        <Link
          href="/projects"
          className="btn btn-ghost"
        >
          All work in detail →
        </Link>
      </Reveal>
    </section>
  );
}

function Skills() {
  // Doubled so the marquee can loop without a visible seam.
  const belt = [...SKILLS.flatMap((g) => g.items), ...SKILLS.flatMap((g) => g.items)];

  return (
    <section className="py-28" aria-labelledby="skills-heading">
      <div className="shell" id="skills-heading">
        <SectionHead
          eyebrow="What I work in"
          title="Sorted by which signal it serves"
          note="Most of this list is execution-side. That is an accurate picture of the work, not a modest one."
        />
      </div>

      <div
        aria-hidden
        className="mt-14 flex overflow-hidden border-y border-seam/60 bg-haze/40 py-4"
      >
        <ul className="marquee-track flex shrink-0 items-center gap-8 pr-8">
          {belt.map((item, i) => (
            <li key={`${item}-${i}`} className="annot whitespace-nowrap">
              {item}
              <span className="ml-8 text-seam">·</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="shell mt-14 grid gap-px bg-seam/50 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.05} className="bg-void">
            <div className="h-full p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className={`annot ${signalText(group.signal)}`}>{group.title}</h3>
                <SignalTag signal={group.signal} />
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-seam/70 px-2.5 py-1.5 text-xs text-dim transition-colors hover:border-chalk/40 hover:text-chalk"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="shell py-28" aria-labelledby="achievements-heading">
      <div id="achievements-heading">
        <SectionHead eyebrow="On the record" title="Two results worth stating" />
      </div>

      <div className="mt-14 grid gap-px bg-seam/50 md:grid-cols-2">
        {ACHIEVEMENTS.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08} className="bg-void">
            <article className="flex h-full flex-col justify-between gap-8 p-8">
              <div>
                <h3 className="d-sm text-chalk">{item.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-dim">
                  {item.detail}
                </p>
              </div>
              <p>
                <span className={`d-md block ${signalText(item.signal)}`}>
                  {item.figure}
                </span>
                <span className="annot">{item.figureLabel}</span>
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="shell py-28">
      <Reveal>
        <div className="border border-seam/70 bg-haze/40 p-8 md:p-14">
          <p className="annot text-edge">Next</p>
          <p className="d-lg mt-5 max-w-3xl text-chalk">
            If you are building systems where latency is the product, I would like to
            hear about it.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="btn btn-primary"
            >
              Start a conversation
            </Link>
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noreferrer"
              className="btn btn-edge"
            >
              Read the résumé ↗
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Tape />
      <Experience />
      <Work />
      <Skills />
      <Achievements />
      <Closing />
    </>
  );
}
