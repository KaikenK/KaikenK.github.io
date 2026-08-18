"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";

import { NAV, PROFILE } from "@/lib/content";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

/** IST wall clock. A desk detail, and the one number on the page that is live. */
function DeskClock() {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () =>
      setNow(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Rendered only after mount — the server has no idea what time it is on the
  // reader's clock, and a mismatch here is a hydration error.
  if (!now) return <span className="annot hidden w-[8.5rem] lg:inline" />;

  return (
    <span className="annot hidden w-[8.5rem] text-right tabular-nums lg:inline">
      IST {now}
    </span>
  );
}

function Monogram() {
  return (
    <Link
      href="/"
      aria-label={`${PROFILE.name} — home`}
      className="group flex items-center gap-3"
    >
      <span
        aria-hidden
        className="size-8 bg-chalk transition-colors duration-300 group-hover:bg-signal"
        style={{
          maskImage: "url(/logo-mask.png)",
          WebkitMaskImage: "url(/logo-mask.png)",
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        }}
      />
      <span className="annot annot-bright hidden sm:inline">Dhruv Menon</span>
    </Link>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        lifted ? "border-b border-seam/60 bg-void/85 backdrop-blur-xl" : ""
      }`}
    >
      <nav className="shell flex h-16 items-center justify-between gap-6">
        <Monogram />

        <div className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`annot relative py-3 transition-colors duration-200 ${
                  active ? "text-chalk" : "hover:text-dim"
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-signal"
                  />
                ) : null}
              </Link>
            );
          })}

          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noreferrer"
            className="annot border border-seam px-3 py-2 text-chalk transition-colors duration-200 hover:border-edge hover:text-edge"
          >
            Résumé ↗
          </a>

          <DeskClock />
        </div>

        <Sheet>
          <SheetTrigger
            aria-label="Open menu"
            className="flex size-10 items-center justify-center border border-seam text-chalk md:hidden"
          >
            <Menu className="size-4" aria-hidden />
          </SheetTrigger>
          <SheetContent side="right" className="w-72 border-seam bg-void">
            <SheetTitle className="annot annot-bright px-6 pt-6">Navigate</SheetTitle>
            <div className="mt-8 flex flex-col">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`d-sm border-t border-seam/60 px-6 py-4 ${
                    isActive(item.href) ? "text-signal" : "text-chalk"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="d-sm border-y border-seam/60 px-6 py-4 text-edge"
              >
                Résumé ↗
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
