import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import CalendarCta from "@/components/CalendarCta";
import { AGENDA, EVENT, PAST } from "@/lib/content";

export const metadata: Metadata = {
  title: "Agenda",
  description: "How the day runs at the Auto Supply Chain Summit: theme address, four panels, partner talks and the ISCM Supply Chain Ranking & Awards.",
};

const TAG: Record<string, string> = { panel: "Panel", partner: "Partner talk", break: "Break", session: "Plenary" };

export default function AgendaPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow={`${EVENT.date} · ${EVENT.city}`}
          title="Agenda"
          lead={`The ${EVENT.edition.toLowerCase()} programme is being finalised. Below is the run of show from the ${PAST.edition.toLowerCase()} (${PAST.date}), the one-day format the summit follows.`}
        />

        <section className="bg-bg py-16 md:py-24">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow">Run of show</p>
                <h2 className="font-display mt-4 text-[2.2rem] leading-[1.02] font-semibold text-ink md:text-[2.6rem]">
                  One day, four panels, one ranking
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-ink-2">
                  Doors open at 8:00 for registration and breakfast. Sessions run from 9:30 and close with the ISCM Supply Chain Ranking &
                  Awards and a group photo at 18:00.
                </p>
                <p className="mt-6 rounded-xl border border-line bg-surface px-4 py-3 text-[14.5px] text-ink-2">
                  Times are shown in IST and reflect the 2026 edition. The 2027 schedule will be published here.
                </p>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-8" delay={100}>
              <ol className="overflow-hidden rounded-2xl border border-line bg-surface">
                {AGENDA.map((a) => (
                  <li
                    key={a.time}
                    className={`grid gap-1 border-b border-line px-5 py-5 last:border-b-0 sm:grid-cols-[150px_1fr] sm:gap-6 md:px-7 ${
                      a.kind === "break" ? "bg-bg/60" : ""
                    }`}
                  >
                    <time className="font-display tabular text-[1.15rem] font-semibold text-ink">{a.time}</time>
                    <div>
                      <span
                        className={`text-[12px] font-semibold uppercase tracking-[0.14em] ${a.kind === "panel" ? "text-red" : "text-muted"}`}
                      >
                        {TAG[a.kind]}
                      </span>
                      <p
                        className={`mt-1 leading-snug ${
                          a.kind === "panel" ? "text-[17.5px] font-semibold text-ink" : a.kind === "break" ? "text-[16px] text-ink-2" : "text-[16.5px] font-medium text-ink"
                        }`}
                      >
                        {a.title}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <CalendarCta />
      </main>
      <Footer />
    </>
  );
}
