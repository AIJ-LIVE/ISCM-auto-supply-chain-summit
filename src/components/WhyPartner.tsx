import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { WHY_PARTNER } from "@/lib/content";

export default function WhyPartner() {
  return (
    <section className="container-x py-16 md:py-24">
      <Reveal>
        <SectionHead
          title={<>Put <span className="gradient-text">your brand</span> in the room where decisions happen</>}
          lead={WHY_PARTNER.intro}
        />
      </Reveal>

    </section>
  );
}
