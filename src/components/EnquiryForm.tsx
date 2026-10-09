"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/content";

const TOPICS = [
  { value: "delegate", label: "Attending as a delegate" },
  { value: "partner", label: "Partnership / sponsorship" },
  { value: "speaking", label: "Speaking opportunity" },
  { value: "report", label: "Request the 2026 report" },
  { value: "other", label: "Something else" },
];

const field =
  "mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-[16px] text-ink outline-none transition placeholder:text-muted focus:border-ink";

// Frontend only for now: composes an email to the ISCM team instead of posting to an API.
export default function EnquiryForm({ initialTopic }: { initialTopic?: string }) {
  const [topic, setTopic] = useState(TOPICS.some((x) => x.value === initialTopic) ? initialTopic! : "delegate");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const label = TOPICS.find((x) => x.value === topic)?.label ?? "Enquiry";
    const body = [
      `Name: ${d.get("name")}`,
      `Company: ${d.get("company")}`,
      `Designation: ${d.get("designation")}`,
      `Email: ${d.get("email")}`,
      `Phone: ${d.get("phone")}`,
      "",
      String(d.get("message") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Auto Supply Chain Summit 2027: ${label}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="text-[14px] font-medium text-ink sm:col-span-2">
        I&rsquo;m getting in touch about
        <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={field}>
          {TOPICS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </label>
      <label className="text-[14px] font-medium text-ink">
        Full name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="text-[14px] font-medium text-ink">
        Company
        <input name="company" required autoComplete="organization" className={field} />
      </label>
      <label className="text-[14px] font-medium text-ink">
        Designation
        <input name="designation" autoComplete="organization-title" className={field} />
      </label>
      <label className="text-[14px] font-medium text-ink">
        Work email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="text-[14px] font-medium text-ink sm:col-span-2">
        Phone
        <input name="phone" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="text-[14px] font-medium text-ink sm:col-span-2">
        Message
        <textarea name="message" rows={4} className={field} placeholder="Tell us a little about what you're looking for" />
      </label>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[14px] text-muted" aria-live="polite">
          {sent ? "Your email app should open with the details filled in." : "We usually reply within two working days."}
        </p>
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-7 text-[15.5px] font-medium text-bg transition hover:bg-white"
        >
          Send enquiry
        </button>
      </div>
    </form>
  );
}
