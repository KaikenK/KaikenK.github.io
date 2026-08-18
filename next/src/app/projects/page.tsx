import type { Metadata } from "next";
import Link from "next/link";

import { Reveal, SignalTag, TickRule } from "@/components/primitives";
import { signalBorder, signalText } from "@/lib/signal";
import { PROFILE, PROJECTS, REPOS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Arbex, a cross-exchange crypto arbitrage system, and an AI lecture summarizer — what each one does and what it measured.",
};

export default function Projects() {
  return (
    <>
      <section className="shell pb-16 pt-36">
        <Reveal>
          <p className="annot text-signal">Work</p>
          <h1 className="d-lg mt-5 max-w-4xl text-chalk">
            Three systems, each built to answer a question with a number.
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-dim">
            Two of these trade, one of them reads. All three came down to the same
            problem: get data in, decide something useful about it, and be able to prove
            the decision was good.
          </p>
        </Reveal>
      </section>

      <div className="shell">
        <TickRule />
      </div>

      {/* Numbered because the reader is walking a list of three, and the number
          gives them a position in it. */}
      <section className="shell">
        <ol>
          {PROJECTS.map((project, i) => (
            <li key={project.name}>
              <Reveal>
                <article
                  className={`grid gap-10 border-l-2 py-16 pl-6 md:grid-cols-[1fr_20rem] md:pl-10 ${signalBorder(
                    project.signal
                  )}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                      <span className={`num text-sm ${signalText(project.signal)}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <SignalTag signal={project.signal} />
                      <span className="annot">
                        {project.start} — {project.end}
                      </span>
                      <span
                        className={`annot ${
                          project.status === "ongoing" ? "text-edge" : "text-faint"
                        }`}
                      >
                        {project.status === "ongoing" ? "● Ongoing" : "○ Shipped"}
                      </span>
                    </div>

                    <h2 className="d-lg mt-6 text-chalk">{project.name}</h2>
                    <p className={`annot mt-3 ${signalText(project.signal)}`}>
                      {project.tagline}
                    </p>

                    <p className="mt-7 max-w-2xl text-base leading-relaxed text-chalk">
                      {project.blurb}
                    </p>

                    <ul className="mt-7 max-w-2xl space-y-2.5">
                      {project.points.map((point) => (
                        <li
                          key={point}
                          className="text-sm leading-relaxed text-dim before:mr-3 before:text-faint before:content-['—']"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>

                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-edge mt-9"
                      >
                        Read the source ↗
                      </a>
                    ) : null}
                  </div>

                  <aside className="space-y-8">
                    <div>
                      <p className="annot">Measured</p>
                      <dl className="mt-4 space-y-4">
                        {project.metrics.map((metric) => (
                          <div key={metric.label}>
                            <dd
                              className={`num text-3xl ${signalText(project.signal)}`}
                            >
                              {metric.value}
                            </dd>
                            <dt className="annot mt-1">{metric.label}</dt>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div>
                      <p className="annot">Built with</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="border border-seam/70 px-2.5 py-1.5 text-xs text-dim"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </aside>
                </article>
              </Reveal>
              {i < PROJECTS.length - 1 ? <TickRule /> : null}
            </li>
          ))}
        </ol>
      </section>

      <section className="shell py-24" aria-labelledby="repos-heading">
        <Reveal>
          <h2 id="repos-heading" className="d-md text-chalk">
            Also on GitHub
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-dim">
            Smaller things, side experiments and coursework — public and readable.
          </p>
        </Reveal>

        <ul className="mt-10 divide-y divide-seam/60 border-y border-seam/60">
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

      <section className="shell pb-24">
        <Reveal>
          <div className="border border-seam/70 bg-haze/40 p-8 md:p-14">
            <p className="annot text-edge">Next</p>
            <p className="d-md mt-5 max-w-2xl text-chalk">
              Want the detail behind any of these?
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Ask me about it
              </Link>
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="btn btn-edge"
              >
                Résumé ↗
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
