"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";

import { NAV, PROFILE } from "@/lib/content";
import { ChromeMark } from "@/components/desk";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

/** IST wall clock — the one live figure on the page, and a desk detail. */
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

  // Only after mount — the server cannot know the reader's clock, and a
  // mismatch here is a hydration error.
  if (!now) return <span className="mono hidden w-24 xl:inline" />;
  return <span className="mono hidden w-24 text-right tabular-nums xl:inline">{now} IST</span>;
}

export function SiteNav() {
  const pathname = usePathname();
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[95] transition-colors duration-500 ${
        lifted ? "bg-ink/80 backdrop-blur-md" : ""
      }`}
    >
      <div className="shell flex h-14 items-center justify-between gap-6">
        <Link href="/" className="mono py-2.5 text-chalk">
          DHRUV MENON<span className="ml-2 opacity-45">/ DESK</span>
        </Link>

        {/* Centred chrome mark, the way a masthead device sits above the fold. */}
        <Link
          href="/"
          aria-label="Home"
          className="absolute left-1/2 hidden -translate-x-1/2 md:block"
        >
          <ChromeMark className="size-9" />
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`mono px-1 py-2.5 transition-colors duration-300 hover:text-blaze ${
                isActive(item.href) ? "text-chalk" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}

          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noreferrer"
            className="mono flex items-center gap-2 py-2.5 text-chalk transition-colors duration-300 hover:text-blaze"
          >
            Résumé
            <span aria-hidden className="size-1.5 rounded-full bg-live" />
          </a>

          <DeskClock />
        </div>

        <Sheet>
          <SheetTrigger
            aria-label="Open menu"
            className="flex size-9 items-center justify-center border border-seam text-chalk md:hidden"
          >
            <Menu className="size-4" aria-hidden />
          </SheetTrigger>
          <SheetContent side="right" className="w-72 border-seam bg-ink">
            <SheetTitle className="mono px-6 pt-6 text-chalk">Index</SheetTitle>
            <nav className="mt-8 flex flex-col">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`dsp-md border-t border-seam px-6 py-4 ${
                    isActive(item.href) ? "text-blaze" : "text-chalk"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="dsp-md border-y border-seam px-6 py-4 text-chalk"
              >
                Résumé ↗
              </a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
