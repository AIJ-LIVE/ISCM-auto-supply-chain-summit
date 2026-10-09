import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "light" | "dark" | "outline-light";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue";

const variants = {
  primary: "bg-ink text-bg hover:bg-white hover:-translate-y-px",
  secondary: "bg-transparent text-ink border border-line-strong hover:border-ink hover:-translate-y-px",
  ghost: "bg-transparent text-ink underline underline-offset-4 decoration-line-strong hover:decoration-ink px-0",
  light: "bg-surface text-ink hover:bg-line hover:-translate-y-px",
  // aliases kept for the inner pages
  dark: "bg-ink text-bg hover:bg-white hover:-translate-y-px",
  "outline-light": "bg-transparent text-ink border border-line-strong hover:border-ink hover:-translate-y-px",
};

const sizes = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-7 text-[15px]",
};

export default function Button({ href, children, variant = "primary", size = "md", className = "", external }: Props) {
  const ext = external ?? /^https?:/.test(href);
  return (
    <a
      href={href}
      target={ext ? "_blank" : undefined}
      rel={ext ? "noopener noreferrer" : undefined}
      className={`${base} ${variants[variant]} ${variant === "ghost" ? "" : sizes[size]} ${className}`}
    >
      {children}
    </a>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`h-3.5 w-3.5 ${className}`}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
