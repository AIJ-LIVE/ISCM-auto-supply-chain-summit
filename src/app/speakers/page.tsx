import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import Button, { Arrow } from "@/components/Button";
import { SpeakerGrid } from "@/components/Speakers";
import { SPEAKERS, PAST, LINKS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Speakers",
  description: "Supply chain, procurement and logistics leaders who spoke at the 4th Auto Supply Chain Summit in Pune.",
};

export default function SpeakersPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow={`${PAST.edition} · ${PAST.date}`}
          title="Speakers"
          lead={`${SPEAKERS.length} leaders from OEMs, Tier 1 suppliers, technology platforms and logistics providers spoke at ${PAST.venue}. Speakers for 2027 will be announced closer to the summit.`}
          image="/img/event/stage-procurement.jpg"
        />

        <section className="bg-bg py-16 md:py-24">
          <div className="container-x">
            <SpeakerGrid people={SPEAKERS} />

            <Reveal className="mt-16 flex flex-col gap-6 rounded-3xl border border-line bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-10">
              <div>
                <h2 className="font-display text-[2rem] leading-tight font-semibold text-ink">Speak at the 5th edition</h2>
                <p className="mt-2 max-w-xl text-[16px] text-ink-2">
                  We are building the 2027 programme now. If you lead supply chain, procurement or logistics in the automotive sector, we would
                  like to hear from you.
                </p>
              </div>
              <Button href={LINKS.speak} variant="dark">
                Propose a speaker <Arrow />
              </Button>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
