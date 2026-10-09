import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import { CONTACT, EVENT } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact ISCM Forums about registering, speaking or partnering at the 5th Auto Supply Chain Summit, Pune.",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string | string[] }> }) {
  const { topic } = await searchParams;
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow="Contact"
          title="Let's talk"
          lead={`Questions about attending, speaking or partnering at the ${EVENT.edition.toLowerCase()}? The ISCM Forums team is happy to help.`}
          image="/img/event/audience.jpg"
        />

        <section id="enquiry" className="scroll-mt-20 bg-bg py-16 md:py-24">
          <div className="container-x grid gap-10 lg:grid-cols-12">
            <Reveal className="space-y-4 lg:col-span-4">
              <div className="rounded-2xl border border-line bg-surface p-6">
                <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Call us</p>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="font-display mt-2 block text-[1.6rem] font-semibold text-ink hover:text-red">
                  {CONTACT.phone}
                </a>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-6">
                <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Email us</p>
                <a href={`mailto:${CONTACT.email}`} className="mt-2 block break-words text-[17px] font-semibold text-ink hover:text-red">
                  {CONTACT.email}
                </a>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-6">
                <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Visit us</p>
                <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2">
                  <span className="font-semibold text-ink">{CONTACT.company}</span>
                  {CONTACT.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </p>
              </div>
            </Reveal>

            <Reveal className="rounded-3xl border border-line bg-surface p-6 md:p-10 lg:col-span-8" delay={100}>
              <h2 className="font-display text-[2rem] leading-tight font-semibold text-ink md:text-[2.4rem]">Send us an enquiry</h2>
              <p className="mt-2 mb-8 text-[16px] text-ink-2">Pick a topic and we will route it to the right person.</p>
              <EnquiryForm initialTopic={typeof topic === "string" ? topic : undefined} />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
