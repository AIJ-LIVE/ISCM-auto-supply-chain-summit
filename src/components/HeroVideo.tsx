"use client";

import { useEffect, useRef } from "react";

export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const tryPlay = () => {
      v.play().catch(() => {});
    };
    tryPlay();
    document.addEventListener("visibilitychange", tryPlay);
    window.addEventListener("pointerdown", tryPlay, { once: true });
    return () => {
      document.removeEventListener("visibilitychange", tryPlay);
      window.removeEventListener("pointerdown", tryPlay);
    };
  }, []);

  return (
    <video ref={ref} className="hero-video" autoPlay muted loop playsInline preload="auto" poster="/img/event/keynote.jpg" aria-hidden>
      <source src="/img/hero.mp4" type="video/mp4" />
    </video>
  );
}
