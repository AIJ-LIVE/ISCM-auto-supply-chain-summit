"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HERO_SLIDES } from "@/lib/content";

const INTERVAL = 2400;

// Crossfading hero backdrop. The incoming slide fades in *on top* of the one it
// replaces (which stays put until it is fully covered), so the loop never dips to
// black or double-exposes. The whole stack is dimmed once in CSS rather than
// per image, which keeps the fade a clean A-over-B.
export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const prev = (index - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % HERO_SLIDES.length), INTERVAL);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hero-slides" aria-hidden>
      {HERO_SLIDES.map((s, i) => (
        <div key={s.src} className={`hero-slide ${i === index ? "is-active" : i === prev ? "is-prev" : ""}`}>
          <Image src={s.src} alt="" fill sizes="100vw" priority={i === 0} quality={70} className="object-cover object-center" />
        </div>
      ))}
    </div>
  );
}
