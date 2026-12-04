import type { Metadata } from "next";
import RankingPage from "@/components/RankingPage";
import { AUTO_RANKING } from "@/lib/rankings";

export const metadata: Metadata = {
  title: "Automotive Supply Chain Rankings 2027",
  description:
    "ISCM India Automotive Supply Chain Rankings 2027 — benchmarking the supply chains driving India's automotive advantage. Champions recognised at the Auto Supply Chain Summit 2027, Pune.",
};

export default function RankingsPage() {
  return <RankingPage data={AUTO_RANKING} />;
}
