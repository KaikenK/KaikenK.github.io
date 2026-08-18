"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { LEGEND, type Signal } from "@/lib/content";
import { signalText } from "@/lib/signal";

/**
 * Scroll-triggered reveal. One motion idea, reused, rather than a different
 * animation per section.
 *
 * Deliberately not framer-motion's whileInView: under React 19 with the React
 * Compiler enabled it never fired here, which left every section on the site
 * stuck at opacity 0. Since this component gates the visibility of essentially
 * all page content, it fails open — anything unexpected (no IntersectionObserver,
 * reduced motion, no JS) shows the content rather than hiding it.
 */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  /** Lets the wrapper be an <li> inside a list, rather than wrapping list
   *  items in a <div> and producing invalid markup. */
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLElement>(null);

  // No React state here on purpose: the only thing that changes is two style
  // properties on one node, which is exactly the "update an external system"
  // case effects are for. Routing it through setState would re-render the whole
  // subtree on every reveal for no benefit.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reveal = () => {
      el.style.opacity = "1";
      el.style.transform = "none";
    };

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.style.transition = "none";
      reveal();
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        reveal();
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" }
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
        transform: `translateY(${y}px)`,
        transition: `opacity 0.7s var(--ease-out-vol) ${delay}s, transform 0.7s var(--ease-out-vol) ${delay}s`,
      }}
    >
      {children}
    </Tag>
  );
}


/** The legend chip. Same shape everywhere the classification appears. */
export function SignalTag({ signal }: { signal: Signal }) {
  return (
    <span className={`annot inline-flex items-center gap-1.5 ${signalText(signal)}`}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {LEGEND[signal].label}
    </span>
  );
}

export function TickRule({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`tickrule ${className}`} />;
}

/**
 * Section heading. The index number is only used where the content genuinely
 * is a sequence, so it is opt-in rather than automatic.
 */
export function SectionHead({
  eyebrow,
  title,
  note,
  index,
}: {
  eyebrow: string;
  title: string;
  note?: string;
  index?: string;
}) {
  return (
    <Reveal>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="annot flex items-center gap-3">
            {index ? <span className="text-signal">{index}</span> : null}
            <span>{eyebrow}</span>
          </div>
          <h2 className="d-lg mt-4 text-chalk">{title}</h2>
        </div>
        {note ? (
          <p className="max-w-sm text-sm leading-relaxed text-dim md:text-right">{note}</p>
        ) : null}
      </div>
    </Reveal>
  );
}
