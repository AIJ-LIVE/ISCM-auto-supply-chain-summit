import Image from "next/image";
import Button, { Arrow } from "./Button";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { SPEAKERS, FEATURED_SPEAKERS, LINKS, type Speaker } from "@/lib/content";

// BTS-style square-portrait grid (grayscale, colour on hover).
export function SpeakerGrid({ people, mobileLimit }: { people: Speaker[]; mobileLimit?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {people.map((s, i) => (
        <Reveal
          as="li"
          key={s.img}
          delay={(i % 6) * 50}
          className={`group ${mobileLimit !== undefined && i >= mobileLimit ? "hidden sm:block" : ""}`}
        >
          {/* portrait inside a neon ring, like ISCM's speaker creatives */}
          <div className="speaker-ring mx-auto w-[86%]">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-surface">
              <Image
                src={`/img/speakers/${s.img}.jpg`}
                alt={s.name}
                fill
                sizes="(min-width:1024px) 14vw, (min-width:768px) 22vw, 44vw"
                className="object-cover grayscale transition duration-500 group-hover:grayscale-0"
              />
            </div>
          </div>
          <h3 className="mt-4 text-center text-[14px] font-semibold leading-snug text-ink">{s.name}</h3>
          <p className="mt-1 text-center text-[12.5px] leading-snug text-accent">{s.org}</p>
        </Reveal>
      ))}
    </ul>
  );
}

export default function Speakers() {
  const featured = FEATURED_SPEAKERS.map((slug) => SPEAKERS.find((s) => s.img === slug)).filter((s): s is Speaker => Boolean(s));
  return (
    <section id="speakers" className="container-x scroll-mt-20 py-16 md:py-24">
      <Reveal>
        <SectionHead
          eyebrow="2026 Speakers"
          title="Voices that led the 4th edition"
          lead="Supply chain heads from Maruti Suzuki, Ashok Leyland, Cummins, Volvo, Mercedes-Benz, Tata Motors and more took the stage in Pune. 2027 speakers will be announced in the run-up to the summit."
          action={
            <Button href={LINKS.speakers} variant="secondary">
              View all {SPEAKERS.length} Speakers <Arrow />
            </Button>
          }
        />
      </Reveal>

      <div className="mt-12">
        <SpeakerGrid people={featured} mobileLimit={6} />
      </div>
    </section>
  );
}
