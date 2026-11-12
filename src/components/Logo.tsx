import Image from "next/image";
import Link from "next/link";
import { LINKS } from "@/lib/content";

// Redrawn from the 4th-edition summit mark (gauge ring + car roofline) so it carries no
// edition number. Swap for the official 5th-edition vector once ISCM supplies it.
export function Emblem({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const body = tone === "light" ? "#ffffff" : "#121418";
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden fill="none" strokeLinecap="round">
      <path d="M13.6 50.4A26 26 0 0 1 45 9.5" style={{ stroke: "var(--accent)" }} strokeWidth="4.5" />
      <path d="M48.6 11.9A26 26 0 0 1 57.1 25.3" stroke="#9a9ea6" strokeWidth="4.5" />
      <g style={{ stroke: "var(--accent)" }} strokeWidth="2">
        <path d="M13.2 38.8l-2.8 1" />
        <path d="M11.6 28.4l-3-0.5" />
        <path d="M14.6 18.6l-2.5-1.8" />
        <path d="M21.4 11.6l-1.6-2.6" />
      </g>
      <path d="M8 43c9-9 20-15.5 34-15.5 8 0 14.5 3.4 19 9" stroke={body} strokeWidth="3.4" />
      <path d="M22 44.5h31" style={{ stroke: "var(--accent)" }} strokeWidth="2.6" />
    </svg>
  );
}

export default function Logo({
  tone = "dark",
  withIscm = true,
  iscmFirst = false,
  linked = false,
}: {
  tone?: "dark" | "light";
  withIscm?: boolean;
  iscmFirst?: boolean;
  /** summit mark links home, ISCM mark links to iscmforums.com */
  linked?: boolean;
}) {
  const light = tone === "light";
  const summit = (
    <span className="flex items-center gap-2">
      <Emblem className="h-10 w-10 shrink-0 md:h-11 md:w-11" tone={tone} />
      <span className="font-display flex flex-col text-[15px] leading-[0.95] font-bold uppercase tracking-[0.04em] md:text-[17px]">
        <span className={light ? "text-white" : "text-ink"}>Auto Supply</span>
        <span className="text-accent">Chain Summit</span>
      </span>
    </span>
  );
  const iscm = (
    <Image
      src={light ? "/img/iscm-logo-light.png" : "/img/iscm-logo.png"}
      alt="ISCM Forums"
      width={1536}
      height={800}
      className="hidden h-11 w-auto sm:block md:h-12"
    />
  );
  return (
    <span className={`flex items-center gap-3 md:gap-4 ${iscmFirst ? "flex-row-reverse" : ""}`}>
      {linked ? (
        <Link href="/" aria-label="Auto Supply Chain Summit 2027, home" className="shrink-0">
          {summit}
        </Link>
      ) : (
        summit
      )}
      {withIscm ? (
        <>
          <span className={`hidden h-10 w-px sm:block ${light ? "bg-white/25" : "bg-line-strong"}`} aria-hidden />
          {linked ? (
            <a href={LINKS.iscm} target="_blank" rel="noopener noreferrer" aria-label="ISCM Forums website" className="shrink-0">
              {iscm}
            </a>
          ) : (
            iscm
          )}
        </>
      ) : null}
    </span>
  );
}
