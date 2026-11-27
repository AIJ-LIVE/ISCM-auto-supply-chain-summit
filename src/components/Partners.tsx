import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import Button, { Arrow } from "./Button";
import { COMPANIES, LINKS, PAST_SPONSORS } from "@/lib/content";

type Tile = { name: string; url: string; logo?: string };

// White logo box. Companies without a logo file yet show their name instead.
export function LogoTile({ p, large }: { p: Tile; large?: boolean }) {
  const box = `logo-tile flex shrink-0 items-center justify-center rounded-2xl px-5 ${large ? "h-24 w-52" : "h-20 w-44"}`;
  const inner = p.logo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/img/partners/${p.logo}`} alt={p.name} loading="lazy" className={`${large ? "max-h-14" : "max-h-12"} w-auto max-w-[80%] object-contain`} />
  ) : (
    <span className="font-display text-center text-[15px] leading-tight font-semibold text-[#121418]">{p.name}</span>
  );
  return p.url ? (
    <a href={p.url} target="_blank" rel="noopener noreferrer" title={p.name} className={box}>
      {inner}
    </a>
  ) : (
    <div title={p.name} className={box}>
      {inner}
    </div>
  );
}

// Past sponsors as one auto-scrolling belt of logo boxes (pauses on hover).
// The list is doubled so the loop is seamless; used on the home and partners pages.
export function SponsorBelt({ large }: { large?: boolean }) {
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_5%,black_95%,transparent)]">
      <ul className="marquee-track" style={{ ["--marquee-duration" as string]: `${PAST_SPONSORS.length * 4.5}s` }}>
        {[...PAST_SPONSORS, ...PAST_SPONSORS].map((p, i) => (
          <li key={`${p.name}-${i}`} className="shrink-0 pr-4" aria-hidden={i >= PAST_SPONSORS.length || undefined}>
            <LogoTile p={p} large={large} />
          </li>
        ))}
      </ul>
    </div>
  );
}


// Two slow-scrolling pill rows (pause on hover), also used by the partners and recap pages.
export function CompanyMarquee() {
  const half = Math.ceil(COMPANIES.length / 2);
  const rows = [COMPANIES.slice(0, half), COMPANIES.slice(half)];
  return (
    <div className="space-y-2.5">
      {rows.map((row, r) => (
        <div key={r} className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
          <div
            className={`marquee-track gap-2.5 ${r ? "reverse" : ""}`}
            style={{ ["--marquee-duration" as string]: `${r ? 120 : 135}s` }}
          >
            {[...row, ...row].map((c, i) => (
              <span
                key={`${c}-${i}`}
                aria-hidden={i >= row.length || undefined}
                className="shrink-0 whitespace-nowrap rounded-full border border-line-strong bg-surface px-4 py-2 text-[15px] font-medium text-ink transition hover:border-accent"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-line py-8 md:grid-cols-12 md:items-center">
      <p className="eyebrow md:col-span-2">{label}</p>
      <div className="min-w-0 md:col-span-10">{children}</div>
    </div>
  );
}

export default function Partners() {
  return (
    <section id="partners" className="container-x scroll-mt-20 py-16 md:py-24">
      <Reveal>
        <SectionHead
          eyebrow="We Acknowledge Support of"
          title="Backed by the platforms that move the industry"
          action={
            <Button href={LINKS.partner} variant="secondary">
              Partner with Us <Arrow />
            </Button>
          }
        />
      </Reveal>

      <Reveal className="mt-12">
        <Group label="Past Sponsors">
          <SponsorBelt />
        </Group>
        <Group label="Past Participants">
          <CompanyMarquee />
        </Group>
      </Reveal>
    </section>
  );
}
