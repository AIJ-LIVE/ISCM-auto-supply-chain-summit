import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { SpeakerGrid } from "@/components/Speakers";
import { SPEAKERS, PAST } from "@/lib/content";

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
          title="Past Speakers"
          highlightEyebrow
          lead={`${SPEAKERS.length} leaders from OEMs, Tier 1 suppliers, technology platforms and logistics providers spoke at ${PAST.venue}. Speakers for 2027 will be announced closer to the summit.`}
          image="/img/event/stage-procurement.jpg"
        />

        <section className="bg-bg py-16 md:py-24">
          <div className="container-x">
            <SpeakerGrid people={SPEAKERS} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
