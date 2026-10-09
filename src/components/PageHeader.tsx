import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  image?: string;
  children?: ReactNode;
};

export default function PageHeader({ eyebrow, title, lead, image = "/img/event/stage-planning.jpg", children }: Props) {
  return (
    <section className="relative overflow-hidden bg-dark text-white">
      <Image src={image} alt="" fill priority sizes="100vw" className="hero-photo" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-dark via-dark/90 to-dark/50" />
      <div className="container-x relative pb-14 pt-16 md:pb-20 md:pt-24">
        <p className="eyebrow text-white/60">{eyebrow}</p>
        <h1 className="font-display mt-4 max-w-4xl text-[2.8rem] leading-[0.98] font-bold md:text-[4rem] lg:text-[4.6rem]">{title}</h1>
        {lead ? <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-white/70 md:text-[18px]">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}
