"use client";

import { useEffect, useRef } from "react";

/**
 * The sentiment field — the page's signature element.
 *
 * Two series drawn over each other: PRICE in cyan and SENTIMENT in magenta.
 * The band between them is the spread, and where they cross the field marks the
 * crossing in lime. That is the Arbex thesis (price alone is an incomplete
 * signal) rendered as the page's own background rather than described in prose.
 *
 * Both series are deterministic fractal noise, not random walks — seeded so the
 * shape is designed and identical on every load, with price carrying more
 * high-frequency detail than sentiment because that is how the two actually
 * behave.
 */

const PRICE = "#00e5ff";
const SENTIMENT = "#ff2d9b";
const EDGE = "#c6ff3d";

/** mulberry32 — small, fast, and repeatable across reloads. */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function lattice(seed: number, n = 512) {
  const r = rng(seed);
  return Array.from({ length: n }, () => r() * 2 - 1);
}

function valueNoise(t: number, table: number[]) {
  const n = table.length;
  const i = Math.floor(t);
  const f = t - i;
  const a = table[((i % n) + n) % n];
  const b = table[(((i + 1) % n) + n) % n];
  const u = f * f * (3 - 2 * f);
  return a + (b - a) * u;
}

function fbm(t: number, table: number[], octaves: number) {
  let sum = 0;
  let amp = 1;
  let freq = 1;
  let norm = 0;
  for (let o = 0; o < octaves; o++) {
    sum += amp * valueNoise(t * freq, table);
    norm += amp;
    amp *= 0.5;
    freq *= 2;
  }
  return sum / norm;
}

type Props = {
  className?: string;
  /** 0-1. Scales line and fill alpha so the field can sit behind text safely. */
  intensity?: number;
};

export function SentimentField({ className, intensity = 1 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const priceTable = lattice(20250801);
    const sentTable = lattice(19940517);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let phase = 0;
    let last = performance.now();
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      const step = 3;
      const mid = h * 0.5;
      // Amplitude tapers toward the edges so the field reads as a window onto a
      // longer series rather than a shape that stops.
      const amp = Math.min(h * 0.3, 190);

      const xs: number[] = [];
      const price: number[] = [];
      const sent: number[] = [];

      for (let x = -step; x <= w + step; x += step) {
        const t = x / 190 + phase;
        // Price: more octaves, so it carries the fine structure of tick data.
        const p = fbm(t, priceTable, 5);
        // Sentiment: fewer octaves and a slower clock — mood moves less often.
        const s = fbm(t * 0.55 + 40, sentTable, 3);
        const taper = Math.sin((Math.PI * Math.min(Math.max(x / w, 0), 1)) ** 0.85);
        xs.push(x);
        price.push(mid - p * amp * (0.55 + 0.45 * taper));
        sent.push(mid - s * amp * 0.85 * (0.55 + 0.45 * taper));
      }

      // The spread: the gap between the two signals is the thing being traded,
      // so it gets filled rather than left as empty space.
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "rgba(0,229,255,0.10)");
      grad.addColorStop(0.5, "rgba(255,45,155,0.16)");
      grad.addColorStop(1, "rgba(0,229,255,0.10)");
      ctx.globalAlpha = intensity;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(xs[0], price[0]);
      for (let i = 1; i < xs.length; i++) ctx.lineTo(xs[i], price[i]);
      for (let i = xs.length - 1; i >= 0; i--) ctx.lineTo(xs[i], sent[i]);
      ctx.closePath();
      ctx.fill();

      const stroke = (series: number[], color: string, width: number, alpha: number) => {
        ctx.globalAlpha = alpha * intensity;
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(xs[0], series[0]);
        for (let i = 1; i < xs.length; i++) ctx.lineTo(xs[i], series[i]);
        ctx.stroke();
      };

      // A wide, low-alpha pass under each line does the glow without the cost
      // of a canvas shadow blur on every frame.
      stroke(price, PRICE, 7, 0.1);
      stroke(price, PRICE, 1.5, 0.85);
      stroke(sent, SENTIMENT, 9, 0.12);
      stroke(sent, SENTIMENT, 2, 0.9);

      // Crossings — the moments the whole thesis is about.
      ctx.globalAlpha = intensity;
      for (let i = 1; i < xs.length; i++) {
        const prev = price[i - 1] - sent[i - 1];
        const curr = price[i] - sent[i];
        if (prev === 0 || Math.sign(prev) === Math.sign(curr)) continue;
        const f = prev / (prev - curr);
        const cx = xs[i - 1] + (xs[i] - xs[i - 1]) * f;
        const cy = price[i - 1] + (price[i] - price[i - 1]) * f;

        ctx.strokeStyle = EDGE;
        ctx.globalAlpha = 0.28 * intensity;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 26);
        ctx.lineTo(cx, cy + 26);
        ctx.stroke();

        ctx.globalAlpha = 0.95 * intensity;
        ctx.fillStyle = EDGE;
        ctx.beginPath();
        ctx.arc(cx, cy, 2.75, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      phase += dt * 0.075;
      draw();
      raf = requestAnimationFrame(frame);
    };

    resize();

    if (reduce) {
      // One composed frame, no loop: the field still communicates, it just
      // stops moving.
      draw();
    } else {
      raf = requestAnimationFrame(frame);
    }

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);

    // Stop burning frames once the field scrolls out of view.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduce) return;
        if (entry.isIntersecting && !visible) {
          visible = true;
          last = performance.now();
          raf = requestAnimationFrame(frame);
        } else if (!entry.isIntersecting && visible) {
          visible = false;
          cancelAnimationFrame(raf);
        }
      },
      { rootMargin: "120px" }
    );
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [intensity]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
