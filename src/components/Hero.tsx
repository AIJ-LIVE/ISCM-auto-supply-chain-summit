import Button, { Arrow } from "./Button";
import Countdown from "./Countdown";
import Strips from "./Strips";
import HeroSlideshow from "./HeroSlideshow";
import { EVENT, LINKS } from "@/lib/content";

export default function Hero() {
  return (
    <section id="top" className="relative -mt-[72px] overflow-hidden bg-bg">
      {/* background slideshow, low opacity */}
      <HeroSlideshow />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-bg/75 via-bg/55 to-bg" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(var(--glow-3)), rgb(var(--glow-2)) 40%, rgb(var(--glow-1)) 65%, transparent 80%)" }}
      />

      <div className="container-x relative flex min-h-[100svh] flex-col items-center justify-center pb-40 pt-[88px] text-center md:pb-52 md:pt-[92px]">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[12.5px] font-medium text-ink-2">
          <span className="rounded-full border border-line-strong bg-surface/70 px-3 py-1">{EVENT.edition}</span>
          <span>{EVENT.dates}</span>
          <span className="text-line-strong">•</span>
          <span>Pune, India</span>
        </div>

        <h1 className="font-display mt-8 max-w-[16ch] text-[2.4rem] leading-[1.06] font-semibold tracking-[-0.02em] text-ink sm:text-[3rem] md:text-[3.8rem] lg:text-[4.4rem]">
          One day. The entire <span className="gradient-text">auto supply chain</span>.
        </h1>

        <div className="mt-8 flex items-center gap-3 rounded-full border border-line-strong bg-surface/60 py-2 pl-4 pr-2">
          <span className="eyebrow">Theme {EVENT.year}</span>
          <span className="font-display rounded-full bg-ink px-4 py-1.5 text-[15px] font-semibold text-bg md:text-base">
            Redefining Supply Chain <span className="text-magenta">Success</span>
          </span>
        </div>

        <div className="mt-10 md:mt-12">
          <Countdown target={EVENT.start} />
        </div>

        <div className="mt-10 flex justify-center">
          <Button href={LINKS.register} size="lg">
            Book Your Slot <Arrow />
          </Button>
        </div>

        <a href="#stats" aria-label="Scroll to content" className="mt-14 text-ink-2 transition hover:text-ink">
          <svg className="h-5 w-5 animate-bounce" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 3v14M4 11l6 6 6-6" />
          </svg>
        </a>
      </div>

      <Strips />
    </section>
  );
}
