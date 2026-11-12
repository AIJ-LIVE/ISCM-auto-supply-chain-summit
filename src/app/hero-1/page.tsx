import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

// The original centred poster hero, kept for reference now that hero 2 is the
// home page; kept out of search results.
export const metadata: Metadata = {
  title: "Home (hero option 1)",
  robots: { index: false, follow: false },
};

export default function HeroOnePreview() {
  return <HomePage hero={1} />;
}
