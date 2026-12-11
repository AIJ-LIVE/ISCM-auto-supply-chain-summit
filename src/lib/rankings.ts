// ISCM ranking pages. Every ranking uses the same page layout (components/RankingPage.tsx);
// only the industry context below changes. To add another industry, copy AUTO_RANKING,
// change the copy and add a route that renders <RankingPage data={...} />.
// Source for the auto ranking: client's "AutoSCM_2027_Rankings_Website_Proposal.docx" (Dec 2026).

export type RankingTileIcon = "oem" | "components" | "ev" | "tyres" | "electronics" | "logistics";
export type RankingDimensionIcon = "performance" | "excellence" | "innovation" | "future";

export type RankingContent = {
  slug: string;
  eyebrow: string;
  title: string;
  tagline: string;
  lead: string;
  heroImage: string;
  about: { title: string; paragraphs: string[] };
  universe: { title: string; lead: string; tiles: { icon: RankingTileIcon; title: string; covers: string[] }[] };
  dimensions: { title: string; lead: string; items: { icon: RankingDimensionIcon; title: string; text: string }[] };
  methodology: { title: string; paragraphs: string[]; steps: string[] };
  recognition: { title: string; text: string; categories: string[] };
  whyParticipate: string[];
  pastChampions: {
    title: string;
    text: string;
    linkLabel: string;
    href: string;
    // Set to false to hide the company list (e.g. while a new year's results are being verified).
    verified: boolean;
    // `ranked` groups list companies in rank order (rank 1 first); unranked groups are shown as a list.
    groups: { category: string; ranked: boolean; companies: string[] }[];
  };
  closing: { title: string; text: string };
  initiative: { text: string; href: string; label: string };
};

