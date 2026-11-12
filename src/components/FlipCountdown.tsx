"use client";

import { useEffect, useState } from "react";

type Parts = { d: number; h: number; m: number; s: number } | null;

function diff(target: number): Parts {
  const total = Math.floor(Math.max(0, target - Date.now()) / 1000);
  return {
    d: Math.floor(total / 86400),
    h: Math.floor((total % 86400) / 3600),
    m: Math.floor((total % 3600) / 60),
    s: total % 60,
  };
}

// One split-flap card. The counter only ever counts down, so the value it is
// flipping away from is always value + 1 (wrapping at `mod`); keying the two
// animated halves on the value restarts the flip each time the number changes.
function FlipUnit({ value, mod, digits, label }: { value: number | null; mod?: number; digits: number; label: string }) {
  const fmt = (n: number) => String(n).padStart(digits, "0");
  const cur = value === null ? "-".repeat(digits) : fmt(value);
  const prev = value === null ? cur : fmt(mod ? (value + 1) % mod : value + 1);

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className={`flip-card ${digits === 3 ? "flip-card-wide" : ""}`} aria-hidden>
        <div className="flip-half flip-top">
          <span>{cur}</span>
        </div>
        <div className="flip-half flip-bottom">
          <span>{prev}</span>
        </div>
        {value !== null ? (
          <>
            <div key={`t${cur}`} className="flip-half flip-top flip-anim-top">
              <span>{prev}</span>
            </div>
            <div key={`b${cur}`} className="flip-half flip-bottom flip-anim-bottom">
              <span>{cur}</span>
            </div>
          </>
        ) : null}
      </div>
      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-2 md:text-[11px]">{label}</span>
    </div>
  );
}

export default function FlipCountdown({
  target,
  compact = false,
  align = "center",
}: {
  target: string;
  compact?: boolean;
  align?: "center" | "start";
}) {
  const [parts, setParts] = useState<Parts>(null);

  useEffect(() => {
    const t = new Date(target).getTime();
    const tick = () => setParts(diff(t));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [target]);

  const label = parts ? `${parts.d} days, ${parts.h} hours, ${parts.m} minutes to go` : "Countdown to the summit";

  return (
    <div
      className={`flex items-start gap-2.5 sm:gap-4 ${align === "start" ? "justify-start" : "justify-center"} ${compact ? "flip-compact" : ""}`}
      role="timer"
      aria-label={label}
    >
      <FlipUnit value={parts?.d ?? null} digits={3} label="Days" />
      <FlipUnit value={parts?.h ?? null} mod={24} digits={2} label="Hours" />
      <FlipUnit value={parts?.m ?? null} mod={60} digits={2} label="Minutes" />
      <FlipUnit value={parts?.s ?? null} mod={60} digits={2} label="Seconds" />
    </div>
  );
}
