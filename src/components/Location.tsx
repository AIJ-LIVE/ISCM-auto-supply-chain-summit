import Button, { Arrow } from "./Button";
import Reveal from "./Reveal";
import { EVENT, LINKS } from "@/lib/content";

export default function Location() {
  return (
    <section id="location" className="container-x scroll-mt-20 py-6 md:py-10">
      <Reveal>
        <div className="grid gap-10 overflow-hidden rounded-[2rem] border border-line bg-surface p-8 md:grid-cols-12 md:p-12">
          <div className="md:col-span-7">
            <p className="eyebrow">Event Location</p>
            <h2 className="font-display mt-4 text-[2rem] leading-[1.05] font-semibold text-ink md:text-[2.6rem]">
              {EVENT.venue}
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-2">{EVENT.address}</p>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <Button href={LINKS.register}>
                Book Your Slot <Arrow />
              </Button>
              <Button href={EVENT.mapUrl} variant="secondary">
                Get Directions
              </Button>
              <Button href={LINKS.enquiry} variant="secondary">
                Enquiry
              </Button>
            </div>
          </div>
          <dl className="grid gap-6 border-t border-line pt-8 md:col-span-5 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <div>
              <dt className="eyebrow">Date</dt>
              <dd className="font-display mt-2 text-2xl font-semibold text-ink">{EVENT.dates}</dd>
            </div>
            <div>
              <dt className="eyebrow">Time</dt>
              <dd className="font-display mt-2 text-2xl font-semibold text-ink">{EVENT.time}</dd>
            </div>
            <div>
              <dt className="eyebrow">Format</dt>
              <dd className="font-display mt-2 text-2xl font-semibold text-ink">
                One day <span className="text-magenta">·</span> In person
              </dd>
            </div>
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
