import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
};

export default function SectionHead({ eyebrow, title, lead, action, dark, align = "left" }: Props) {
  const center = align === "center";
  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${center ? "md:flex-col md:items-center text-center" : ""}`}
    >
      <div className={`max-w-3xl ${center ? "mx-auto" : ""}`}>
        {eyebrow ? <p className={`eyebrow ${dark ? "text-white/50" : ""}`}>{eyebrow}</p> : null}
        <h2
          className={`font-display ${eyebrow ? "mt-4" : ""} text-[2rem] leading-[1.05] font-semibold md:text-[2.75rem] lg:text-[3.25rem] ${dark ? "text-white" : "text-ink"}`}
        >
          {title}
        </h2>
        {lead ? (
          <p className={`mt-5 max-w-2xl text-[15px] leading-relaxed md:text-base ${dark ? "text-white/65" : "text-ink-2"}`}>
            {lead}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
