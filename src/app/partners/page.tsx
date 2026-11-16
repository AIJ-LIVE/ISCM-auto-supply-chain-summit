import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import Button, { Arrow } from "@/components/Button";
import Spectrum from "@/components/Spectrum";
import { LogoTile } from "@/components/Partners";
import { ALL_PARTNERS, PARTNER_BENEFITS, CONTACT } from "@/lib/content";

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
          image="/img/event/networking.jpg"
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#enquire" size="lg">
              Enquire about partnering <Arrow />
            </Button>
          </div>
        </PageHeader>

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
          </div>
        </section>

        <Spectrum />

        <section className="bg-surface py-16 md:py-24">
          <div className="container-x">
            <Reveal>
              <SectionHead eyebrow="Past sponsors" title="Past Partners" />
            </Reveal>
            <Reveal className="mt-12">
              {/* one auto-scrolling row (pauses on hover); the list is doubled for a seamless loop */}
              <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
                <ul className="marquee-track" style={{ ["--marquee-duration" as string]: "45s" }}>
                  {[...ALL_PARTNERS, ...ALL_PARTNERS].map((p, i) => (
                    <li key={`${p.name}-${i}`} className="shrink-0 pr-5" aria-hidden={i >= ALL_PARTNERS.length || undefined}>
                      <LogoTile p={p} large />
                    </li>
                  ))}
                </ul>
              </div>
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
