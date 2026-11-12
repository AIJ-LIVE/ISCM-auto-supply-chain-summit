import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

// Client preview of the second hero design; kept out of search results.
export const metadata: Metadata = {
  title: "Home (hero option 2)",
  robots: { index: false, follow: false },
};

export default function HeroTwoPreview() {
  return <HomePage hero={2} />;
}
