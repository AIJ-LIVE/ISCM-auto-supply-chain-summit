import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import Button, { Arrow } from "@/components/Button";
import Spectrum from "@/components/Spectrum";
import { SponsorBelt } from "@/components/Partners";
import Image from "next/image";
import { PARTNER_BENEFITS, WHY_PARTNER_PAGE, CONTACT } from "@/lib/content";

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
          image="/img/heroes/partners-gears.jpg"
          imagePosition="62% 35%"
          overlay="soft"
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#enquire" size="lg">
              Enquire about partnering <Arrow />
            </Button>
          </div>
        </PageHeader>

        {/* "Why Partner?" from brochure page 4 */}
        <section className="bg-surface py-16 md:py-24">
          <div className="container-x grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionHead eyebrow="Why partner" title="Why Partner?" lead={WHY_PARTNER_PAGE.intro} />
              </Reveal>
              <ol className="mt-10 space-y-7">
                {PARTNER_BENEFITS.map((b, i) => (
                  <Reveal as="li" key={b.title} delay={i * 70}>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">
                      0{i + 1}. {b.label}
                    </p>
                    <h3 className="font-display mt-1.5 text-[1.35rem] font-semibold text-ink">{b.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{b.text}</p>
                  </Reveal>
                ))}
              </ol>
              <Reveal className="mt-9">
                {WHY_PARTNER_PAGE.tagline.map((t) => (
                  <p key={t} className="font-display text-[1.1rem] font-semibold uppercase tracking-[0.04em] text-accent md:text-[1.2rem]">
                    {t}
                  </p>
                ))}
              </Reveal>
            </div>
            <Reveal className="lg:col-span-6" delay={120}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line lg:aspect-[4/5]">
                <Image
                  src="/img/partners-why.jpg"
                  alt="Car bodies on an automotive assembly line"
                  fill
                  sizes="(min-width:1024px) 45vw, 100vw"
                  className="object-cover object-[35%_50%]"
                />
              </div>
            </Reveal>
          </div>
        </section>

        <Spectrum />

        <section className="bg-surface py-16 md:py-24">
          <div className="container-x">
            <Reveal>
              <SectionHead eyebrow="Past sponsors" title="Past Partners" />
            </Reveal>
            <Reveal className="mt-12">
              <SponsorBelt large />
            </Reveal>
          </div>
        </section>

        <section id="enquire" className="scroll-mt-20 bg-bg py-10 md:py-12">
          <div className="container-x flex justify-center">
            <Button href={mail} size="lg">
              Enquire about partnering <Arrow />
            </Button>
          </div>
        </section>
      </main>
      <Footer flush />
    </>
  );
}
