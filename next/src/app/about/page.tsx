import type { Metadata } from "next";
import Image from "next/image";

import { Bezel, Marquee, Reveal, RowLink, SectionMark } from "@/components/desk";
import { Badge } from "@/components/ui/badge";
import { ACHIEVEMENTS, EDUCATION, PROFILE, REPOS, ROLES, SKILLS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Profile",
  description:
    "Dhruv Menon — BTech Computer Science and Engineering at PES University, back-end engineer on low-latency trading infrastructure.",
};

export default function About() {
  return (
    <>
      <section className="shell pb-16 pt-28 lg:pt-36">
        <p className="mono">Nº000 / Profile</p>
        <h1 className="dsp-xl mt-8 max-w-5xl text-chalk">
          An engineer on the execution side{" "}
          <span className="ghost">who kept wandering over to the research side.</span>
        </h1>
      </section>

      <Marquee
        items={["Bangalore, IN", "PES University", "BTech CSE"]}
        className="dsp-lg border-y border-seam py-3 text-dim"
        slow
      />

      <section className="on-paper bg-paper">
        <div className="shell grid gap-12 py-24 lg:grid-cols-[16rem_1fr] lg:py-32">
          <SectionMark n={1} label="Who" />

          <div className="grid gap-12 lg:grid-cols-[1fr_18rem]">
            <div className="flex flex-col gap-8">
              <p className="lede max-w-2xl">
                I spend most of my time on the unglamorous half of trading systems:
                the exchange connectors, the order entry path, the market data
                feeds.
              </p>
              <p className="lede max-w-2xl ghost">
                At GoQuant that meant integrating CeFi and DeFi venues into a live
                trading stack, writing backend modules in Python, C++ and Rust, and
                benchmarking REST and WebSocket interfaces until the numbers held up
                under production load.
              </p>
              <p className="lede max-w-2xl ghost">
                Before that I sat in a security operations centre at Tecplix,
                watching live threat data and learning what it feels like when a
                system is telling you something and you have minutes to work out
                what. That is the same reflex the trading work needs, pointed at a
                different screen.
              </p>

              <dl className="mt-4 grid grid-cols-2 gap-8 sm:grid-cols-4">
                {[
                  { k: "Degree", v: "BTech CSE" },
                  { k: "CGPA", v: EDUCATION.cgpa },
                  { k: "Since", v: EDUCATION.start },
                  { k: "Base", v: "Bangalore" },
                ].map((f) => (
                  <div key={f.k}>
                    <dt className="mono">{f.k}</dt>
                    <dd className="num mt-2 text-2xl">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <Bezel caption={`${PROFILE.location} · ${EDUCATION.school}`}>
              <Image
                src="/portrait.webp"
                alt={`${PROFILE.name}, ${PROFILE.location}`}
                width={800}
                height={800}
                priority
                sizes="(max-width: 1024px) 70vw, 18rem"
              />
            </Bezel>
          </div>
        </div>
      </section>

      <section className="shell py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
          <SectionMark n={2} label="Record" />
          <h2 className="dsp-lg max-w-3xl text-chalk">
            Where the time went.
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
                <ul className="mt-5 flex flex-col gap-2">
                  {role.points.map((point) => (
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

          <Reveal
            as="li"
            delay={0.16}
            className="grid gap-6 border-y border-seam py-10 lg:grid-cols-[16rem_1fr_auto]"
          >
            <div className="flex items-start gap-3">
              <span className="mono text-chalk">EDU</span>
              <span className="mono">
                {EDUCATION.start} — {EDUCATION.end}
              </span>
            </div>
            <div className="max-w-2xl">
              <h3 className="dsp-md text-chalk">{EDUCATION.school}</h3>
              <p className="mono mt-2">{EDUCATION.degree}</p>
              <p className="num mt-5 text-2xl text-chalk">
                {EDUCATION.cgpa} <span className="mono">CGPA</span>
              </p>
            </div>
            <p className="mono lg:text-right">{EDUCATION.city}, India</p>
          </Reveal>
        </ol>
      </section>

      <section className="on-deep bg-deep">
        <div className="shell py-24 lg:py-32">
          <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
            <SectionMark n={3} label="Signals" />
            <h2 className="dsp-lg max-w-3xl">Two results worth stating.</h2>
          </div>

          <div className="mt-16 grid gap-px bg-white/15 md:grid-cols-2">
            {ACHIEVEMENTS.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06} className="bg-deep p-8 lg:p-12">
                <p className="dsp-xl">{item.figure}</p>
                <p className="mono mt-3">{item.figureLabel}</p>
                <h3 className="dsp-md mt-10">{item.title}</h3>
                <p className="mono-md mt-3 max-w-md">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
          <SectionMark n={4} label="Stack" />
          <h2 className="dsp-lg max-w-3xl text-chalk">Everything, sorted.</h2>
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

      <section className="shell pb-24 lg:pb-32">
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
          <SectionMark n={5} label="Public code" />
          <div>
            <h2 className="dsp-lg max-w-3xl text-chalk">
              Open on GitHub.{" "}
              <span className="ghost">Not all of it is on the résumé.</span>
            </h2>
            <div className="mt-12 flex flex-col">
              {REPOS.map((repo) => (
                <RowLink
                  key={repo.name}
                  href={`${PROFILE.github}/${repo.name}`}
                  label={repo.name}
                  meta={repo.note || repo.lang}
                  external
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
