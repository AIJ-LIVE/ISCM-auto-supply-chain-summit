import Button, { Arrow } from "./Button";
import Reveal from "./Reveal";
import { EVENT, LINKS } from "@/lib/content";

export default function CalendarCta() {
  return (
    <section className="bg-bg pb-16 md:pb-24">
      <div className="container-x">
        <Reveal>
          <div className="grid gap-10 overflow-hidden rounded-3xl border border-line bg-surface p-8 md:grid-cols-12 md:p-12">
            <div className="md:col-span-7">
              <p className="eyebrow">Mark your calendar</p>
              <h2 className="font-display mt-4 text-[2.3rem] leading-[1.02] font-semibold text-ink md:text-[3rem]">
                See you in {EVENT.city} for the {EVENT.edition.toLowerCase()}
              </h2>
              <p className="mt-4 max-w-md text-[16.5px] leading-relaxed text-ink-2">
                Registrations are open. Book your seat early, or talk to us about speaking and partnership opportunities.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={LINKS.register}>
                  Register your interest <Arrow />
                </Button>
                <Button href={LINKS.calendar} variant="secondary">
                  Add to calendar
                </Button>
              </div>
            </div>
            <dl className="grid content-center gap-6 border-t border-line pt-8 md:col-span-5 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <div>
                <dt className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Date</dt>
                <dd className="font-display mt-1.5 text-[1.9rem] font-semibold text-ink">{EVENT.date}</dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Where</dt>
                <dd className="font-display mt-1.5 text-[1.9rem] font-semibold text-ink">{EVENT.city}, Maharashtra</dd>
                <dd className="mt-1 text-[14.5px] text-ink-2">{EVENT.venue}</dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Format</dt>
                <dd className="font-display mt-1.5 text-[1.9rem] font-semibold text-ink">One day, in person</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