export const AUTO_RANKING: RankingContent = {
  slug: "rankings",
  eyebrow: "ISCM India · Rankings 2027",
  title: "Automotive Supply Chain Rankings 2027",
  tagline: "Benchmarking the Supply Chains Driving India's Automotive Advantage",
  lead: "Recognising India's most competitive, resilient, innovative and future-ready automotive supply chains.",
  heroImage: "/img/heroes/rankings-tire-banner-wide.jpg",
  about: {
    title: "Identifying India's Best Automotive Supply Chains",
    paragraphs: [
      "India's automotive industry is at a defining moment. Electrification, localisation, changing global trade dynamics, digital transformation and evolving customer expectations are fundamentally reshaping automotive supply chains.",
      "As India emerges as a global automotive manufacturing hub, supply chain capabilities will increasingly determine the competitiveness of its automotive enterprises.",
      "The ISCM India Automotive Supply Chain Rankings 2027 seek to identify and celebrate organisations that have transformed their supply chains into a source of sustainable competitive advantage.",
      "Building on ISCM's India Supply Chain Ranking initiative, this sector-focused research brings together business performance, operational excellence, supply chain maturity and future readiness.",
    ],
  },
  universe: {
    title: "Our Research Universe",
    lead: "Capturing the entire automotive ecosystem.",
    tiles: [
      { icon: "oem", title: "Vehicle Manufacturers", covers: ["Passenger and commercial vehicles", "Two- and three-wheelers"] },
      { icon: "components", title: "Automotive Components", covers: ["Tier I manufacturers", "Tier II manufacturers"] },
      { icon: "ev", title: "EV & Batteries", covers: ["Electric vehicle manufacturers", "Battery and energy storage companies"] },
      { icon: "tyres", title: "Tyres", covers: ["Tyre manufacturers"] },
      { icon: "electronics", title: "Electronics & Semiconductors", covers: ["Automotive electronics", "Semiconductor ecosystems"] },
      { icon: "logistics", title: "Logistics & Aftermarket", covers: ["Automotive logistics service providers", "Automotive aftermarket businesses"] },
    ],
  },
  dimensions: {
    title: "What Makes a Winning Automotive Supply Chain?",
    lead: "ISCM's research seeks to understand how leading automotive enterprises translate supply chain capabilities into superior business outcomes. The assessment encompasses four dimensions.",
    items: [
      {
        icon: "performance",
        title: "Business Performance",
        text: "Revenue growth, EBITDA growth and profitability, inventory turns, procurement efficiency, cash-to-cash conversion and working capital productivity.",
      },
      {
        icon: "excellence",
        title: "Supply Chain Excellence",
        text: "Integrated planning, S&OP and IBP, strategic sourcing, supplier development, manufacturing networks, logistics and execution excellence.",
      },
      {
        icon: "innovation",
        title: "Transformation and Innovation",
        text: "Digital maturity, artificial intelligence, automation, visibility and decision intelligence.",
      },
      {
        icon: "future",
        title: "Future Readiness",
        text: "Resilience, localisation, sustainability, global integration, organisational agility and capability building.",
      },
    ],
  },
  methodology: {
    title: "A Research-Led Ranking Methodology",
    paragraphs: [
      "The ISCM ranking framework integrates quantitative business performance with qualitative assessments of supply chain practices and leadership capabilities. The evaluation draws upon financial disclosures, annual reports, industry benchmarking, structured assessments and leadership interactions.",
      "The objective is not simply to identify the largest automotive enterprises, but to recognise those that demonstrate a superior ability to leverage their supply chains for competitive advantage.",
    ],
    steps: [
      "Identification and segmentation of automotive ecosystem companies.",
      "Quantitative assessment using annual reports and financial disclosures.",
      "Sector-specific benchmarking and performance analysis.",
      "Qualitative assessment of supply chain maturity and capabilities.",
      "Leadership interactions and validation of emerging insights.",
      "Composite assessment and identification of Automotive Supply Chain Champions.",
    ],
  },
  recognition: {
    title: "Celebrating Automotive Supply Chain Excellence",
    text: "The ISCM Automotive Supply Chain Champions will be recognised at the Auto Supply Chain Summit 2027 in Pune, bringing together India's leading automotive manufacturers, supply chain professionals, technology innovators and ecosystem partners.",
    categories: [
      "India's Top Automotive Supply Chain Champions",
      "Automotive Supply Chain Icons",
      "Sectoral Supply Chain Champions",
      "Emerging Supply Chain Outperformers",
      "Functional Supply Chain Excellence Champions — planning, procurement, logistics, digital innovation and sustainability",
    ],
  },
  whyParticipate: [
    "Benchmark your supply chain against industry peers.",
    "Understand emerging best practices and capability gaps.",
    "Showcase your organisation's supply chain transformation.",
    "Gain recognition for outstanding supply chain performance.",
    "Become part of India's automotive supply chain leadership community.",
  ],
  pastChampions: {
    title: "India's Automotive Supply Chain Leaders",
    text: "Explore the automotive enterprises recognised through previous editions of the ISCM India Supply Chain Rankings. Discover the organisations setting new benchmarks in supply chain excellence.",
    linkLabel: "Explore Past Rankings",
    href: "https://iscmranking.com/",
    verified: true,
    // Official list sent by ISCM Forums (email, Dec 2026).
    groups: [
      {
        category: "Automobile Manufacturers",
        ranked: true,
        companies: ["Maruti Suzuki India Limited", "Ashok Leyland Ltd.", "Mahindra & Mahindra Limited", "Force Motors Limited", "Eicher Motors"],
      },
      {
        category: "Auto Ancillary (Large Companies)",
        ranked: true,
        companies: [
          "Schaeffler India Limited",
          "Shriram Pistons & Rings Limited",
          "Exide Industries Ltd.",
          "Bharat Forge Ltd.",
          "Gabriel India Limited",
          "Pricol Ltd.",
          "Sandhar Technologies Limited",
          "Craftsman Automation Limited",
          "JBM Auto Ltd.",
          "Amara Raja Energy & Mobility Ltd.",
        ],
      },
      { category: "Tyre Manufacturers", ranked: true, companies: ["CEAT Limited", "Apollo Tyres Ltd.", "Goodyear India Ltd.", "JK Tyre & Industries Ltd."] },
      { category: "Two Wheeler Manufacturer", ranked: false, companies: ["Hero MotoCorp Limited"] },
      {
        category: "Mid-Sized Companies",
        ranked: false,
        companies: [
          "Autoline Industries Limited",
          "Automotive Stampings and Assemblies Limited",
          "Lumax Auto Technology Limited",
          "Precision Camshafts Ltd.",
          "Suprajit Engineering Limited",
        ],
      },
    ],
  },
  closing: {
    title: "Be Part of India's Automotive Supply Chain Transformation",
    text: "Join India's leading automotive enterprises in shaping a globally competitive, intelligent, resilient and sustainable automotive supply chain ecosystem.",
  },
  initiative: {
    text: "A research initiative by the Institute of Supply Chain Management (ISCM).",
    href: "https://iscmranking.com/",
    label: "iscmranking.com",
  },
};
