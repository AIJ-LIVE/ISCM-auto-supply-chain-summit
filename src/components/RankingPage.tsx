import type { ComponentType } from "react";
import {
  BsBatteryCharging,
  BsCarFrontFill,
  BsCpuFill,
  BsDiagram3Fill,
  BsGearFill,
  BsGraphUpArrow,
  BsRobot,
  BsShieldCheck,
  BsTrophyFill,
  BsTruck,
} from "react-icons/bs";
import { GiCarWheel } from "react-icons/gi";
import Nav from "./Nav";
import Footer from "./Footer";
import PageHeader from "./PageHeader";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import Button, { Arrow } from "./Button";
import type { RankingContent, RankingDimensionIcon, RankingTileIcon } from "@/lib/rankings";

type Icon = ComponentType<{ className?: string }>;

const TILE_ICONS: Record<RankingTileIcon, Icon> = {
  oem: BsCarFrontFill,
  components: BsGearFill,
  ev: BsBatteryCharging,
  tyres: GiCarWheel,
  electronics: BsCpuFill,
  logistics: BsTruck,
};

const DIMENSION_ICONS: Record<RankingDimensionIcon, Icon> = {
  performance: BsGraphUpArrow,
  excellence: BsDiagram3Fill,
  innovation: BsRobot,
  future: BsShieldCheck,
};

const PARTICIPATE = "/contact?topic=rankings#enquiry";

const SECTIONS = [
  ["About the Rankings", "#about"],
  ["Automotive Ecosystem", "#ecosystem"],
  ["Research Methodology", "#methodology"],
  ["Recognition", "#recognition"],
  ["Past Champions", "#champions"],
  ["Participate", "#participate"],
] as const;

