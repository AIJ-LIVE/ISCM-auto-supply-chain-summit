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

    </section>
  );
}
