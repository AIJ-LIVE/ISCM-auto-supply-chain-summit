import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import Button, { Arrow } from "@/components/Button";
import Recap from "@/components/Recap";
import { PhotoGrid } from "@/components/Gallery";
import { EVENT, PAST, LINKS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photographs from the 4th Auto Supply Chain Summit, 6 March 2026 at Hotel Novotel, Pune — panels, keynotes, networking and the ISCM Supply Chain Ranking.",
};

export default function GalleryPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow={`${PAST.edition} · ${PAST.date}`}
          title="Gallery"
          lead={`Four panels, 40+ speakers and 145+ supply chain leaders at ${PAST.venue} — the day in pictures.`}
          image="/img/event/audience.jpg"
        />

        {/* Moved here from the home page */}
        <Recap />

        <section className="bg-surface py-16 md:py-24">
          <div className="container-x">
            <Reveal>
              <SectionHead
                eyebrow="Photographs"
                title={
                  <>
                    Every angle from <span className="gradient-text">the day</span>
                  </>
                }
                lead="From the opening theme address to the closing group photo, across all four panel stages."
              />
            </Reveal>
            <Reveal className="mt-12">
              <PhotoGrid />
            </Reveal>
          </div>
        </section>

        <section className="bg-bg py-16 md:py-20">
          <div className="container-x flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow">Next edition</p>
              <h2 className="font-display mt-3 text-[2.2rem] leading-[1.02] font-semibold text-ink md:text-[2.9rem]">
                Be in the next set of photographs
              </h2>
              <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-ink-2">
                The {EVENT.edition.toLowerCase()} takes place on {EVENT.date} in {EVENT.city}.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button href={LINKS.register} size="lg">
                Book Your Slot <Arrow />
              </Button>
              <Button href={LINKS.recap} variant="secondary" size="lg">
                See the 2026 recap
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
