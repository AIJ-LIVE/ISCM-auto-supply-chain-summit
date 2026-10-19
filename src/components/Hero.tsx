import Image from "next/image";
import { BsCalendar3, BsGeoAltFill } from "react-icons/bs";
import { Arrow } from "./Button";
import FlipCountdown from "./FlipCountdown";
import Strips from "./Strips";
import HeroSlideshow from "./HeroSlideshow";
import { EVENT, LINKS } from "@/lib/content";

// Event-poster hero: organiser lock-up, the summit name as the headline, a
// one-line promise, date + venue, two CTAs and a split-flap countdown.
export default function Hero() {
  return (
    <section id="top" className="relative -mt-[72px] overflow-hidden bg-bg">
      {/* background slideshow, low opacity */}
      <HeroSlideshow />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/60 to-bg" />
      {/* thin neon rings, as in ISCM's event creatives */}
      <div aria-hidden className="hero-rings">
        <span className="neon-ring neon-ring-a" />
        <span className="neon-ring neon-ring-b" />
      </div>

      <div className="container-x relative flex min-h-[100svh] flex-col items-center justify-center pb-40 pt-[104px] text-center md:pb-52 md:pt-[112px]">
        {/* organiser lock-up */}
        <div className="flex items-end justify-center gap-3 md:gap-4">
          <Image
            src="/img/iscm-logo-light.png"
            alt="ISCM Forums"
            width={1536}
            height={800}
            priority
            className="h-14 w-auto md:h-20"
          />
          <span className="font-display pb-1 text-[1.6rem] font-medium italic tracking-[-0.01em] text-ink-2 md:pb-1.5 md:text-[2.3rem]">
            presents
          </span>
        </div>

        <span className="mt-7 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/70 px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.2em] text-ink-2 md:mt-8">
          <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden />
          {EVENT.edition}
        </span>

        <h1 className="font-display mt-4 max-w-[14ch] text-[2.9rem] leading-[0.98] font-bold tracking-[-0.035em] text-ink sm:text-[3.8rem] md:text-[5rem] lg:text-[6rem]">
          Auto Supply Chain <span className="text-accent">Summit</span> {EVENT.year}
        </h1>

        <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-ink-2 md:mt-6 md:text-[19px]">
          Redefining supply chain success across India&rsquo;s automotive ecosystem.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 text-[13px] font-semibold uppercase tracking-[0.22em] text-ink md:mt-7 md:text-[15px]">
          <span className="inline-flex items-center gap-2.5">
            <BsCalendar3 className="h-4 w-4 text-accent" aria-hidden />
            {EVENT.date}
          </span>
          <span className="inline-flex items-center gap-2.5">
            <BsGeoAltFill className="h-4 w-4 text-accent" aria-hidden />
            {EVENT.city}, India
          </span>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3 md:mt-9">
          <a
            href={LINKS.register}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-7 text-[13.5px] font-bold uppercase tracking-[0.16em] text-bg transition hover:-translate-y-px hover:brightness-110 md:h-14 md:px-9 md:text-[14.5px]"
          >
            Book Your Slot <Arrow />
          </a>
          <a
            href={LINKS.partner}
            className="inline-flex h-12 items-center rounded-xl border border-white/80 bg-white/5 px-7 text-[13.5px] font-bold uppercase tracking-[0.16em] text-ink transition hover:-translate-y-px hover:bg-white hover:text-bg md:h-14 md:px-9 md:text-[14.5px]"
          >
            Join as Partner
          </a>
        </div>

        <div className="mt-10 md:mt-12">
          <FlipCountdown target={EVENT.start} />
        </div>
      </div>

      <Strips />
    </section>
  );
}
