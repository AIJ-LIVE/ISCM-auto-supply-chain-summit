import Image from "next/image";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { GALLERY, SOCIAL_REACH } from "@/lib/content";

export function SocialReach() {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
      {SOCIAL_REACH.map((s) => (
        <li key={s.label} className="bg-surface px-5 py-5">
          <div className="font-display text-[1.9rem] leading-none font-semibold text-ink tabular">{s.value}</div>
          <div className="mt-2 text-[14px] text-ink-2">{s.label}</div>
        </li>
      ))}
    </ul>
  );
}

export function PhotoGrid() {
  const [lead, ...rest] = GALLERY;
  return (
    <div className="grid grid-cols-2 gap-3 md:auto-rows-[230px] md:grid-cols-4">
      <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl bg-line md:row-span-2 md:aspect-auto">
        <Image src={lead.src} alt={lead.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
      </div>
      {rest.map((g) => (
        <div key={g.src} className="relative aspect-square overflow-hidden rounded-2xl bg-line md:aspect-auto">
          <Image src={g.src} alt={g.alt} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-20 bg-bg py-16 md:py-24">
      <div className="container-x">
        <Reveal>
          <SectionHead eyebrow="Highlights" title="Inside the 4th edition, Pune" />
        </Reveal>
        <Reveal className="mt-12">
          <PhotoGrid />
        </Reveal>
        <Reveal className="mt-12">
          <p className="mb-4 text-[13px] font-medium text-muted">ISCM Forums social outreach around the 4th edition</p>
          <SocialReach />
        </Reveal>
      </div>
    </section>
  );
}
