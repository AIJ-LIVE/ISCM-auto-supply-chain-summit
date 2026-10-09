"use client";

import { useEffect, useState } from "react";

type Parts = { d: number; h: number; m: number; s: number } | null;

function diff(target: number): Parts {
  const ms = Math.max(0, target - Date.now());
  const total = Math.floor(ms / 1000);
  return {
    d: Math.floor(total / 86400),
    h: Math.floor((total % 86400) / 3600),
    m: Math.floor((total % 3600) / 60),
    s: total % 60,
  };
}

export default function Countdown({ target }: { target: string }) {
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

  const cells: [string, number | null][] = [
    ["Days", parts?.d ?? null],
    ["Hours", parts?.h ?? null],
    ["Min", parts?.m ?? null],
    ["Sec", parts?.s ?? null],
  ];

  const live = parts !== null && parts.d + parts.h + parts.m + parts.s === 0;

  return (
    <div className="flex flex-col items-center gap-4" aria-live="polite" aria-label="Countdown to the Auto Supply Chain Summit 2027">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-magenta opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-magenta" />
        </span>
        <span className="eyebrow">{live ? "Happening now" : "Summit begins in"}</span>
      </div>

      <div className="flex items-stretch gap-2 md:gap-3">
        {cells.map(([label, value], i) => (
          <div key={label} className="flex items-center gap-2 md:gap-3">
            <div className="count-tile flex w-[68px] flex-col items-center justify-center rounded-2xl px-2 py-3 sm:w-[84px] md:w-[104px] md:py-4">
              <div className="font-display tabular text-[1.9rem] leading-none font-semibold text-ink sm:text-[2.4rem] md:text-[3rem]">
                {value === null ? <span className="opacity-30">––</span> : String(value).padStart(2, "0")}
              </div>
              <div className="mt-2 text-[10px] font-medium uppercase tracking-[0.18em] text-muted md:text-[11px]">{label}</div>
            </div>
            {i < cells.length - 1 ? (
              <span className="font-display -mt-4 text-xl leading-none text-muted/60 md:text-2xl" aria-hidden>
                :
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
