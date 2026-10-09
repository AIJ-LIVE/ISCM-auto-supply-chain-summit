import Button, { Arrow } from "./Button";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { TRACK_ICONS } from "./Icons";
import { TRACKS, AGENDA, LINKS } from "@/lib/content";

// Compact label for the timeline: panel entries keep only the theme name.
function shortLabel(a: (typeof AGENDA)[number]) {
  if (a.kind === "panel") {
    const afterDot = a.title.split("·")[1] ?? a.title;
    return afterDot.split(":")[0].trim();
  }
  return a.title.split(":")[0].trim();
}

function DayTimeline() {
  const panelNos = new Map(AGENDA.filter((a) => a.kind === "panel").map((a, i) => [a.time, i + 1]));
  return (
    <div className="no-scrollbar mt-12 overflow-x-auto pb-1 [mask-image:linear-gradient(90deg,transparent,black_3%,black_97%,transparent)]">
      <ol className="flex min-w-max snap-x items-stretch gap-3 px-1 py-1">
        {AGENDA.map((a) => {
          const panelNo = panelNos.get(a.time);
          const isPanel = a.kind === "panel";
          const isBreak = a.kind === "break";
          const card = isPanel
            ? "w-[220px] border-magenta/35 bg-[linear-gradient(180deg,rgba(255,46,77,0.14),rgba(19,19,26,0.5))] hover:border-magenta/70"
            : isBreak
              ? "w-[132px] border-dashed border-line bg-transparent hover:border-line-strong"
              : "w-[190px] border-line bg-surface hover:border-line-strong";
          return (
            <li key={a.time} className="flex snap-start">
              <a
                href={LINKS.agenda}
                className={`flex flex-col rounded-2xl border p-4 transition duration-200 hover:-translate-y-0.5 ${card}`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <time className={`font-display tabular text-[16px] font-semibold leading-none ${isBreak ? "text-muted" : "text-ink"}`}>
                    {a.time.split("–")[0].trim()}
                  </time>
                  {isPanel ? (
                    <span className="gradient-line h-1.5 w-1.5 rounded-full" aria-hidden />
                  ) : null}
                </div>
                <span
                  className={`mt-2.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] ${
                    isPanel ? "gradient-text" : a.kind === "partner" ? "text-blue/80" : "text-muted"
                  }`}
                >
                  {isPanel ? `Panel 0${panelNo}` : a.kind === "partner" ? "Partner talk" : isBreak ? "Break" : "Plenary"}
                </span>
                <span
                  className={`mt-1.5 text-[13px] leading-snug ${
                    isPanel ? "font-semibold text-ink" : isBreak ? "text-[12.5px] text-muted" : "font-medium text-ink-2"
                  }`}
                >
                  {shortLabel(a)}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function Tracks() {
  return (
    <section id="tracks" className="container-x scroll-mt-20 py-16 md:py-24">
      <Reveal>
        <SectionHead
          eyebrow="Conference"
          title={
            <>
              Defining <span className="gradient-text">tracks</span> for the summit
            </>
          }
          lead="Four panel discussions spanning the decisions that will define automotive supply chains over the next decade — packed into one focused day."
          action={
            <Button href={LINKS.agenda} variant="secondary">
              See the full agenda <Arrow />
            </Button>
          }
        />
      </Reveal>

      <Reveal className="mt-10">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRACKS.map(([name, icon, href], i) => {
            const Icon = TRACK_ICONS[icon];
            return (
              <li key={name}>
                <a
                  href={href}
                  className="card-glow tile-accent group flex h-full items-center gap-3.5 rounded-2xl border border-line bg-surface px-4 py-3.5"
                >
                  <span className="icon-badge h-11 w-11 shrink-0 rounded-xl">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="font-display block text-[11px] text-muted">0{i + 1}</span>
                    <span className="block text-[14px] font-medium leading-snug text-ink">{name}</span>
                  </span>
                  <Arrow className="shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-ink" />
                </a>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <Reveal delay={100}>
        <DayTimeline />
        <p className="mt-3 text-[12.5px] text-muted">The run of show from the 4th edition — the 2027 programme will be published here.</p>
      </Reveal>
    </section>
  );
}
