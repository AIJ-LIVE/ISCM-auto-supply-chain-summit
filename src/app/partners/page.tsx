import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import Button, { Arrow } from "@/components/Button";
import Spectrum from "@/components/Spectrum";
import WhyPartner from "@/components/WhyPartner";
import { LogoTile, CompanyMarquee } from "@/components/Partners";
import { PARTNER_TIERS, PARTNER_BENEFITS, SENIORITY, CONTACT, EVENT } from "@/lib/content";

export const metadata: Metadata = {
  title: "Partners",
  description: "Partner with the 5th Auto Supply Chain Summit and meet India's automotive procurement, logistics and planning leaders.",
};

export default function PartnersPage() {
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Partnership enquiry: Auto Supply Chain Summit 2027")}`;
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow="Partnerships"
          title="Partner with the summit"
          lead="Presenting, platinum, gold, logistics and networking partnerships for the 5th edition — 12 February 2027, Pune."
          image="/img/event/networking.jpg"
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#enquire" size="lg">
              Enquire about partnering <Arrow />
            </Button>
          </div>
        </PageHeader>

        {/* Moved here from the home page */}
        <WhyPartner />

        <section className="bg-surface py-16 md:py-24">
          <div className="container-x">
            <Reveal>
              <SectionHead eyebrow="Why partner" title="What partners get from the room" />
            </Reveal>
            <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {PARTNER_BENEFITS.map((b, i) => (
                <Reveal as="li" key={b.title} delay={i * 70} className="bg-bg p-6 md:p-7">
                  <span className="font-display text-[15px] font-semibold text-red">0{i + 1}</span>
                  <h3 className="font-display mt-2 text-[1.45rem] font-semibold text-ink">{b.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{b.text}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-6 rounded-2xl border border-line bg-bg p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-7">
              <p className="text-[16px] text-ink-2">
                <span className="font-semibold text-ink">{SENIORITY[0].value}% senior and {SENIORITY[1].value}% mid-level</span> delegates at the
                4th edition, across 65+ automotive companies.
              </p>
            </Reveal>
          </div>
        </section>

        <Spectrum />

        <section className="bg-surface py-16 md:py-24">
          <div className="container-x">
            <Reveal>
              <SectionHead eyebrow="2026 partners" title="Who partnered with the 4th edition" />
            </Reveal>
            <div className="mt-12 space-y-12">
              {PARTNER_TIERS.map((t) => (
                <Reveal key={t.tier}>
                  <h3 className="font-display border-b border-line pb-3 text-[1.5rem] font-semibold text-ink">{t.tier}</h3>
                  <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {t.partners.map((p) => (
                      <li key={p.name}>
                        <LogoTile p={p} large />
                        {p.about ? <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{p.about}</p> : null}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-bg py-16 md:py-20">
          <div className="container-x">
            <Reveal>
              <h2 className="font-display mb-6 text-[1.8rem] font-semibold text-ink md:text-[2.1rem]">Companies that attended in 2026</h2>
              <CompanyMarquee />
            </Reveal>
          </div>
        </section>

        <section id="enquire" className="scroll-mt-20 bg-dark py-16 text-white md:py-24">
          <div className="container-x grid gap-10 md:grid-cols-12 md:items-end">
            <Reveal className="md:col-span-7">
              <p className="eyebrow text-white/55">Partnership enquiries</p>
              <h2 className="font-display mt-4 text-[2.4rem] leading-[1.02] font-semibold md:text-[3.2rem]">
                Partnership slots for {EVENT.year} are open
              </h2>
              <p className="mt-4 max-w-lg text-[16.5px] leading-relaxed text-white/65">
                Presenting, platinum, gold, logistics and networking partnerships are available. Tell us what you want from the day and we will
                send the deck.
              </p>
            </Reveal>
            <Reveal className="flex flex-col gap-3 md:col-span-5 md:items-end" delay={100}>
              <Button href={mail} size="lg">
                Email the partnerships team <Arrow />
              </Button>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="text-[15px] text-white/65 hover:text-white">
                or call {CONTACT.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
