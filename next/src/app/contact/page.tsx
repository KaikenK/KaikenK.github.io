import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { DashRule, Marquee, RowLink, SectionMark } from "@/components/desk";
import { PROFILE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with Dhruv Menon — ${PROFILE.email}, based in ${PROFILE.location}.`,
};

export default function Contact() {
  return (
    <>
      <section className="shell pb-16 pt-28 lg:pt-36">
        <p className="mono">Nº000 / Contact</p>
        <h1 className="dsp-xl mt-8 max-w-5xl text-chalk">
          Tell me what <span className="ghost">you are building.</span>
        </h1>
        <p className="mono-md mt-10 max-w-2xl uppercase leading-relaxed">
          V.03
          <DashRule length={12} />
          Reply within a day
          <DashRule length={12} />
          {"//"}
        </p>
      </section>

      <Marquee
        items={["Open to opportunities", "Bangalore, IN", "UTC +5:30"]}
        className="dsp-lg border-y border-seam py-3 text-dim"
        slow
      />

      <section className="shell grid gap-16 py-24 lg:grid-cols-[16rem_1fr_20rem] lg:py-32">
        <SectionMark n={1} label="Send" />

        <div className="max-w-xl">
          <p className="lede text-dim">
            I read everything that comes in. If it is about low-latency systems,
            exchange connectivity or anything at the seam between markets and
            machine learning, you will hear back quickly.
          </p>
          <div className="mt-12">
            <ContactForm />
          </div>
        </div>

        <div>
          <p className="mono">Direct</p>
          <div className="mt-6 flex flex-col">
            <RowLink href={`mailto:${PROFILE.email}`} label="Email" external />
            <RowLink href={`tel:${PROFILE.phoneHref}`} label="Phone" external />
            <RowLink href={PROFILE.linkedin} label="LinkedIn" external />
            <RowLink href={PROFILE.github} label="GitHub" external />
            <RowLink href={PROFILE.resume} label="Résumé" external />
          </div>

          <dl className="mt-12 flex flex-col gap-6 border-t border-seam pt-8">
            <div>
              <dt className="mono">Email</dt>
              <dd className="num mt-2 text-sm text-chalk">{PROFILE.email}</dd>
            </div>
            <div>
              <dt className="mono">Phone</dt>
              <dd className="num mt-2 text-sm text-chalk">{PROFILE.phone}</dd>
            </div>
            <div>
              <dt className="mono">Based in</dt>
              <dd className="num mt-2 text-sm text-chalk">
                {PROFILE.location} · UTC +5:30
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
