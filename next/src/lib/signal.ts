import type { Signal } from "@/lib/content";

/**
 * Class lookups for the price / sentiment / edge legend.
 *
 * These live outside the client component module on purpose: server components
 * render most of the pages, and a plain function exported from a "use client"
 * file cannot be called from the server.
 */

const SIGNAL_TEXT: Record<Signal, string> = {
  price: "text-price",
  signal: "text-signal",
  edge: "text-edge",
  base: "text-dim",
};

const SIGNAL_BORDER: Record<Signal, string> = {
  price: "border-price/45",
  signal: "border-signal/45",
  edge: "border-edge/45",
  base: "border-seam",
};

export function signalText(signal: Signal) {
  return SIGNAL_TEXT[signal];
}

export function signalBorder(signal: Signal) {
  return SIGNAL_BORDER[signal];
}
