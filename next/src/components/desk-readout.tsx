"use client";

import { useEffect, useState } from "react";

/**
 * A small terminal readout for the hero bezel.
 *
 * Every figure here is real and appears elsewhere on the site — this is a
 * different presentation of the same record, not invented telemetry. The
 * cycling highlight is the only thing that moves.
 */
const LINES = [
  { sys: "KOMPLETE", label: "Search", value: "31ms" },
  { sys: "KOMPLETE", label: "Memory cut", value: "8.7x" },
  { sys: "BLOKDLE", label: "Unique boards", value: "2312" },
  { sys: "ARBEX", label: "MT5 tick stream", value: "LIVE" },
  { sys: "IMC", label: "Rank", value: "1786/12600" },
  { sys: "PES", label: "CGPA", value: "8.84" },
];

export function DeskReadout() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % LINES.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="bg-[#0c0c0e] p-3">
      <p className="mono mb-2 flex items-center gap-2">
        <span aria-hidden className="size-1 rounded-full bg-live" />
        DESK / RECORD
      </p>
      <ul className="flex flex-col gap-1">
        {LINES.map((line, i) => (
          <li
            key={`${line.sys}-${line.label}`}
            className={`mono flex items-baseline justify-between gap-3 text-[0.625rem] transition-colors duration-500 ${
              i === active ? "text-blaze" : "text-dim"
            }`}
          >
            <span className="truncate">
              {line.sys} <span className="opacity-90">{line.label}</span>
            </span>
            <span className="shrink-0 tabular-nums">{line.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
