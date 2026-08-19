import type { Metadata } from "next";

import { Marquee, Reveal, RowLink, SectionMark } from "@/components/desk";
import { Badge } from "@/components/ui/badge";
import { PROFILE, PROJECTS, REPOS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Arbex, a cross-exchange crypto arbitrage system, and an AI lecture summarizer — what each one does and what it measured.",
};

export default function Projects() {
  return (
    <>
      <section className="shell pb-16 pt-28 lg:pt-36">
        <p className="mono">Nº000 / Work</p>
        <h1 className="dsp-xl mt-8 max-w-5xl text-chalk">
          Three systems, each built to{" "}
          <span className="ghost">answer a question with a number.</span>
        </h1>
        <p className="lede mt-10 max-w-2xl text-dim">
          Two of these trade, one of them reads. All three came down to the same
          problem: get data in, decide something useful about it, and be able to
          prove the decision was good.
        </p>
      </section>

      <Marquee
        items={["Arbex", "Crypto arbitrage", "Lecture summarizer"]}
        className="dsp-lg border-y border-seam py-3 text-dim"
      />

      {/* Alternating grounds so each system gets its own room rather than
          reading as three cards in a row. */}
      <ol>
        {PROJECTS.map((project, i) => {
          const deep = i % 2 === 1;
          return (
            <li key={project.name} className={deep ? "on-deep bg-deep" : ""}>
              <Reveal className="shell grid gap-10 py-24 lg:grid-cols-[16rem_1fr_16rem] lg:py-32">
                <div>
                  <SectionMark n={i + 1} label={project.status === "ongoing" ? "Ongoing" : "Shipped"} />
                  <p className="mono mt-3">
                    {project.start} — {project.end}
                  </p>
                </div>

                <div className="max-w-2xl">
                  <h2 className="dsp-xl">{project.name}</h2>
                  <p className="mono mt-4">{project.tagline}</p>
                  <p className="lede mt-8">{project.blurb}</p>

                  <ul className="mt-10 flex flex-col gap-2">
                    {project.points.map((point) => (
                      <li key={point} className="mono-md">
                        {point}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-8 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li key={tech}>
                        <Badge variant="code">{tech}</Badge>
                      </li>
                    ))}
                  </ul>

                  {project.href ? (
                    <div className="mt-10 flex flex-col">
                      <RowLink
                        href={project.href}
                        label="Read the source"
                        meta="GitHub"
                        external
                      />
                    </div>
                  ) : null}
                </div>

                <dl className="flex flex-col gap-6">
                  <p className="mono">Measured</p>
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dd className="num text-4xl">{metric.value}</dd>
                      <dt className="mono mt-1">{metric.label}</dt>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <section className="shell py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
          <SectionMark n={4} label="Also on GitHub" />
          <div>
            <h2 className="dsp-lg max-w-3xl text-chalk">
              Smaller things.{" "}
              <span className="ghost">Side experiments and coursework, all public.</span>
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
