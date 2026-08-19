import { Marquee, RowLink } from "@/components/desk";
import { NAV, PROFILE } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-seam">
      <Marquee
        items={["Open to opportunities", "Bangalore, IN", "Low-latency systems"]}
        className="dsp-lg border-b border-seam py-4 text-chalk"
        slow
      />

      <div className="shell grid gap-12 py-16 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="mono">Sign-off</p>
          <p className="dsp-lg mt-5 max-w-lg text-chalk">
            The desk is open. <span className="ghost">Send something worth reading.</span>
          </p>
          <a
            href={`mailto:${PROFILE.email}`}
            className="dsp-md mt-8 inline-block text-blaze underline decoration-1 underline-offset-8"
          >
            {PROFILE.email}
          </a>
        </div>

        <nav aria-label="Footer" className="flex flex-col">
          {NAV.map((item) => (
            <RowLink key={item.href} href={item.href} label={item.label} />
          ))}
          <RowLink href={PROFILE.github} label="GitHub" meta={PROFILE.githubHandle} external />
          <RowLink
            href={PROFILE.linkedin}
            label="LinkedIn"
            meta={PROFILE.linkedinHandle}
            external
          />
          <RowLink href={PROFILE.resume} label="Résumé" meta="PDF" external />
        </nav>
      </div>

      <div className="shell flex flex-wrap items-center justify-between gap-3 border-t border-seam py-6">
        <p className="mono">
          © {new Date().getFullYear()} Dhruv Menon · {PROFILE.location}
        </p>
        <p className="mono flex items-center gap-2">
          <span aria-hidden className="size-1.5 rounded-full bg-live" />
          Available for work
        </p>
      </div>
    </footer>
  );
}
