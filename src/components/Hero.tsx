import Button, { Arrow } from "./Button";
import Countdown from "./Countdown";
import Strips from "./Strips";
import HeroVideo from "./HeroVideo";
import { EVENT, LINKS } from "@/lib/content";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-bg">
      {/* background video, low opacity */}
      <HeroVideo />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-bg/70 via-bg/30 to-bg" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(closest-side, #ff2e4d, #ff5c47 40%, #ffb25c 65%, transparent 80%)" }}
      />

      <div className="container-x relative flex min-h-[calc(100svh-72px)] flex-col items-center justify-center pb-40 pt-16 text-center md:pb-52 md:pt-20">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[12.5px] font-medium text-ink-2">
          <span className="rounded-full border border-line-strong bg-surface/70 px-3 py-1">{EVENT.edition}</span>
          <span>{EVENT.dates}</span>
          <span className="text-line-strong">•</span>
          <span>Pune, India</span>
        </div>

        <h1 className="font-display mt-8 max-w-[18ch] text-[2.2rem] leading-[1.08] font-semibold tracking-[-0.02em] text-ink sm:text-[2.8rem] md:text-[3.5rem] lg:text-[4rem]">
          Where India&rsquo;s <span className="gradient-text">Auto Supply Chain</span> leaders meet
        </h1>

        <p className="mt-5 max-w-xl text-[15px] text-ink-2 md:text-base">{EVENT.tagline}</p>

        <div className="mt-6 flex items-center gap-3 rounded-full border border-line-strong bg-surface/60 py-2 pl-4 pr-2">
          <span className="eyebrow">Theme {EVENT.year}</span>
          <span className="font-display rounded-full bg-ink px-4 py-1.5 text-[15px] font-semibold text-bg md:text-base">
            Redefining Supply Chain <span className="text-magenta">Success</span>
          </span>
        </div>

        <div className="mt-10 md:mt-12">
          <Countdown target={EVENT.start} />
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          <Button href={LINKS.register} size="lg">
            Book Your Slot <Arrow />
          </Button>
          <Button href={LINKS.partner} variant="secondary" size="lg">
            Partner with Us
          </Button>
          <Button href={LINKS.speak} variant="secondary" size="lg">
            Speak at the Summit
          </Button>
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13.5px]">
          <a href={LINKS.report} className="text-ink-2 underline decoration-line-strong underline-offset-4 transition hover:text-ink hover:decoration-ink">
            Request the 2026 Event Report
          </a>
          <a href={LINKS.enquiry} className="text-ink-2 underline decoration-line-strong underline-offset-4 transition hover:text-ink hover:decoration-ink">
            Enquiry
          </a>
          <a href={LINKS.calendar} className="text-ink-2 underline decoration-line-strong underline-offset-4 transition hover:text-ink hover:decoration-ink">
            Add to calendar
          </a>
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
