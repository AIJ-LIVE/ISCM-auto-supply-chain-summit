"use client";

import { useEffect, useState } from "react";
import { EVENT } from "@/lib/content";

const MIN_SHOW = 1800; // long enough for the title to land and be read
const MAX_WAIT = 4500; // never hold the visitor longer than this on a slow load
const EXIT_MS = 1300; // curtain + trailing layer

// Full-screen blue intro. It is server-rendered visible so the hero never
// flashes first; once the page has loaded (or MAX_WAIT passes) the blue lifts
// away with a lighter layer trailing just behind it, revealing the hero.
// A CSS failsafe hides it after 6s even if this script never runs.
export default function IntroLoader() {
  const [phase, setPhase] = useState<"in" | "out" | "done">("in");

  useEffect(() => {
    const started = performance.now();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      const wait = reduce ? 300 : Math.max(0, MIN_SHOW - (performance.now() - started));
      timers.push(
        window.setTimeout(() => {
          setPhase("out");
          timers.push(window.setTimeout(() => setPhase("done"), reduce ? 400 : EXIT_MS));
        }, wait),
      );
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    timers.push(window.setTimeout(finish, MAX_WAIT));

    return () => {
      window.removeEventListener("load", finish);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div className={`intro ${phase === "out" ? "is-out" : ""}`} aria-hidden="true">
      <div className="intro-layer intro-back" />
      <div className="intro-layer intro-front">
        <div className="intro-inner">
          <p className="intro-title">
            Auto Supply Chain Summit {EVENT.year}
          </p>
          <p className="intro-date">{EVENT.date}</p>
          <span className="intro-line" />
        </div>
      </div>
    </div>
  );
}
