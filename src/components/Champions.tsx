import Reveal from "./Reveal";
import { CHAMPIONS, PAST } from "@/lib/content";

// Dark feature card in the Karnataka style: gradient orbs + facts grid.
export default function Champions() {
  const facts: { big: string; text: string }[] = [
    {
      big: "25 Champions across six categories",
      text: `The ISCM Supply Chain Ranking closed the ${PAST.edition.toLowerCase()} by recognising the manufacturers and suppliers setting the pace on supply chain performance.`,
    },
    ...CHAMPIONS.map((c) => ({ big: c.category, text: c.companies.join(" · ") })),
  ];

  return (
    <section id="champions" className="container-x scroll-mt-20 py-6 md:py-10">
      <div className="relative overflow-hidden rounded-[2rem] bg-dark px-6 py-14 text-white md:px-12 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(closest-side, rgb(var(--glow-2)), rgb(var(--glow-3)) 45%, transparent 75%)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-48 -left-24 h-[480px] w-[480px] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(closest-side, rgb(var(--glow-1)), transparent 75%)" }}
        />

        <div className="relative grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-white/50">ISCM Supply Chain Ranking</p>
            <h2 className="font-display mt-4 text-[2.2rem] leading-[1.02] font-semibold md:text-[2.9rem]">
              Auto Supply Chain <span className="gradient-text">Champions</span>
            </h2>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-white/60">
              Awarded at the {PAST.edition.toLowerCase()}, {PAST.date}. The next ranking will be revealed on stage in Pune at the 5th
              edition.
            </p>
          </Reveal>

          <ul className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:col-span-8">
            {facts.map((f, i) => (
              <Reveal
                as="li"
                key={f.big}
                delay={i * 70}
                className={`bg-dark-2 p-6 md:p-7 ${i === 0 ? "sm:col-span-2" : ""}`}
              >
                <div className={`font-display leading-none font-semibold ${i === 0 ? "text-[1.9rem] md:text-[2.4rem]" : "text-[1.25rem] md:text-[1.45rem]"}`}>
                  {i === 0 ? <span className="gradient-text">{f.big}</span> : f.big}
                </div>
                <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-white/60">{f.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
