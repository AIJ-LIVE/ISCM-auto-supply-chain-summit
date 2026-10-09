import Image from "next/image";
import Button, { Arrow } from "./Button";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { WHY_PARTNER, LINKS } from "@/lib/content";

export default function WhyPartner() {
  return (
    <section className="container-x py-16 md:py-24">
      <Reveal>
        <SectionHead
          eyebrow="Partner with Us"
          title={<>Put <span className="gradient-text">your brand</span> in the room where decisions happen</>}
          lead={WHY_PARTNER.intro}
          action={
            <Button href={LINKS.enquire}>
              Partner with Us <Arrow />
            </Button>
          }
        />
      </Reveal>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {WHY_PARTNER.cards.map((c, i) => (
          <Reveal as="li" key={c.title} delay={(i % 3) * 80} className="group overflow-hidden rounded-3xl border border-line bg-surface">
            <div className="relative aspect-[16/10] overflow-hidden bg-line">
              <Image
                src={c.img}
                alt={c.title}
                fill
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="p-6">
              <h3 className="font-display text-lg font-semibold text-ink">{c.title}</h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-ink-2">{c.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
