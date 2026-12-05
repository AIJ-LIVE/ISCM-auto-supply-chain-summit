const LINE_A = [
  "India's definitive auto supply chain summit",
  "12 February 2027",
  "Novotel Viman Nagar, Pune",
  "5th Edition",
  "By ISCM Forums",
];

const LINE_B = [
  "Procurement. Logistics. Planning. Decarbonisation.",
  "40+ speakers",
  "145+ supply chain leaders",
  "25 Auto Supply Chain Champions",
  "One day",
];

function StripText({ items }: { items: string[] }) {
  const seq = [...items, ...items, ...items];
  return (
    <>
      {seq.map((t, i) => (
        <span key={i} className="strip-text inline-flex items-center">
          {t}
          <span className="mx-5 inline-block h-1.5 w-1.5 rounded-full bg-[#0a0a0f]/70" aria-hidden />
        </span>
      ))}
    </>
  );
}

export default function Strips() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[220px] select-none md:h-[280px]">
      <div className="strip -rotate-[4deg] bg-lavender">
        <div className="marquee-track" style={{ ["--marquee-duration" as string]: "55s" }}>
          <div className="flex shrink-0">
            <StripText items={LINE_A} />
          </div>
          <div className="flex shrink-0">
            <StripText items={LINE_A} />
          </div>
        </div>
      </div>
      <div className="strip rotate-[4deg] bg-pink">
        <div className="marquee-track reverse" style={{ ["--marquee-duration" as string]: "65s" }}>
          <div className="flex shrink-0">
            <StripText items={LINE_B} />
          </div>
          <div className="flex shrink-0">
            <StripText items={LINE_B} />
          </div>
        </div>
      </div>
    </div>
  );
}
