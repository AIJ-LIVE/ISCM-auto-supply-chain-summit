import Image from "next/image";
import { BsCalendar3, BsGeoAltFill } from "react-icons/bs";
import { Arrow } from "./Button";
import FlipCountdown from "./FlipCountdown";
import { EVENT, LINKS } from "@/lib/content";

// Hero option 2 (client mock-up): a full-bleed neon automotive / supply-chain
// scene with the copy left-aligned over its dark side. Laptop and phone get
// their own artwork. The section colour matches the art's navy-black edge so
// any letterboxing blends in, and the foot fades into the site's jet black.
export default function Hero2() {
  return (
    <section id="top" className="relative -mt-[72px] overflow-hidden bg-[#010a17]">
      {/* artwork: wide scene from md up, tall scene on phones */}
      <Image
        src="/img/hero2/desktop.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="hidden object-cover object-[64%_center] md:block"
      />
      <Image src="/img/hero2/mobile.jpg" alt="" fill priority sizes="100vw" className="object-cover object-bottom md:hidden" />

      {/* legibility: darken behind the copy, then fade into the next section */}
      <div
        aria-hidden
        className="absolute inset-0 hidden bg-[linear-gradient(90deg,#010a17_0%,rgba(1,10,23,0.88)_30%,rgba(1,10,23,0.4)_52%,transparent_70%)] md:block"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#010a17]/70 via-[#010a17]/25 to-transparent md:hidden" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />

      <div className="container-x relative flex min-h-[100svh] flex-col justify-start pb-[46vh] pt-[112px] md:justify-center md:pb-24 md:pt-[128px]">
        <div className="max-w-[780px]">
          <p className="flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.32em] text-ink-2 md:text-[13px]">
            <span className="h-px w-8 bg-white/45 md:w-12" aria-hidden />
            {EVENT.edition}
            <span className="h-px w-8 bg-white/45 md:w-12" aria-hidden />
          </p>

          <h1 className="font-display mt-5 text-[2.6rem] leading-[1.04] font-bold tracking-[-0.03em] text-ink sm:text-[3.2rem] md:text-[3.6rem] lg:text-[4.3rem]">
            Auto Supply Chain
            <br />
            Summit <span className="text-accent">{EVENT.year}</span>
          </h1>

          <p className="mt-5 max-w-[30ch] text-[1.2rem] leading-snug text-ink/90 italic md:text-[1.6rem]">
            Redefining <span className="font-semibold text-accent">Supply Chain</span> Success for{" "}
            <span className="font-semibold text-accent">India&rsquo;s</span> Automotive Ecosystem.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-ink md:text-[15px]">
            <span className="inline-flex items-center gap-3">
              <BsCalendar3 className="h-[18px] w-[18px] text-accent" aria-hidden />
              {EVENT.date}
            </span>
            <span className="hidden h-7 w-px bg-white/25 sm:block" aria-hidden />
            <span className="inline-flex items-center gap-3">
              <BsGeoAltFill className="h-[18px] w-[18px] text-accent" aria-hidden />
              {EVENT.city}, India
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 md:mt-9 md:gap-4">
            <a
              href={LINKS.register}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 rounded-lg bg-accent px-7 text-[15px] font-semibold text-white shadow-[0_10px_34px_-10px_rgba(30,155,255,0.85)] transition hover:-translate-y-px hover:brightness-110 md:h-14 md:px-9 md:text-[16px]"
            >
              Book Your Slot <Arrow />
            </a>
            <a
              href={LINKS.partner}
              className="inline-flex h-12 items-center rounded-lg border border-accent/70 bg-black/25 px-7 text-[15px] font-semibold text-ink transition hover:-translate-y-px hover:border-accent hover:bg-accent/10 md:h-14 md:px-9 md:text-[16px]"
            >
              Join as Partner
            </a>
          </div>

          {/* phones: leave the lower half to the car artwork */}
          <div className="mt-12 hidden md:block">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink-2">Summit begins in</p>
            <FlipCountdown target={EVENT.start} compact align="start" />
          </div>
        </div>
      </div>
    </section>
  );
}
