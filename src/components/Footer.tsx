import Logo from "./Logo";
import { LINKS, SECRETARIAT, SOCIALS, EVENT, SHOW_CHAMPIONS } from "@/lib/content";

const quick1 = [
  ["Home", "/"],
  ["About the Summit", "/#about"],
  ["Agenda", LINKS.agenda],
  ["Speakers", LINKS.speakers],
  ["Our Partners", LINKS.partner],
  ["Rankings 2027", "/rankings"],
];
const quick2 = [
  ...(SHOW_CHAMPIONS ? [["Champions", "/#champions"]] : []),
  ["Glimpses 2026", LINKS.gallery],
  ["Register", LINKS.register],
  ["Contact us", LINKS.contact],
  ["ISCM Forums", LINKS.iscm],
];

// `flush` drops the gap above the footer for pages that end on a short CTA band.
export default function Footer({ flush = false }: { flush?: boolean }) {
  return (
    <footer className={`border-t border-line bg-surface ${flush ? "" : "mt-16 md:mt-24"}`}>
      <div className="container-x py-14">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="light" linked />
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-ink-2">
              {EVENT.edition} · {EVENT.dates}
              <br />
              {EVENT.venue}
            </p>
            <div className="mt-6">
              <p className="eyebrow">Event Secretariat</p>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-2">
                <span className="font-medium text-ink">{SECRETARIAT.name}</span>
                <br />
                {SECRETARIAT.lines.map((l) => (
                  <span key={l}>
                    {l}
                    <br />
                  </span>
                ))}
                <a href={`tel:${SECRETARIAT.phone.replace(/\s/g, "")}`} className="hover:text-ink">
                  {SECRETARIAT.phone}
                </a>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <p className="eyebrow">Quick Links</p>
              <ul className="mt-4 space-y-2.5">
                {quick1.map(([l, h]) => (
                  <li key={l}>
                    <a href={h} className="text-[14px] text-ink-2 transition hover:text-ink">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">More</p>
              <ul className="mt-4 space-y-2.5">
                {quick2.map(([l, h]) => (
                  <li key={l}>
                    <a href={h} className="text-[14px] text-ink-2 transition hover:text-ink">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow">Follow Us</p>
            <p className="mt-4 text-[14px] leading-relaxed text-ink-2">Stay connected for the latest updates.</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center rounded-full border border-line px-3.5 text-[13px] font-medium text-ink-2 transition hover:border-ink hover:text-ink"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-[12.5px] text-muted md:flex-row md:items-center md:justify-between">
          <p>© {EVENT.year} {SECRETARIAT.name} All rights reserved.</p>
          <p>
            Designed and developed by{" "}
            <a href="https://www.aijugaad.co" target="_blank" rel="noopener" className="font-medium text-ink-2 hover:text-ink">
              AIJ LIVE
            </a>
          </p>
          <div className="flex gap-5">
            <a href={LINKS.iscm} className="hover:text-ink">
              iscmforums.com
            </a>
            <a href={LINKS.contact} className="hover:text-ink">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
