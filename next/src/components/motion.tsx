"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * Motion that is native to the subject: a terminal printing its output, and a
 * figure ticking onto a price board. Both play once, the first time they come
 * into view, and both fail open — with no JS, no IntersectionObserver or
 * reduced motion, the content is simply there.
 *
 * The element is "armed" (hidden) only after JS has run, then set "live" when
 * it scrolls in. CSS in globals.css does the rest; React never re-renders.
 */
function useArmOnView<T extends HTMLElement>(threshold = 0.35) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    // Already on screen at load: play without arming first, so nothing that
    // was visible ever blinks out.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.dataset.motion = "live";
      return;
    }

    el.dataset.motion = "armed";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.motion = "live";
        io.disconnect();
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return ref;
}

/* -------------------------------------------------------------- readout --- */

/** Line delay in ms. Mostly steady, with small deterministic hitches, the
 *  way real stdout arrives in bursts rather than on a metronome. */
function lineDelay(i: number) {
  return i * 26 + ((i * 37) % 5) * 7;
}

export function Readout({ text }: { text: string }) {
  const ref = useArmOnView<HTMLPreElement>(0.3);
  const lines = text.split("\n");
  const done = lineDelay(lines.length);

  return (
    <pre ref={ref} className="readout" tabIndex={0}>
      {lines.map((line, i) => (
        <span
          key={i}
          className="readout-line"
          style={{ "--d": `${lineDelay(i)}ms` } as CSSProperties}
        >
          {line || " "}
        </span>
      ))}
      <span
        aria-hidden
        className="readout-cursor"
        style={{ "--d": `${done + 120}ms` } as CSSProperties}
      />
    </pre>
  );
}

/* --------------------------------------------------------------- ticker --- */

/**
 * A figure that ticks into place character by character, like a quote board
 * updating. Screen readers get the plain value once.
 */
export function Ticker({ value, className = "" }: { value: string; className?: string }) {
  const ref = useArmOnView<HTMLSpanElement>(0.6);
  const chars = Array.from(value);

  return (
    <span ref={ref} className={`ticker ${className}`}>
      <span className="sr-only">{value}</span>
      {chars.map((ch, i) => (
        <span key={i} aria-hidden className="ticker-cell">
          <span
            className="ticker-glyph"
            // Gaps shrink as the figure resolves: first digit lands, the rest
            // follow faster.
            style={{ "--d": `${Math.round(Math.sqrt(i) * 55)}ms` } as CSSProperties}
          >
            {ch === " " ? " " : ch}
          </span>
        </span>
      ))}
    </span>
  );
}
