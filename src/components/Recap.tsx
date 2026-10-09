import Image from "next/image";
import Button, { Arrow } from "./Button";
import Reveal from "./Reveal";
import { RECAP, LINKS } from "@/lib/content";

export default function Recap() {
  return (
    <section id="recap" className="container-x scroll-mt-20 py-16 md:py-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">{RECAP.kicker}</p>
          <h2 className="font-display mt-4 text-[2.2rem] leading-[1.02] font-semibold text-ink md:text-[3rem]">
            Relive the <span className="gradient-text">4th edition</span>
          </h2>
          <p className="mt-6 text-[15px] leading-[1.75] text-ink-2 md:text-[16px]">{RECAP.body}</p>
          <div className="mt-8">
            <Button href={LINKS.recap}>
              See the full recap <Arrow />
            </Button>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-3xl bg-line">
              <Image src="/img/event/group.jpg" alt="Speakers and delegates at the 4th Auto Supply Chain Summit" fill sizes="(min-width:1024px) 40vw, 66vw" className="object-cover" />
            </div>
            <div className="relative aspect-[2/3] overflow-hidden rounded-3xl bg-line">
              <Image src="/img/event/networking.jpg" alt="Delegates networking at the summit" fill sizes="(min-width:1024px) 20vw, 33vw" className="object-cover" />
            </div>
            <div className="relative col-span-3 aspect-[21/9] overflow-hidden rounded-3xl bg-line">
              <Image src="/img/event/audience.jpg" alt="Delegates following a panel discussion" fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover object-[50%_30%]" />
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-12 md:mt-16">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {RECAP.figures.map(([n, label]) => (
            <li key={label} className="bg-surface px-5 py-6 md:px-7">
              <div className="font-display text-[1.75rem] leading-none font-semibold text-ink md:text-[2rem]">{n}</div>
              <div className="mt-2 text-[13px] text-muted">{label}</div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
