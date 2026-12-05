import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Background photo; pass null for a plain black banner. */
  image?: string | null;
  children?: ReactNode;
  /** Show the eyebrow as a bright accent pill instead of muted small caps. */
  highlightEyebrow?: boolean;
  /** CSS object-position for the background photo (default keeps faces in frame). */
  imagePosition?: string;
  /** "soft" keeps designed artwork visible (dark only behind the text on the left). */
  overlay?: "strong" | "soft";
};

export default function PageHeader({ eyebrow, title, lead, image = "/img/event/stage-planning.jpg", children, highlightEyebrow, imagePosition = "50% 28%", overlay = "strong" }: Props) {
  return (
    <section className={`relative overflow-hidden text-white ${image ? "bg-dark" : "border-b border-line bg-bg"}`}>
      {image ? (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="hero-photo object-cover" style={{ objectPosition: imagePosition }} />
          {overlay === "soft" ? (
            <>
              <div aria-hidden className="absolute inset-0 bg-dark/72 md:hidden" />
              <div
                aria-hidden
                className="absolute inset-0 hidden md:block"
                style={{ background: "linear-gradient(90deg, rgb(8 8 10) 0%, rgb(8 8 10 / 0.85) 28%, rgb(8 8 10 / 0.3) 55%, transparent 75%)" }}
              />
            </>
          ) : (
            <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-dark via-dark/90 to-dark/50" />
          )}
        </>
      ) : null}
      <div className="container-x relative pb-14 pt-16 md:pb-20 md:pt-24">
        {highlightEyebrow ? (
          <p className="inline-flex items-center rounded-full border border-accent/60 bg-accent/15 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-accent md:text-[14px]">
            {eyebrow}
          </p>
        ) : (
          <p className="eyebrow text-white/60">{eyebrow}</p>
        )}
        <h1 className="font-display mt-4 max-w-4xl text-[2.8rem] leading-[0.98] font-bold md:text-[4rem] lg:text-[4.6rem]">{title}</h1>
        {lead ? <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-white/70 md:text-[18px]">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}
