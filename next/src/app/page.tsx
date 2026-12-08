import type { CSSProperties } from "react";

import { SentimentField } from "@/components/sentiment-field";
import { DeskReadout } from "@/components/desk-readout";
import {
  Bezel,
  ChromeMark,
  DashRule,
  Marquee,
  Reveal,
  RowLink,
  SectionMark,
} from "@/components/desk";
import { Ticker } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import {
  ACHIEVEMENTS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  ROLES,
  SKILLS,
  STATUS_LABEL,
} from "@/lib/content";

/* ------------------------------------------------------------------ hero -- */

function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-14">
      {/* The field is demoted to atmosphere here — it is the subject's own
          instrument, not the hero's headline. */}
      <div aria-hidden className="boot-fade pointer-events-none absolute inset-0 -z-10">
        <SentimentField className="size-full opacity-40" intensity={0.55} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_0%,var(--color-ink)_72%)]" />
      </div>

      {/* Clipped headline marquee. Deliberately cut by the viewport edge so the
          line reads as a continuing feed rather than a centred title. */}
      <div className="boot shrink-0" style={{ "--d": "90ms", "--rise": "18px" } as CSSProperties}>
        <Marquee
          items={["Order entry", "Market data", "Exchange connectivity", "Arbitrage"]}
          className="dsp-xl -mt-2 text-chalk"
        />
      </div>

      <div className="boot-lead relative flex flex-1 items-center justify-center py-10">
        <ChromeMark className="size-40 sm:size-56 lg:size-72" />
      </div>

      <div className="shell grid shrink-0 grid-cols-1 items-end gap-8 pb-10 md:grid-cols-[auto_1fr]">
        <div className="boot" style={{ "--d": "210ms", "--rise": "8px" } as CSSProperties}>
          <Bezel className="w-52" caption="Scroll to open the desk">
            <DeskReadout />
          </Bezel>
        </div>

        <div
          className="boot md:justify-self-end md:text-right"
          style={{ "--d": "160ms", "--rise": "10px" } as CSSProperties}
        >
          <p className="mono-md max-w-xl uppercase leading-relaxed">
            V.03
            <DashRule />
            The desk is open
            <DashRule />
            {"//"}
            <br />
            <span className="text-chalk">{PROFILE.thesis}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- intro -- */

