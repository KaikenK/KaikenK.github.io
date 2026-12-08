"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * The structural vocabulary of the site.
 *
 * These are the devices that carry the character: a numbered gutter marker, a
 * hairline row-link, a repeating marquee, a screen bezel. Everything on every
 * page is built from these rather than from bespoke markup, which is what keeps
 * five pages reading as one document.
 */

/* --------------------------------------------------------------- reveal --- */

/**
 * Fails open: anything unexpected (no IntersectionObserver, reduced motion, no
 * JS) shows the content rather than hiding it. No React state — the only thing
 * that changes is two style properties on one node.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => {
      el.style.opacity = "1";
      el.style.transform = "none";
    };

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.style.transition = "none";
      show();
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        show();
        io.disconnect();
      },
      { rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement & HTMLLIElement>}
      data-reveal
      className={className}
      style={{
        opacity: 0,
        transform: "translateY(14px)",
        transition: `opacity 0.6s var(--ease-out) ${wave(delay)}s, transform 0.6s var(--ease-out) ${wave(delay)}s`,
      }}
    >
      {children}
    </Tag>
  );
}

/**
 * Callers pass evenly spaced delays (i * 0.05). Square-rooting them makes the
 * gaps shrink down the list, so a group arrives as a wave rather than on a
 * metronome, and item 8 never waits 8x as long as item 1.
 */
function wave(delay: number) {
  return delay <= 0 ? 0 : Math.round(Math.sqrt(delay) * 0.32 * 1000) / 1000;
}

/* ------------------------------------------------------------- marquee --- */

/**
 * Repeating strip with bullet separators. The children are duplicated once so
 * the track can translate -50% and loop without a visible seam.
 */
export function Marquee({
  items,
  className = "",
  slow = false,
  reverse = false,
  dot = "●",
}: {
  items: string[];
  className?: string;
  slow?: boolean;
  reverse?: boolean;
  dot?: string;
}) {
  const run = [...items, ...items];
  return (
    <div aria-hidden className={`flex overflow-hidden ${className}`}>
      <div
        className={`marquee-track ${slow ? "marquee-slow" : ""} ${
          reverse ? "marquee-rev" : ""
        }`}
      >
        {run.map((item, i) => (
          <span key={`${item}-${i}`} className="inline-flex items-center">
            <span className="px-5 opacity-40">{dot}</span>
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------- section mark --- */

/**
 * The gutter index: ● Nº003 / SYSTEMS. Numbered because the page really is a
 * sequence the reader walks in order.
 */
export function SectionMark({
  n,
  label,
  className = "",
}: {
  n: number;
  label: string;
  className?: string;
}) {
  return (
    <p className={`mono flex items-center gap-3 ${className}`}>
      <span aria-hidden className="text-blaze">
        ●
      </span>
      <span className="mark-n">Nº{String(n).padStart(3, "0")}</span>
      <span aria-hidden className="opacity-45">
        /
      </span>
      <span>{label}</span>
    </p>
  );
}

/** Inline dashed rule for mono blocks: V.02 ————— OPEN ————— // */
export function DashRule({ length = 18 }: { length?: number }) {
  return (
    <span aria-hidden className="opacity-35">
      {" "}
      {"—".repeat(length)}{" "}
    </span>
  );
}

/* ------------------------------------------------------------ row link --- */

export function RowLink({
  href,
  label,
  meta,
  external = false,
  className = "",
}: {
  href: string;
  label: string;
  meta?: string;
  external?: boolean;
  className?: string;
}) {
  const inner = (
    <>
      <span className="dsp-md">{label}</span>
      <span className="flex items-center gap-6">
        {meta ? <span className="mono hidden sm:inline">{meta}</span> : null}
        <span aria-hidden className="rowlink-arrow text-xl leading-none">
          ↗
        </span>
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={`rowlink ${className}`}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={`rowlink ${className}`}>
      {inner}
    </Link>
  );
}

/* --------------------------------------------------------------- bezel --- */

/** A small screen, the way a device is pictured in a manual. */
export function Bezel({
  children,
  caption,
  className = "",
}: {
  children: ReactNode;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="bezel">{children}</div>
      {caption ? <figcaption className="mono mt-3">{caption}</figcaption> : null}
    </figure>
  );
}

/* -------------------------------------------------------------- chrome --- */

/**
 * Liquid-metal treatment of the DM monogram, used as the hero centrepiece.
 * The mark is an alpha mask over a banded gradient; animating the gradient
 * position reads as light travelling across a metal surface. Nothing here
 * animates layout, so it stays off the main thread's critical path.
 */
export function ChromeMark({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`chrome-mark ${className}`}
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
  );
}
