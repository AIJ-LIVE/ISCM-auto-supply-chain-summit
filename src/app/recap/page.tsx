import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import Stats from "@/components/Stats";
import Champions from "@/components/Champions";
import Button, { Arrow } from "@/components/Button";
import { PhotoGrid, SocialReach } from "@/components/Gallery";
import { CompanyMarquee } from "@/components/Partners";
import { PANELS, PAST, LINKS, EVENT, SHOW_CHAMPIONS } from "@/lib/content";

export const metadata: Metadata = {
  title: "2026 Recap",
  description: "Highlights from the 4th Auto Supply Chain Summit, 6 March 2026, Hotel Novotel, Pune: panels, speakers, champions and attendees.",
};

export default function RecapPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow={`${PAST.date} · ${PAST.venue}`}
          title="The 4th edition, in review"
          lead="Industry leaders, innovators and experts met in Pune to work through global disruption, localisation, digital transformation and emission standards across the automotive supply chain."
          image="/img/event/group.jpg"
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={LINKS.report} size="lg">
              Request the full report <Arrow />
            </Button>
          </div>
        </PageHeader>

        <Stats caption="At a glance" />

        <section className="bg-surface py-16 md:py-24">
          <div className="container-x">
            <Reveal>
              <SectionHead eyebrow="The panels" title="Four panels, 40+ voices" />
            </Reveal>
            <div className="mt-12 space-y-16 md:space-y-20">
              {PANELS.map((p, i) => (
                <Reveal key={p.no} className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className={`lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                    <div className="relative aspect-[16/8] overflow-hidden rounded-2xl bg-line">
                      <Image src={p.img} alt={`Panel ${p.no}: ${p.short}`} fill sizes="(min-width:1024px) 48vw, 100vw" className="object-cover" />
                    </div>
                  </div>
                  <div className="lg:col-span-6">
                    <p className="font-display text-[15px] font-semibold uppercase tracking-[0.08em] text-red">Panel 0{p.no}</p>
                    <h3 className="font-display mt-1.5 text-[2rem] leading-tight font-semibold text-ink">{p.short}</h3>
                    <p className="mt-1 text-[17px] text-ink-2">{p.title}</p>
                    <p className="mt-5 text-[15px] text-ink-2">
                      <span className="text-muted">Chair · </span>
                      <span className="font-semibold text-ink">{p.chair.name}</span>, {p.chair.role}, {p.chair.org}
                    </p>
                    <ul className="mt-4 divide-y divide-line border-y border-line">
                      {p.panelists.map((m) => (
                        <li key={m.name} className="py-2.5 text-[14.5px] leading-snug">
                          <span className="font-semibold text-ink">{m.name}</span>
                          <span className="text-ink-2"> · {m.role}, {m.org}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {SHOW_CHAMPIONS ? <Champions /> : null}

        <section className="bg-bg py-16 md:py-24">
          <div className="container-x">
            <Reveal>
              <SectionHead eyebrow="Attendees" title="Companies in the room" />
            </Reveal>
            <Reveal className="mt-10">
              <CompanyMarquee />
            </Reveal>
          </div>
        </section>

        <section className="bg-surface py-16 md:py-24">
          <div className="container-x">
            <Reveal>
              <SectionHead eyebrow="Gallery & reach" title="Moments from the day" />
            </Reveal>
            <Reveal className="mt-12">
              <PhotoGrid />
            </Reveal>
            <Reveal className="mt-12">
              <p className="mb-4 text-[13px] font-medium text-muted">ISCM Forums social media outreach</p>
              <SocialReach />
            </Reveal>
          </div>
        </section>

        <section className="bg-bg py-16 md:py-20">
          <div className="container-x flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow">Next edition</p>
              <h2 className="font-display mt-3 text-[2.3rem] leading-[1.02] font-semibold text-ink md:text-[3rem]">
                {EVENT.edition}: {EVENT.date}, {EVENT.city}
              </h2>
            </div>
            <Button href={LINKS.register} size="lg">
              Book your slot <Arrow />
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
