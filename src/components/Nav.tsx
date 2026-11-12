"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { NAV, LINKS } from "@/lib/content";

// Site nav (client mock-up + feedback Nov 2026): one "The Summit" dropdown,
// then direct tabs, with a single outlined Register button on the right.
// Contact is one link (no dropdown) and there is no Recognition tab.
const V2_LINKS = [
  { label: "Agenda", href: "/agenda" },
  { label: "Speakers", href: "/speakers" },
  { label: "Our Partners", href: "/partners" },
  { label: "Glimpses 2026", href: "/gallery" },
  { label: "Venue", href: "/#location" },
  { label: "Contact", href: "/contact" },
];

export default function Nav({ variant = "v2" }: { variant?: "default" | "v2" }) {
  const v2 = variant === "v2";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled ? "bg-bg/80 backdrop-blur-xl border-b border-line" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <div className="flex shrink-0 items-center">
          <Logo tone="light" iscmFirst={v2} linked />
        </div>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {(v2 ? NAV.slice(0, 1) : NAV).map((group) => (
            <div key={group.label} className="group relative">
              <button
                type="button"
                className="flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-3 text-[13.5px] font-medium text-ink-2 transition hover:text-ink"
              >
                {group.label}
                <svg className="h-3 w-3 opacity-50 transition group-hover:rotate-180" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M3 4.5l3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <ul className="min-w-[240px] rounded-2xl border border-line bg-surface p-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]">
                  {group.items.map((it) => (
                    <li key={it.label}>
                      <a
                        href={it.href}
                        className="block rounded-xl px-3.5 py-2.5 text-[13.5px] text-ink-2 transition hover:bg-bg hover:text-ink"
                      >
                        {it.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          {v2
            ? V2_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="flex h-10 items-center whitespace-nowrap rounded-full px-3 text-[13.5px] font-medium text-ink-2 transition hover:text-ink"
                >
                  {l.label}
                </a>
              ))
            : null}
        </nav>

        {v2 ? (
          <a
            href={LINKS.register}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-white/60 px-5 text-[14px] font-medium text-ink transition hover:border-white hover:bg-white/5 xl:inline-flex"
          >
            Register <span aria-hidden>&rarr;</span>
          </a>
        ) : (
          <div className="hidden items-center gap-2 xl:flex">
            <a href={LINKS.partner} className="h-10 whitespace-nowrap rounded-full px-4 text-[13.5px] font-medium leading-10 text-ink-2 transition hover:text-ink">
              Partner with Us
            </a>
            <a
              href={LINKS.register}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-full bg-ink px-5 text-[13.5px] font-medium text-bg transition hover:bg-white"
            >
              Register
            </a>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className="relative block h-3 w-4">
            <span className={`absolute left-0 top-0 h-px w-4 bg-ink transition ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[6px] h-px w-4 bg-ink transition ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-3 h-px w-4 bg-ink transition ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {open ? (
        <div className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-line bg-bg xl:hidden">
          <div className="container-x py-4">
            {(v2 ? NAV.slice(0, 1) : NAV).map((group) => (
              <details key={group.label} className="group border-b border-line py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-base font-medium">
                  {group.label}
                  <span className="text-muted transition group-open:rotate-45">+</span>
                </summary>
                <ul className="pb-3">
                  {group.items.map((it) => (
                    <li key={it.label}>
                      <a href={it.href} onClick={() => setOpen(false)} className="block py-2 text-[15px] text-ink-2">
                        {it.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            {v2
              ? V2_LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-4 text-base font-medium"
                  >
                    {l.label}
                  </a>
                ))
              : null}
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={LINKS.register}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center justify-center rounded-full bg-ink text-[15px] font-medium text-bg"
              >
                Register
              </a>
              {v2 ? null : (
                <a href={LINKS.partner} onClick={() => setOpen(false)} className="flex h-12 items-center justify-center rounded-full border border-line-strong text-[15px] font-medium">
                  Partner with Us
                </a>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
