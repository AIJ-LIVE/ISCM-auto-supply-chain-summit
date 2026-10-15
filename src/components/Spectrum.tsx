import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { PILLAR_ICONS } from "./Icons";
import { SPECTRUM, EVENT } from "@/lib/content";

// `bg` lets the host page keep its section bands alternating (home used the body bg).
export default function Spectrum({ bg = "" }: { bg?: string }) {
  return (
    <section id="spectrum" className={`scroll-mt-20 py-16 md:py-24 ${bg}`}>
      <div className="container-x">
      <Reveal>
        <SectionHead
          eyebrow={`ASCS ${EVENT.year} Event Spectrum`}
          title={
            <>
              One summit. <span className="gradient-text">Four ways</span> to take part.
            </>
          }
          lead="Panels, recognition, networking and partnership, brought together under a single roof for one focused day in Pune."
        />
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {SPECTRUM.map((col, i) => {
          const Icon = PILLAR_ICONS[col.icon];
          return (
            <Reveal key={col.title} className="card-glow tile-accent rounded-3xl border border-line bg-surface p-6 md:p-7" delay={i * 80}>
              <div className="flex items-center justify-between">
                <span className="icon-badge h-12 w-12">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-display text-sm text-muted">0{i + 1}</span>
              </div>
              <h3 className="font-display mt-6 text-[1.15rem] font-semibold leading-snug text-ink">{col.title}</h3>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                {col.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-[14px] text-ink-2">
                    <span className="gradient-line mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full" />
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
        </div>
      </div>
    </section>
  );
}
