import type { Metadata } from "next";

import { Bezel, Marquee, Reveal, RowLink, SectionMark } from "@/components/desk";
import { Readout, Ticker } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { PROFILE, PROJECTS, REPOS, STATUS_LABEL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Komplete, a Rust retrieval engine that reports how sure it is; Blokdle, a live daily puzzle game; Arbex, sentiment-aware forex arbitrage research. Plus public Go, Java and JavaScript work.",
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
          One finds files, one runs a game with real money moving through it,
          one reads markets. Each came down to the same problem: get data in,
          decide something useful about it, and be able to prove the decision
          was good.
        </p>
      </section>

      <Marquee
        items={PROJECTS.map((p) => p.name)}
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
                  <SectionMark n={i + 1} label={STATUS_LABEL[project.status]} />
                  <p className="mono mt-3">
                    {project.start} — {project.end}
                  </p>
                </div>

                <div className="min-w-0 max-w-2xl">
                  <h2 className="dsp-xl">{project.name}</h2>
                  <p className="mono mt-4">{project.tagline}</p>
                  <p className="lede mt-8">{project.blurb}</p>

                  {/* The signature: what the system actually prints, not a
                      description of it. */}
                  {project.readout ? (
                    <Bezel className="mt-10" caption={project.readout.caption}>
                      <Readout text={project.readout.text} />
                    </Bezel>
                  ) : null}

                  <ul className="mt-10 flex flex-col gap-3">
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
                        label={project.hrefLabel ?? "Read the source"}
                        meta={new URL(project.href).hostname.replace("www.", "")}
                        external
                      />
                    </div>
                  ) : null}
                </div>

                <dl className="flex flex-col gap-6">
                  <p className="mono">Measured</p>
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dd className="num text-4xl">
                        <Ticker value={metric.value} />
                      </dd>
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
          <SectionMark n={PROJECTS.length + 1} label="Also on GitHub" />
          <div>
            <h2 className="dsp-lg max-w-3xl text-chalk">
              Smaller systems.{" "}
              <span className="ghost">Each one is a single hard problem, all public.</span>
            </h2>
            <ul className="mt-12">
              {REPOS.map((repo, i) => (
                <Reveal
                  key={repo.name}
                  as="li"
                  delay={i * 0.04}
                  className="border-t border-seam last:border-b"
                >
                  <a
                    href={`${PROFILE.github}/${repo.name}`}
                    target="_blank"
                    rel="noreferrer"
                    className="repo-row group grid gap-3 py-8 md:grid-cols-[1fr_auto] md:gap-10"
                  >
                    <div className="max-w-2xl">
                      <p className="dsp-md text-chalk transition-colors group-hover:text-blaze">
                        {repo.name}
                      </p>
                      <p className="mono mt-2">{repo.note}</p>
                      <p className="mono-md mt-4">{repo.detail}</p>
                    </div>
                    <span className="mono flex items-start gap-4 md:justify-end">
                      <span>{repo.lang}</span>
                      <span aria-hidden className="rowlink-arrow text-xl leading-none text-chalk">
                        ↗
                      </span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
