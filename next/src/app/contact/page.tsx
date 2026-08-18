import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { Reveal, TickRule } from "@/components/primitives";
import { PROFILE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with Dhruv Menon — ${PROFILE.email}, based in ${PROFILE.location}.`,
};

const CHANNELS = [
  { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}`, accent: "hover:text-signal" },
  { label: "Phone", value: PROFILE.phone, href: `tel:${PROFILE.phoneHref}`, accent: "hover:text-signal" },
  { label: "LinkedIn", value: PROFILE.linkedinHandle, href: PROFILE.linkedin, accent: "hover:text-price" },
  { label: "GitHub", value: PROFILE.githubHandle, href: PROFILE.github, accent: "hover:text-price" },
];

export default function Contact() {
  return (
    <>
      <section className="shell pb-14 pt-36">
        <Reveal>
          <p className="annot text-signal">Contact</p>
          <h1 className="d-lg mt-5 max-w-4xl text-chalk">
            Tell me what you are building.
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-dim">
            I read everything that comes in. If it is about low-latency systems, exchange
            connectivity or anything at the seam between markets and machine learning,
            you will hear back quickly.
          </p>
        </Reveal>
      </section>

      <div className="shell">
        <TickRule />
      </div>

      <section className="shell grid gap-16 py-16 lg:grid-cols-[1fr_22rem] lg:gap-24">
        <Reveal>
          <h2 className="annot mb-8">Send a message</h2>
          <ContactForm />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="annot mb-8">Direct</h2>
          <ul className="divide-y divide-seam/60 border-y border-seam/60">
            {CHANNELS.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                  className={`group flex items-baseline justify-between gap-4 py-5 transition-colors ${channel.accent}`}
                >
                  <span className="annot">{channel.label}</span>
                  <span className="num text-sm text-chalk transition-colors group-hover:text-inherit">
                    {channel.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10 border border-seam/70 bg-haze/40 p-6">
            <p className="annot">Based in</p>
            <p className="d-sm mt-3 text-chalk">Bangalore, India</p>
            <p className="annot mt-2">UTC +5:30</p>
          </div>

          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noreferrer"
            className="btn btn-edge mt-6 w-full justify-center"
          >
            Résumé ↗
          </a>
        </Reveal>
      </section>
    </>
  );
}
