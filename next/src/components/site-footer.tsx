import Link from "next/link";

import { NAV, PROFILE } from "@/lib/content";
import { TickRule } from "@/components/primitives";

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-seam/60 bg-haze/40">
      <div className="shell py-16">
        <TickRule className="mb-12" />

        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="d-md text-chalk">
              Dhruv
              <br />
              Menon
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-dim">
              {PROFILE.role}. Based in {PROFILE.location}.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="annot">Pages</p>
            <ul className="mt-3 space-y-0.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1.5 text-sm text-dim transition-colors hover:text-chalk"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="annot">Channels</p>
            <ul className="mt-3 space-y-0.5">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-block py-1.5 text-sm text-dim transition-colors hover:text-signal"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block py-1.5 text-sm text-dim transition-colors hover:text-signal"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block py-1.5 text-sm text-dim transition-colors hover:text-signal"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block py-1.5 text-sm text-dim transition-colors hover:text-edge"
                >
                  Résumé ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-seam/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="annot">
            © {new Date().getFullYear()} Dhruv Menon · {PROFILE.location}
          </p>
          <p className="annot">
            <span className="text-price">Price</span>
            <span className="text-faint"> × </span>
            <span className="text-signal">Sentiment</span>
            <span className="text-faint"> → </span>
            <span className="text-edge">Edge</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
