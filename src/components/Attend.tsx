import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { TRACK_ICONS } from "./Icons";
import { FUNCTIONS } from "@/lib/content";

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
          lead="Decision makers across the automotive value chain — from OEMs, Tier 1 and Tier 2 suppliers, EV makers, tyre companies and logistics providers. 145+ supply chain leaders from 65+ companies were in the room at the 4th edition."
        />
      </Reveal>

      <Reveal className="mt-12">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
    </section>
  );
}
