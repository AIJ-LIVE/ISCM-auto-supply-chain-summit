"use client";

import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/content";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setN(Math.round(value * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular">
      {n.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export default function Stats({ caption }: { caption?: string }) {
  return (
    <section id="stats" className="container-x py-10 md:py-16">
      {caption ? <p className="mb-4 text-[13px] font-medium text-muted">{caption}</p> : null}
      <ul className="grid grid-cols-3 gap-px overflow-hidden rounded-3xl border border-line bg-line">
        {STATS.map((s) => (
          <li key={s.label} className="bg-surface px-4 py-6 sm:px-5 md:px-7 md:py-8">
            <div className="font-display text-[1.6rem] leading-none font-semibold text-ink sm:text-[2rem] md:text-[2.5rem]">
              <CountUp value={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-2 text-[13px] text-muted">{s.label}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
