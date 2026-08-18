import type { Metadata } from "next";
import Image from "next/image";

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
  REPOS,
  ROLES,
  SKILLS,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Profile",
  description:
    "Dhruv Menon — BTech Computer Science and Engineering at PES University, back-end engineer on low-latency trading infrastructure.",
};

export default function About() {
  return (
    <>
      <section className="shell pb-16 pt-36">
        <Reveal>
          <p className="annot text-signal">Profile</p>
          <h1 className="d-lg mt-5 max-w-4xl text-chalk">
            An engineer on the execution side who kept wandering over to the research
            side.
          </h1>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-16">
          <Reveal>
            <figure>
              <Image
                src="/portrait.webp"
                alt={`${PROFILE.name}, ${PROFILE.location}`}
                width={800}
                height={800}
                priority
                sizes="(max-width: 1024px) 60vw, 22rem"
                className="w-full border border-seam/70"
              />
              <figcaption className="annot mt-4">
                {PROFILE.location} · {EDUCATION.school}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-6 text-base leading-relaxed text-dim">
              <p>
                I spend most of my time on the unglamorous half of trading systems: the
                exchange connectors, the order entry path, the market data feeds. At{" "}
                <span className="text-chalk">GoQuant</span> that meant integrating CeFi
                and DeFi venues into a live trading stack, writing the backend modules in
                Python, C++ and Rust, and benchmarking REST and WebSocket interfaces until
                the numbers held up under production load.
              </p>
              <p>
                The other half of my attention goes somewhere less deterministic. A
                research stint at{" "}
                <span className="text-chalk">ISFCR</span> put me on NLP problems, and I
                have not really left — <span className="text-chalk">Arbex</span>, the
                forex work I am still doing, exists because I think price data alone is an
                incomplete picture of a market and wanted to test that properly rather
                than assert it.
              </p>
              <p>
                Before either of those I sat in a security operations centre at{" "}
                <span className="text-chalk">Tecplix</span>, watching live threat data and
                learning what it feels like when a system is telling you something and you
                have minutes to work out what. That is the same reflex the trading work
                needs, pointed at a different screen.
              </p>
            </div>

            <TickRule className="my-10" />

            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
              {[
                { k: "Degree", v: "BTech CSE" },
                { k: "CGPA", v: EDUCATION.cgpa },
                { k: "Since", v: EDUCATION.start },
                { k: "Base", v: "Bangalore" },
              ].map((f) => (
                <div key={f.k}>
                  <dt className="annot">{f.k}</dt>
                  <dd className="num mt-2 text-xl text-chalk">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* The legend, stated in full — the home page introduces it, this page
          explains why the split is real rather than a graphic device. */}
      <section className="shell py-24" aria-labelledby="legend-heading">
        <div id="legend-heading">
          <SectionHead
            eyebrow="How this site is organised"
            title="Two signals, one legend"
            note="Colour on this site is not decoration. Everything is tagged by which side of the work it belongs to."
          />
        </div>

        <div className="mt-14 grid gap-px bg-seam/50 md:grid-cols-4">
          {(Object.keys(LEGEND) as Array<keyof typeof LEGEND>).map((key, i) => (
            <Reveal key={key} delay={i * 0.06} className="bg-void">
              <div className={`h-full border-l-2 p-6 ${signalBorder(key)}`}>
                <p className={`d-sm ${signalText(key)}`}>{LEGEND[key].label}</p>
                <p className="mt-3 text-sm leading-relaxed text-dim">
                  {LEGEND[key].gloss}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell py-24" aria-labelledby="timeline-heading">
        <div id="timeline-heading">
          <SectionHead eyebrow="Timeline" title="Where the time went" />
        </div>

        <ol className="mt-14 space-y-px">
          {ROLES.map((role, i) => (
            <Reveal
              key={role.company}
              delay={i * 0.06}
              as="li"
              className={`grid gap-6 border-l-2 bg-haze/30 p-6 md:grid-cols-[15rem_1fr] md:p-8 ${signalBorder(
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
                </div>
            </Reveal>
          ))}

          <Reveal
            delay={0.2}
            as="li"
            className="grid gap-6 border-l-2 border-seam bg-haze/30 p-6 md:grid-cols-[15rem_1fr] md:p-8"
          >
              <div>
                <p className="num text-xs text-faint">
                  {EDUCATION.start} — {EDUCATION.end}
                </p>
                <p className="annot mt-2">
                  {EDUCATION.city}, India
                </p>
              </div>
              <div>
                <h3 className="d-sm text-chalk">{EDUCATION.school}</h3>
                <p className="annot mt-2 text-dim">{EDUCATION.degree}</p>
                <p className="num mt-5 text-xl text-chalk">
                  {EDUCATION.cgpa}
                  <span className="annot ml-2">CGPA</span>
                </p>
              </div>
          </Reveal>
        </ol>
      </section>

      <section className="shell py-24" aria-labelledby="skills-heading">
        <div id="skills-heading">
          <SectionHead eyebrow="Toolkit" title="Everything, sorted" />
        </div>

        <div className="mt-14 grid gap-px bg-seam/50 sm:grid-cols-2 lg:grid-cols-3">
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
                      className="border border-seam/70 px-2.5 py-1.5 text-xs text-dim"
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

      <section className="shell py-24" aria-labelledby="awards-heading">
        <div id="awards-heading">
          <SectionHead eyebrow="On the record" title="Results" />
        </div>

        <div className="mt-14 grid gap-px bg-seam/50 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="bg-void">
              <article className="flex h-full flex-col justify-between gap-8 p-8">
                <div>
                  <h3 className="d-sm text-chalk">{item.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-dim">{item.detail}</p>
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

      <section className="shell py-24" aria-labelledby="repos-heading">
        <div id="repos-heading">
          <SectionHead
            eyebrow="Public code"
            title="Open on GitHub"
            note="Not everything here is on the résumé. It is all readable."
          />
        </div>

        <ul className="mt-14 divide-y divide-seam/60 border-y border-seam/60">
          {REPOS.map((repo, i) => (
            <Reveal key={repo.name} delay={i * 0.04} as="li">
                <a
                  href={`${PROFILE.github}/${repo.name}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-wrap items-baseline gap-x-6 gap-y-1 py-5 transition-colors hover:bg-haze/40"
                >
                  <span className="d-sm text-chalk transition-colors group-hover:text-signal">
                    {repo.name}
                  </span>
                  <span className="annot">{repo.lang}</span>
                  {repo.note ? (
                    <span className="text-sm text-dim">{repo.note}</span>
                  ) : null}
                  <span className="annot ml-auto text-faint transition-colors group-hover:text-edge">
                    ↗
                  </span>
                </a>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
