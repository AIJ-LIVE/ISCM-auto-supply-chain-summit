"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { EVENT } from "@/lib/content";

const MIN_SHOW = 2300; // long enough for the photos and title to land and be read
const MAX_WAIT = 4800; // never hold the visitor longer than this on a slow load
const EXIT_MS = 1300; // curtain + trailing layer
const PHOTOS = ["/img/intro/edition4-3.jpg", "/img/intro/edition4-2.jpg", "/img/intro/edition4-4.jpg", "/img/intro/edition4-1.jpg", "/img/intro/edition4-5.jpg"];

// Minimal dark intro: five photos from the last edition rise in one after
// another, then the summit name in white. Once the page has loaded (or MAX_WAIT
// passes) the dark panel lifts away to reveal the hero. It is server-rendered
// visible so the hero never flashes first, and a CSS failsafe hides it after
// 6.5s even if this script never runs.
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
          <div className="intro-photos">
            {PHOTOS.map((src, i) => (
              <span key={src} className="intro-photo" style={{ animationDelay: `${0.1 + i * 0.14}s` }}>
                <Image src={src} alt="" width={360} height={450} sizes="150px" priority />
              </span>
            ))}
          </div>
          <p className="intro-title">Auto Supply Chain Summit {EVENT.year}</p>
          <p className="intro-date">{EVENT.date}</p>
        </div>
      </div>
    </div>
  );
}
