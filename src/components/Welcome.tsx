import Image from "next/image";
import Reveal from "./Reveal";
import { WELCOME, EVENT } from "@/lib/content";

export default function Welcome() {
  return (
    <section id="about" className="container-x scroll-mt-20 py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Overview</p>
          <h2 className="font-display mt-4 text-[2rem] leading-[1.08] font-semibold text-ink md:text-[2.6rem]">
            {WELCOME.title}
          </h2>

          <div className="card-glow mt-8 max-w-sm overflow-hidden rounded-3xl border border-line bg-surface">
            <div className="relative aspect-[16/10]">
              <Image src="/img/event/keynote.jpg" alt="Auto Supply Chain Summit stage" fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" />
            </div>
            <div className="flex items-center justify-between gap-3 px-5 py-4">
              <div>
                <p className="text-[13px] font-semibold text-ink">{EVENT.edition}</p>
                <p className="text-[12px] text-muted">{EVENT.dates} · {EVENT.venue}</p>
              </div>
              <span className="font-display shrink-0 rounded-full bg-ink px-3 py-1 text-[12px] font-semibold text-bg">
                By <span className="text-magenta">ISCM</span> Forums
              </span>
            </div>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
          <div className="space-y-5 text-[15px] leading-[1.75] text-ink-2 md:text-[16px]">
            <p>{WELCOME.intro}</p>
            <div>
              <p>{WELCOME.focusLead}</p>
              <ul className="mt-3 space-y-2">
                {WELCOME.focus.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span className="text-ink">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p>{WELCOME.outro}</p>
            <p className="font-display text-xl font-medium text-ink md:text-2xl">{WELCOME.closing}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