function Intro() {
  return (
    <section className="on-paper bg-paper">
      <div className="shell grid gap-10 py-24 lg:grid-cols-[16rem_1fr] lg:py-32">
        <SectionMark n={1} label="Intro" />

        <div>
          <p className="lede max-w-3xl">
            I work on the unglamorous half of trading systems — the exchange
            connectors, the order entry path, the market data feeds.{" "}
            <span className="ghost">
              At GoQuant that meant integrating CeFi and DeFi venues into a live
              trading stack in Python, C++ and Rust, and benchmarking REST and
              WebSocket interfaces until the numbers held under production load.
            </span>
          </p>

          <p className="lede mt-8 max-w-3xl">
            The rest of my time goes into systems I build and run myself.{" "}
            <span className="ghost">
              Komplete is a retrieval engine that has to say how sure it is.
              Blokdle is a live game I run end to end, payments included. Arbex
              tests whether price data alone is an incomplete picture of a market.
            </span>
          </p>

          <div className="mt-14 flex flex-col">
            <RowLink href="/projects" label="See the work" meta="03 systems" />
            <RowLink href={PROFILE.resume} label="Read the résumé" meta="PDF" external />
            <RowLink href="/contact" label="Start a conversation" meta={PROFILE.location} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- record -- */

function Record() {
  return (
    <section className="shell py-24 lg:py-32">
      <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
        <SectionMark n={2} label="Record" />
        <h2 className="dsp-lg max-w-3xl text-chalk">
          Three rooms. <span className="ghost">One habit — watch a live system, react to what it says.</span>
        </h2>
      </div>

      <ol className="mt-16">
        {ROLES.map((role, i) => (
          <Reveal
            key={role.company}
            as="li"
            delay={i * 0.05}
            className="grid gap-6 border-t border-seam py-10 lg:grid-cols-[16rem_1fr_auto]"
          >
            <div className="flex items-start gap-3">
              <span className="mono text-chalk">Nº{String(i + 1).padStart(3, "0")}</span>
              <span className="mono">
                {role.start} — {role.end}
              </span>
            </div>

            <div className="max-w-2xl">
              <h3 className="dsp-md text-chalk">{role.company}</h3>
              <p className="mono mt-2">{role.title}</p>
              <p className="lede mt-5 text-dim">{role.read}</p>
              <ul className="mt-6 flex flex-col gap-2">
                {role.points.slice(0, 3).map((point) => (
                  <li key={point} className="mono-md">
                    {point}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2">
                {role.stack.map((tech) => (
                  <li key={tech}>
                    <Badge variant="code">{tech}</Badge>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mono lg:text-right">{role.place}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/* --------------------------------------------------------------- systems -- */

function Systems() {
  return (
    <section className="on-deep bg-deep">
      <Marquee
        items={["Systems", "Measured", "Shipped"]}
        className="dsp-lg border-b border-white/15 py-3 text-dim"
        reverse
        slow
      />

      <div className="shell py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
          <SectionMark n={3} label="Systems" />
          <h2 className="dsp-lg max-w-3xl">
            Three systems, each built to{" "}
            <span className="ghost">answer a question with a number.</span>
          </h2>
        </div>

        <ol className="mt-16">
          {PROJECTS.map((project, i) => (
            <Reveal
              key={project.name}
              as="li"
              delay={i * 0.05}
              className="grid gap-8 border-t border-white/15 py-12 lg:grid-cols-[16rem_1fr_16rem]"
            >
              <div>
                <p className="mono">
                  Nº{String(i + 1).padStart(3, "0")} / {STATUS_LABEL[project.status]}
                </p>
                <p className="mono mt-2">
                  {project.start} — {project.end}
                </p>
              </div>

              <div className="max-w-2xl">
                <h3 className="dsp-lg">{project.name}</h3>
                <p className="mono mt-3">{project.tagline}</p>
                <p className="lede mt-6 text-chalk">{project.blurb}</p>
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mono mt-8 inline-flex items-center gap-2 py-2 text-chalk underline decoration-1 underline-offset-8 hover:text-blaze"
                  >
                    {project.hrefLabel ?? "Read the source"} <span aria-hidden>↗</span>
                  </a>
                ) : null}
              </div>

              <dl className="flex flex-col gap-5">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dd className="num text-3xl">
                      <Ticker value={metric.value} />
                    </dd>
                    <dt className="mono mt-1">{metric.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- stack -- */

function Stack() {
  return (
    <section className="shell py-24 lg:py-32">
      <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
        <SectionMark n={4} label="Stack" />
        <h2 className="dsp-lg max-w-3xl text-chalk">
          Mostly execution-side. <span className="ghost">That is an accurate picture of the work, not a modest one.</span>
        </h2>
      </div>

      <div className="mt-16">
        {SKILLS.map((group, i) => (
          <Reveal
            key={group.title}
            delay={i * 0.04}
            className="grid gap-6 border-t border-seam py-8 lg:grid-cols-[16rem_1fr]"
          >
            <p className="mono text-chalk">{group.title}</p>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Badge variant="code">{item}</Badge>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- signals -- */

function Signals() {
  return (
    <section className="shell pb-24 lg:pb-32">
      <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
        <SectionMark n={5} label="Signals" />
        <div className="grid gap-px bg-seam sm:grid-cols-2">
          {ACHIEVEMENTS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06} className="bg-ink p-8">
              <p className="dsp-xl text-blaze">{item.figure}</p>
              <p className="mono mt-3">{item.figureLabel}</p>
              <h3 className="dsp-md mt-8 text-chalk">{item.title}</h3>
              <p className="mono-md mt-3">{item.detail}</p>
            </Reveal>
          ))}

          <Reveal delay={0.12} className="bg-ink p-8">
            <p className="dsp-xl text-chalk">{EDUCATION.cgpa}</p>
            <p className="mono mt-3">CGPA</p>
            <h3 className="dsp-md mt-8 text-chalk">{EDUCATION.school}</h3>
            <p className="mono-md mt-3">
              {EDUCATION.degree} · {EDUCATION.start} — {EDUCATION.end}
            </p>
          </Reveal>

          <Reveal delay={0.18} className="bg-ink p-8">
            <p className="dsp-xl text-chalk">03</p>
            <p className="mono mt-3">Internships</p>
            <h3 className="dsp-md mt-8 text-chalk">GoQuant · ISFCR · Tecplix</h3>
            <p className="mono-md mt-3">
              Trading infrastructure, applied NLP research, and a security
              operations desk.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- closing -- */

function Closing() {
  return (
    <section className="border-t border-seam">
      <div className="shell py-24 lg:py-32">
        <p className="mono">Nº006 / Next</p>
        <h2 className="dsp-xl mt-8 max-w-5xl text-chalk">
          If latency is your product,{" "}
          <span className="ghost">let&rsquo;s talk.</span>
        </h2>
        <div className="mt-14 flex flex-col">
          <RowLink href="/contact" label="Start a conversation" meta={PROFILE.email} />
          <RowLink href={PROFILE.github} label="Read the code" meta={PROFILE.githubHandle} external />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee
        items={["Dhruv Menon", "Back-end engineer", "Bangalore, IN"]}
        className="dsp-lg border-y border-seam py-3 text-dim"
      />
      <Intro />
      <Record />
      <Systems />
      <Stack />
      <Signals />
      <Closing />
    </>
  );
}
