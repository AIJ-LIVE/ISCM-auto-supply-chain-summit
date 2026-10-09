import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { TRACK_ICONS } from "./Icons";
import { FUNCTIONS, SENIORITY } from "@/lib/content";

const SEG_CLASS = ["gradient-line", "bg-line-strong", "bg-line"];
const DOT_CLASS = ["gradient-line", "bg-line-strong", "bg-line"];

export default function Attend() {
  return (
    <section id="attend" className="container-x scroll-mt-20 py-16 md:py-24">
      <Reveal>
        <SectionHead
          eyebrow="Who will attend"
          title={
            <>
              The people who <span className="gradient-text">decide how parts move</span>
            </>
          }
          lead="Decision makers across the automotive value chain — from OEMs, Tier 1 and Tier 2 suppliers, EV makers, tyre companies and logistics providers."
        />
      </Reveal>

      <div className="mt-12 grid gap-4 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <ul className="grid gap-3 sm:grid-cols-2">
            {FUNCTIONS.map(([name, icon]) => {
              const Icon = TRACK_ICONS[icon];
              return (
                <li key={name} className="card-glow tile-accent flex items-center gap-3.5 rounded-2xl border border-line bg-surface px-4 py-3.5">
                  <span className="icon-badge h-11 w-11 shrink-0 rounded-xl">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="flex-1 text-[14px] font-medium leading-snug text-ink">{name}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal className="card-glow rounded-3xl border border-line bg-surface p-6 md:p-7 lg:col-span-5" delay={100}>
          <h3 className="font-display text-[1.15rem] font-semibold leading-snug text-ink">Seniority in the room, 4th edition</h3>
          <div className="mt-6 flex h-2.5 overflow-hidden rounded-full bg-bg" role="img" aria-label="Senior 51.2%, Mid 40.2%, Junior 8.7%">
            <div className="bar-anim flex w-full">
              {SENIORITY.map((s, i) => (
                <span key={s.label} className={SEG_CLASS[i]} style={{ width: `${s.value}%` }} />
              ))}
            </div>
          </div>
          <ul className="mt-7 grid grid-cols-3 gap-4">
            {SENIORITY.map((s, i) => (
              <li key={s.label}>
                <div className="font-display tabular text-[1.9rem] leading-none font-semibold text-ink">
                  {s.value}
                  <span className="text-[1rem] text-muted">%</span>
                </div>
                <div className="mt-2 flex items-center gap-2 text-[13px] text-ink-2">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${DOT_CLASS[i]}`} aria-hidden />
                  {s.label}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-line pt-5 text-[13.5px] leading-relaxed text-ink-2">
            145+ supply chain leaders from 65+ automotive companies were in the room at the 4th edition.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