// One layout for every ISCM ranking; only `data` (the industry context) changes.
export default function RankingPage({ data }: { data: RankingContent }) {
  const { about, universe, dimensions, methodology, recognition, pastChampions, closing } = data;
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow={data.eyebrow}
          title={data.title}
          lead={
            <>
              <span className="block font-medium text-white">{data.tagline}</span>
              <span className="mt-2 block">{data.lead}</span>
            </>
          }
          image={data.heroImage}
          imagePosition="100% 45%"
          overlay="soft"
        >
          {/* ISCM Supply Chain Ranking mark, as on the SCM Chem ranking page */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/ranking-logo-white.png" alt="ISCM Supply Chain Ranking" className="mt-8 h-20 w-auto md:h-24" />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={PARTICIPATE} size="lg">
              Participate in the Rankings <Arrow />
            </Button>
            <Button href="#champions" variant="outline-light" size="lg">
              Explore Past Champions
            </Button>
          </div>
        </PageHeader>

        {/* in-page navigation */}
        <nav aria-label="Rankings sections" className="sticky top-[72px] z-30 border-b border-line bg-bg/85 backdrop-blur-xl">
          <div className="container-x no-scrollbar flex gap-1 overflow-x-auto py-2.5">
            {SECTIONS.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium text-ink-2 transition hover:bg-surface hover:text-ink"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>

        {/* about */}
        <section id="about" className="container-x scroll-mt-32 py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">About the Rankings</p>
              <h2 className="font-display mt-4 text-[2rem] leading-[1.08] font-semibold text-ink md:text-[2.6rem]">{about.title}</h2>
            </Reveal>
            <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
              <div className="space-y-5 text-[15px] leading-[1.75] text-ink-2 md:text-[16px]">
                {about.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* research universe */}
        <section id="ecosystem" className="scroll-mt-32 bg-surface py-16 md:py-24">
          <div className="container-x">
            <Reveal>
              <SectionHead eyebrow="Automotive Ecosystem" title={universe.title} lead={universe.lead} />
            </Reveal>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {universe.tiles.map((t, i) => {
                const Icon = TILE_ICONS[t.icon];
                return (
                  <Reveal as="li" key={t.title} delay={i * 60} className="card-glow rounded-2xl border border-line bg-bg p-6">
                    <span className="icon-badge flex h-12 w-12 items-center justify-center rounded-xl">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display mt-5 text-[1.3rem] font-semibold text-ink">{t.title}</h3>
                    <ul className="mt-2 space-y-1">
                      {t.covers.map((c) => (
                        <li key={c} className="text-[14.5px] text-ink-2">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* four dimensions + methodology */}
        <section id="methodology" className="container-x scroll-mt-32 py-16 md:py-24">
          <Reveal>
            <SectionHead eyebrow="Research Methodology" title={dimensions.title} lead={dimensions.lead} />
          </Reveal>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {dimensions.items.map((d, i) => {
              const Icon = DIMENSION_ICONS[d.icon];
              return (
                <Reveal as="li" key={d.title} delay={i * 70} className="bg-surface p-6 md:p-8">
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-accent" />
                    <span className="font-display text-[13px] font-semibold text-accent">0{i + 1}</span>
                  </div>
                  <h3 className="font-display mt-3 text-[1.45rem] font-semibold text-ink">{d.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{d.text}</p>
                </Reveal>
              );
            })}
          </ul>

          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h3 className="font-display text-[1.8rem] leading-[1.1] font-semibold text-ink md:text-[2.2rem]">{methodology.title}</h3>
              <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-ink-2 md:text-[16px]">
                {methodology.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
              <p className="eyebrow">Ranking process</p>
              <ol className="mt-5 space-y-3">
                {methodology.steps.map((s, i) => (
                  <li key={s} className="flex gap-4 rounded-xl border border-line bg-surface px-4 py-3.5">
                    <span className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[14px] font-semibold text-accent">
                      {i + 1}
                    </span>
                    <span className="pt-1 text-[15px] leading-snug text-ink">{s}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* recognition + why participate */}
        <section id="recognition" className="scroll-mt-32 bg-surface py-16 md:py-24">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="eyebrow">Recognition</p>
              <h2 className="font-display mt-4 text-[2rem] leading-[1.08] font-semibold text-ink md:text-[2.6rem]">{recognition.title}</h2>
              <p className="mt-5 text-[15px] leading-[1.75] text-ink-2 md:text-[16px]">{recognition.text}</p>
              <ul className="mt-8 space-y-3">
                {recognition.categories.map((c) => (
                  <li key={c} className="flex gap-3">
                    <BsTrophyFill className="mt-1 h-4 w-4 shrink-0 text-accent" />
                    <span className="text-[15px] leading-snug text-ink">{c}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="lg:col-span-5 lg:col-start-8" delay={120}>
              <div className="card-glow rounded-3xl border border-line bg-bg p-6 md:p-8">
                <p className="eyebrow">Why participate?</p>
                <ul className="mt-5 space-y-3.5">
                  {data.whyParticipate.map((w) => (
                    <li key={w} className="flex gap-3">
                      <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      <span className="text-[15px] leading-snug text-ink-2">{w}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Button href={PARTICIPATE}>
                    Participate in the Rankings <Arrow />
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* past champions */}
        <section id="champions" className="container-x scroll-mt-32 py-16 md:py-24">
          <Reveal>
            <SectionHead
              eyebrow="Past Champions"
              title={pastChampions.title}
              lead={pastChampions.text}
              action={
                <Button href={pastChampions.href} variant="secondary" external>
                  {pastChampions.linkLabel} <Arrow />
                </Button>
              }
            />
          </Reveal>
          {pastChampions.verified ? (
            <div className="mt-12 gap-4 md:columns-2">
              {pastChampions.groups.map((g) => (
                <Reveal key={g.category} className="mb-4 break-inside-avoid rounded-2xl border border-line bg-surface p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent">{g.category}</p>
                    {g.ranked ? <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">Rank</span> : null}
                  </div>
                  <ol className="mt-4 divide-y divide-line">
                    {g.companies.map((c, i) => (
                      <li key={c} className="flex items-center gap-3.5 py-2.5">
                        {g.ranked ? (
                          <span
                            className={`font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[14px] font-semibold ${
                              i === 0 ? "bg-accent text-bg" : "bg-accent/15 text-accent"
                            }`}
                          >
                            {i + 1}
                          </span>
                        ) : (
                          <span className="mx-[13px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                        )}
                        <span className={`text-[15px] leading-snug ${g.ranked && i === 0 ? "font-semibold text-ink" : "text-ink"}`}>{c}</span>
                        {g.ranked && i === 0 ? <BsTrophyFill className="ml-auto h-4 w-4 shrink-0 text-accent" aria-label="Rank 1" /> : null}
                      </li>
                    ))}
                  </ol>
                </Reveal>
              ))}
            </div>
          ) : null}
        </section>

        {/* participate */}
        <section id="participate" className="scroll-mt-32 bg-dark py-16 md:py-24">
          <div className="container-x flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
            <Reveal className="max-w-2xl">
              <h2 className="font-display text-[2.2rem] leading-[1.04] font-semibold text-white md:text-[3rem]">{closing.title}</h2>
              <p className="mt-4 text-[16.5px] leading-relaxed text-white/65">{closing.text}</p>
              <p className="mt-6 text-[14px] text-white/55">
                {data.initiative.text}{" "}
                <a href={data.initiative.href} target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">
                  {data.initiative.label}
                </a>
              </p>
            </Reveal>
            <Reveal className="shrink-0" delay={100}>
              <Button href={PARTICIPATE} size="lg">
                Express Interest in the Rankings <Arrow />
              </Button>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer flush />
    </>
  );
}
