// All site copy lives here. Source: ISCM Forums "4th Auto Report 2026.pdf"
// plus the previous autosupplychainsummit.com site (agenda, partner copy, contact details).

export const EVENT = {
  name: "Auto Supply Chain Summit",
  edition: "5th Edition",
  year: 2027,
  date: "12 February 2027",
  dates: "12 February 2027",
  dateShort: "12 Feb 2027",
  start: "2027-02-12T08:00:00+05:30",
  time: "08:00 – 18:00 IST",
  city: "Pune",
  venue: "Pune, Maharashtra",
  address: "Venue to be announced. The 4th edition was hosted at Hotel Novotel, Pune.",
  mapUrl: "https://www.google.com/maps/place/Pune,+Maharashtra",
  organiser: "ISCM Forums",
  organiserFull: "Institute of Supply Chain Management",
  tagline:
    "Resilient sourcing, smarter logistics and a decarbonised value chain — India's automotive supply chain leaders, in one room for a day.",
};

export const PAST = {
  edition: "4th Edition",
  date: "6 March 2026",
  venue: "Hotel Novotel, Pune",
};

export const LINKS = {
  register: "https://docs.google.com/forms/d/e/1FAIpQLSeJ5ttLzpLJN7ZPzbLAvQ91F_7-eUri_sx14FPa7MJnNPGJDg/viewform",
  partner: "/partners",
  enquire: "/partners#enquire",
  report: "/contact?topic=report#enquiry",
  speak: "/contact?topic=speaking#enquiry",
  enquiry: "/contact#enquiry",
  contact: "/contact",
  agenda: "/agenda",
  speakers: "/speakers",
  recap: "/recap",
  gallery: "/gallery",
  iscm: "https://iscmforums.com/",
  calendar:
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=5th%20Auto%20Supply%20Chain%20Summit%202027&dates=20270212T023000Z/20270212T123000Z&location=Pune%2C%20India&details=ISCM%20Forums%20%E2%80%94%20www.autosupplychainsummit.com",
};

// The "ISCM Supply Chain Ranking / Auto Supply Chain Champions" section is hidden
// unless this is explicitly turned on. See the note at the top of .env.
// Which hero the home page uses: 1 = centred poster hero with photo slideshow,
// 2 = neon automotive scene from the client mock-up (preview at /hero-2).
export const HOME_HERO: 1 | 2 = 1;

export const SHOW_CHAMPIONS = process.env.NEXT_PUBLIC_SHOW_CHAMPIONS === "true";

export const NAV = [
  {
    label: "The Summit",
    items: [
      { label: "About the summit", href: "/#about" },
      { label: "2026 in numbers", href: "/#stats" },
      { label: "Who will attend", href: "/#attend" },
    ],
  },
  {
    label: "Agenda",
    items: [
      { label: "Run of show", href: "/agenda" },
      { label: "Thematic tracks", href: "/#tracks" },
    ],
  },
  {
    label: "Speakers",
    items: [
      { label: "2026 speakers", href: "/speakers" },
      { label: "Speak at the summit", href: LINKS.speak },
    ],
  },
  {
    label: "Recognition",
    items: [
      ...(SHOW_CHAMPIONS ? [{ label: "Auto Supply Chain Champions", href: "/#champions" }] : []),
      { label: "2026 recap", href: "/recap" },
      { label: "Photo gallery", href: "/gallery" },
    ],
  },
  {
    label: "Partners",
    items: [
      { label: "Our partners", href: "/#partners" },
      { label: "Event spectrum", href: "/partners#spectrum" },
      { label: "Why partner", href: "/partners" },
      { label: "Enquire about partnering", href: "/partners#enquire" },
    ],
  },
  {
    label: "Contact",
    items: [
      { label: "Send an enquiry", href: "/contact#enquiry" },
      { label: "Contact details", href: "/contact" },
      { label: "ISCM Forums", href: LINKS.iscm },
    ],
  },
];

export const CONTACT = {
  phone: "+91 83696 46846",
  email: "jesal.tanna@iscmindia.net",
  company: "Institute of Supply Chain & Management Pvt. Ltd.",
  address: ["204, Lotus Business Park, Ram Baug Lane,", "Off S V Road, Malad West,", "Mumbai, Maharashtra 400 064"],
};

export const SECRETARIAT = {
  name: CONTACT.company,
  lines: [...CONTACT.address, CONTACT.email],
  phone: CONTACT.phone,
};

// Social links pending from the client — update the hrefs when ISCM shares them.
export const SOCIALS = [
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "X", href: "#" },
  { label: "Facebook", href: "#" },
];

export const STATS = [
  { value: 40, suffix: "+", label: "Speakers on stage" },
  { value: 145, suffix: "+", label: "Supply chain leaders in the room" },
  { value: 25, suffix: "", label: "Auto Supply Chain Champions" },
  { value: 216762, suffix: "", label: "Social impressions" },
];

export const WELCOME = {
  title: "India's automotive supply chain, in one room.",
  paragraphs: [
    "The Auto Supply Chain Summit from ISCM Forums is where industry leaders, innovators and experts converge to explore cutting-edge solutions and strategies shaping the future of automotive supply chains. The sector faces unprecedented challenges — from navigating global disruptions to transforming supply chain practices through digital innovation and sustainability.",
    "Speakers share how they navigate fragmented supply chains, leverage advanced technologies and manage regulatory compliance in a rapidly evolving industry. Whether you're localising supply chains, boosting indigenous innovation or staying ahead of emission standards, this is a must-attend for automotive professionals in a competitive, transformative era.",
    "This is a chance to be part of the most important meeting of the Indian automotive and logistics industry, at a time when organisations and service providers across the country are set to play an essential role in the industry's growth thrust.",
  ],
  closing: "See you in Pune on 12 February 2027.",
};

// 4th-edition recap mosaic + social outreach figures (report, p.9)
export const RECAP = {
  kicker: "The 4th Edition · 6 March 2026",
  title: "Relive the 4th edition",
  body: "40+ speakers and 145+ supply chain leaders from 65+ automotive companies met at Hotel Novotel, Pune — four panels, partner talks and the ISCM Supply Chain Ranking, in a single day. The conversation carried far beyond the room.",
  figures: [
    ["2,16,762", "Social impressions"],
    ["1,13,675", "Members reached"],
    ["4,077", "Reactions"],
    ["150+", "Comments & reposts"],
  ] as const,
};

export const SPECTRUM = [
  {
    title: "Conference",
    icon: "comments",
    items: ["Theme address", "Four panel discussions", "Partner talks between panels", "Exclusive 1:1 conversations"],
  },
  {
    title: "Recognition",
    icon: "trophy",
    items: ["ISCM Supply Chain Ranking", "Auto Supply Chain Champions", "Awards across six categories"],
  },
  {
    title: "Networking",
    icon: "handshake",
    items: ["Registration & breakfast", "Networking lunch and tea breaks", "145+ supply chain leaders", "Closing group photo"],
  },
  {
    title: "Partnership",
    icon: "compass",
    items: ["Presenting to networking tiers", "Partner talks on stage", "Branding across the venue", "Qualified business leads"],
  },
];

// The four panel themes (report, pp.2–5) — rendered as the "tracks" grid
export const TRACKS: [string, string, string][] = [
  ["Procurement Transformation: Resilient & Localized Sourcing", "globe", "/agenda"],
  ["Logistics Reinvention: Smart, Robust & Agile Mobility", "network", "/agenda"],
  ["Integrated Planning: Multi-Fuel & E-Mobility Transitions", "ev", "/agenda"],
  ["Decarbonizing the Value Chain, Profitably", "recycle", "/agenda"],
];

// Who will attend (old site's function list) + attendee profile (report, p.7)
export const FUNCTIONS: [string, string][] = [
  ["Supply Chain", "network"],
  ["Sourcing / Procurement", "globe"],
  ["Logistics", "buildings"],
  ["Planning", "cpu"],
  ["Demand Management", "bulb"],
  ["Supplier Relations", "people"],
  ["Distribution", "motherboard"],
  ["Transportation", "ev"],
  ["Strategy", "rocket"],
];

export const SENIORITY = [
  { label: "Senior", value: 51.2 },
  { label: "Mid", value: 40.2 },
  { label: "Junior", value: 8.7 },
];

// ISCM Supply Chain Ranking (report, p.7) — dark champions card
export const CHAMPIONS: { category: string; companies: string[] }[] = [
  {
    category: "Auto Ancillary (Large Companies)",
    companies: [
      "Uno Minda Ltd.",
      "Endurance Technologies Ltd.",
      "Varroc Engineering Ltd.",
      "Sansera Engineering Ltd.",
      "Spark Minda",
      "Bharat Forge",
      "Tata AutoComp Systems Ltd.",
      "Exide Industries Ltd.",
      "Amara Raja Energy & Mobility",
      "Bosch Ltd.",
    ],
  },
  {
    category: "Automobile Manufacturer",
    companies: [
      "Atul Auto Ltd.",
      "SML Mahindra",
      "Force Motors Ltd.",
      "Escorts Kubota Ltd.",
      "Eicher Motors Ltd.",
      "Tata Motors Ltd.",
      "Mahindra & Mahindra Ltd.",
      "Ashok Leyland Ltd.",
      "Maruti Suzuki India Ltd.",
    ],
  },
  {
    category: "Auto Ancillary (Mid-Sized)",
    companies: ["Suprajit Engineering Ltd.", "Tenneco India", "Lumax Auto Technologies Ltd.", "Bharat Seats Ltd. (NDR Auto Group)"],
  },
  { category: "EV Manufacturer", companies: ["Ather Energy Ltd.", "Greaves Cotton Ltd.", "Wardwizard Innovations & Mobility Ltd."] },
  { category: "Two-Wheeler Manufacturer", companies: ["Bajaj Auto Ltd.", "Hero MotoCorp Ltd."] },
  { category: "Tyre Manufacturer", companies: ["CEAT Ltd.", "Goodyear India Ltd."] },
];

export const WHY_PARTNER = {
  intro:
    "Partnering puts your experts on stage and your brand in front of the people who run India's automotive supply chains — 51.2% senior and 40.2% mid-level delegates at the 4th edition.",
  cards: [
    {
      img: "/img/event/stage-decarbonisation.jpg",
      title: "Thought leadership",
      text: "Take the stage through panels and partner talks, in front of the leaders who set automotive supply chain strategy.",
    },
    {
      img: "/img/event/networking.jpg",
      title: "Relationships & leads",
      text: "Meet procurement, logistics and planning heads from OEMs and Tier 1s, and generate tangible business leads.",
    },
    {
      img: "/img/event/group.jpg",
      title: "Brand visibility",
      text: "Distinguish your brand with stage, print and social visibility before, during and after the summit.",
    },
  ],
};

export type Person = { name: string; role: string; org: string };

export type Panel = {
  no: number;
  short: string;
  title: string;
  img: string;
  chair: Person;
  panelists: Person[];
};

const RAKESH: Person = { name: "Dr. Rakesh Singh", role: "Chairman", org: "Institute of Supply Chain Management" };

export const PANELS: Panel[] = [
  {
    no: 1,
    short: "Procurement Transformation",
    title: "Resilient and localized sourcing for automotive growth",
    img: "/img/event/stage-procurement.jpg",
    chair: RAKESH,
    panelists: [
      { name: "Raj Kishore Naik", role: "Vice President, Head New Parts Development & Parts Quality", org: "Ashok Leyland Limited" },
      { name: "Vinay Singh Chauhan", role: "Chief Supply Chain Officer", org: "Bridgestone India Pvt. Ltd." },
      { name: "Vijay Sharma", role: "Vice President, Sourcing and Supply Chain", org: "Mahle Anand Thermal Systems Pvt. Ltd." },
      { name: "Vishwas Deshpande", role: "Vice President, Corporate Strategy", org: "JSW Motors Limited" },
      { name: "Sneha Israni", role: "Director Projects and Engineering", org: "Bekaert Industries Pvt. Ltd." },
      { name: "Ashutosh Dhar", role: "Chief Business Officer", org: "ProcMart" },
      { name: "Anil Syal", role: "President", org: "Safexpress Private Limited" },
    ],
  },
  {
    no: 2,
    short: "Logistics Reinvention",
    title: "Smart, robust and agile automotive mobility",
    img: "/img/event/stage-logistics.jpg",
    chair: RAKESH,
    panelists: [
      { name: "Nilsing Solanki", role: "Head of Supply Chain Management", org: "Knorr-Bremse AG" },
      { name: "Pramod D.", role: "Head CD, Corporate Supply Chain Management", org: "Varroc Engineering Limited" },
      { name: "Ashok Sinha", role: "Dy. Executive Director, Planning and Supply Chain", org: "Shriram Pistons & Rings Ltd." },
      { name: "Srinivasan Sarangapani", role: "Director, Supply Chain", org: "The Timken Company" },
      { name: "Tapan Pandya", role: "Director, Supply Chain Management, India", org: "Dorman Products" },
      { name: "Sanjay Sanghai", role: "President Group Purchase", org: "Endurance Technologies Ltd." },
    ],
  },
  {
    no: 3,
    short: "Integrated Supply Chain Planning",
    title: "Powering multi-fuel and e-mobility transitions",
    img: "/img/event/stage-planning.jpg",
    chair: RAKESH,
    panelists: [
      { name: "Ashok Sinha", role: "Dy. Executive Director, Planning and Supply Chain", org: "Shriram Pistons & Rings Ltd." },
      { name: "Sanjay Sanghai", role: "President Group Purchase", org: "Endurance Technologies Ltd." },
      { name: "Pravin Bobhate", role: "Head SCM", org: "GKN Driveline" },
      { name: "Arjit Aggarwal", role: "Head of Sourcing, Indirect MRO Packaging & Emerging Business", org: "Hero MotoCorp" },
      { name: "Brish Bhan Vaidya", role: "Head of APAC Strategic Sourcing & Global Buying Center", org: "Uber" },
      { name: "Prashant Mutalik", role: "Head, Purchase (Direct & Indirect Material Sourcing)", org: "Yazaki India Pvt. Ltd." },
      { name: "Ketan Lodaya", role: "AVP, Business Transformation", org: "Yokohama Off-Highway Tires" },
      { name: "Nirban Mukherjee", role: "Purchasing Head, India EV", org: "Dana India Technical Centre Pvt. Ltd." },
      { name: "Tapan Pandya", role: "Director, Supply Chain India", org: "Dorman Products" },
      { name: "Prasad Dharmadhikari", role: "Vice President, Strategic Sourcing and SCM", org: "Kirloskar Oil Engines Limited" },
    ],
  },
  {
    no: 4,
    short: "Decarbonising the Value Chain",
    title: "Cutting emissions across the automotive value chain while driving profitability",
    img: "/img/event/stage-decarbonisation.jpg",
    chair: { name: "Shanmukh Singh", role: "Head, Strategic Horizons and Event Evolution", org: "ISCM" },
    panelists: [
      { name: "Bhaskar Kumar", role: "AVP, Head Corporate Procurement & SCM", org: "Bharat Seats Ltd." },
      { name: "Nirban Mukherjee, MCIPS", role: "BU Purchasing Head, Commercial Vehicles India", org: "Dana India Technical Centre Pvt. Ltd." },
      { name: "Anup Maheshwari", role: "Vice President, Supply Chain", org: "Maruti Suzuki India Ltd." },
      { name: "Gulam E Ghaus Wani", role: "Head SCM", org: "Michelin" },
      { name: "Neeraj Sachdev", role: "President & CPO", org: "Uno Minda Limited" },
      { name: "Prem Prakash Gajpal", role: "Director Operation", org: "Advik Hi-Tech Pvt. Ltd." },
      { name: "Swayantani Ghosh", role: "Sustainability and CSR Head", org: "Mahindra Commercial Vehicle, Aerostructure and Defence" },
      { name: "Dr. Vikas Prasad", role: "President & Managing Director", org: "Webasto Roofsystems India Pvt. Ltd." },
      { name: "Shubhankar Chatterji", role: "Chief Supply Chain Officer", org: "Cummins India Limited" },
      { name: "Prasad Arun Bhale", role: "Head, SCM", org: "ZF India Private Limited" },
    ],
  },
];

export const AGENDA: { time: string; title: string; kind: "session" | "panel" | "break" | "partner" }[] = [
  { time: "08:00 – 09:30", title: "Registration & breakfast", kind: "break" },
  { time: "09:30 – 09:45", title: "Welcome address", kind: "session" },
  { time: "09:45 – 10:10", title: "Theme address: Redefining supply chain success in the automotive ecosystem", kind: "session" },
  { time: "10:10 – 11:10", title: "Panel 1 · Procurement Transformation: Resilient and localized sourcing for automotive growth", kind: "panel" },
  { time: "11:10 – 11:30", title: "Partner talk", kind: "partner" },
  { time: "11:30 – 11:50", title: "Tea break", kind: "break" },
  { time: "11:50 – 12:50", title: "Panel 2 · Logistics Reinvention: Smart, robust and sustainable automotive mobility", kind: "panel" },
  { time: "12:50 – 13:50", title: "Lunch", kind: "break" },
  { time: "13:50 – 14:50", title: "Panel 3 · Integrated Supply Chain Planning: Powering multi-fuel and e-mobility transitions", kind: "panel" },
  { time: "14:50 – 15:05", title: "Partner talk", kind: "partner" },
  { time: "15:05 – 15:20", title: "Tea break", kind: "break" },
  { time: "15:20 – 16:20", title: "Panel 4 · Strategies for decarbonizing the automotive value chain while driving profitability", kind: "panel" },
  { time: "16:20 – 16:40", title: "Partner talk", kind: "partner" },
  { time: "16:40 – 17:50", title: "ISCM Supply Chain Ranking & Awards", kind: "session" },
  { time: "17:50 – 18:00", title: "Closing remarks & group photo", kind: "session" },
];

export type Speaker = { name: string; org: string; img: string };

// 4th edition speaker wall (report, p.6), in the report's order
export const SPEAKERS: Speaker[] = [
  ["Dr. Rakesh Singh", "ISCM", "rakesh-singh"],
  ["Shubhankar Chatterji", "Cummins India", "shubhankar-chatterji"],
  ["Neeraj Sachdev", "Uno Minda Limited", "neeraj-sachdev"],
  ["PadmaKumar G", "Yokohama Off-Highway Tyres", "padmakumar-g"],
  ["Vinay Singh Chauhan", "Bridgestone India Pvt. Ltd.", "vinay-singh-chauhan"],
  ["Vijay Sharma", "Mahle Anand Thermal Systems", "vijay-sharma"],
  ["Anup Maheshwari", "Maruti Suzuki India Ltd.", "anup-maheshwari"],
  ["Sanjay Sanghai", "Endurance Technologies Ltd.", "sanjay-sanghai"],
  ["Dr. Vikas Prasad", "Webasto Roofsystems India", "vikas-prasad"],
  ["Raj Kishore Naik", "Ashok Leyland Limited", "raj-kishore-naik"],
  ["Caleb Nirmal", "Volvo Group", "caleb-nirmal"],
  ["Sneha Israni", "Bekaert Industries Pvt. Ltd.", "sneha-israni"],
  ["Vishwas Deshpande", "JSW Motors Limited", "vishwas-deshpande"],
  ["Gajender Singh", "Goodyear India Ltd.", "gajender-singh"],
  ["Bhaskar Kumar", "Bharat Seats Ltd.", "bhaskar-kumar"],
  ["Srinivasan Sarangapani", "The Timken Company", "srinivasan-sarangapani"],
  ["Prem Prakash Gajpal", "Advik Hi-Tech Pvt. Ltd.", "prem-prakash-gajpal"],
  ["Pravin Nerpagar", "Tata Motors", "pravin-nerpagar"],
  ["Gulam E Ghaus Wani", "Michelin", "gulam-e-ghaus-wani"],
  ["Mandar Kothawade", "HUF", "mandar-kothawade"],
  ["Nidhish Kuchhal", "Mahindra Automotive, Trucks & Buses", "nidhish-kuchhal"],
  ["Pramod D.", "Varroc Engineering Limited", "pramod-d"],
  ["Nilsing Solanki", "Knorr-Bremse AG", "nilsing-solanki"],
  ["S V Prasad Sharma", "Pricol Limited", "s-v-prasad-sharma"],
  ["Ashok Sinha", "Shriram Pistons & Rings Ltd.", "ashok-sinha"],
  ["Swayantani Ghosh", "Mahindra CV, Aerostructure & Defence", "swayantani-ghosh"],
  ["Nirban Mukherjee, MCIPS", "Dana India Technical Centre", "nirban-mukherjee"],
  ["Mahesh Bhangale", "Exide Industries Limited", "mahesh-bhangale"],
  ["Venkatanarayanan S", "Mercedes-Benz India Pvt. Ltd.", "venkatanarayanan-s"],
  ["Sunil Kumar Paila", "Turtle Wax Car Care India", "sunil-kumar-paila"],
  ["Sanket Gajbhiye", "Kinetic Green", "sanket-gajbhiye"],
  ["Prasad Arun Bhale", "ZF India Private Limited", "prasad-arun-bhale"],
  ["Shaukat Shaikh", "Wirtgen India", "shaukat-shaikh"],
  ["Sachin Jain", "ProcMart", "sachin-jain"],
  ["Ashutosh Dhar", "ProcMart", "ashutosh-dhar"],
  ["Sandeep Mandhana", "SAP", "sandeep-mandhana"],
  ["Pavan Murthy", "Kinaxis", "pavan-murthy"],
  ["John Varghese", "Infor India", "john-varghese"],
  ["Shrikant Teli", "Infor India", "shrikant-teli"],
  ["Moses Nakka", "Enmovil Solutions", "moses-nakka"],
  ["Anil Syal", "Safexpress Private Limited", "anil-syal"],
  ["Shanmukh Singh", "ISCM", "shanmukh-singh"],
].map(([name, org, img]) => ({ name, org, img }));

// Home page shows a cross-section of OEMs, Tier 1s and logistics leaders
export const FEATURED_SPEAKERS = [
  "anup-maheshwari",
  "shubhankar-chatterji",
  "neeraj-sachdev",
  "raj-kishore-naik",
  "caleb-nirmal",
  "vinay-singh-chauhan",
  "pravin-nerpagar",
  "venkatanarayanan-s",
  "sneha-israni",
  "nilsing-solanki",
  "swayantani-ghosh",
  "anil-syal",
];

export type Partner = { name: string; logo: string; url: string; about?: string };

export const PARTNER_TIERS: { tier: string; partners: Partner[] }[] = [
  {
    tier: "Presenting Partner",
    partners: [
      {
        name: "ProcMart",
        logo: "procmart.png",
        url: "https://www.procmart.com/",
        about:
          "B2B e-commerce and supply chain company specialising in indirect procurement, backed by IndiaMART and serving 70+ enterprise clients.",
      },
    ],
  },
  {
    tier: "Platinum Partners",
    partners: [
      {
        name: "SAP",
        logo: "sap.png",
        url: "https://www.sap.com/india/",
        about: "Enterprise applications and business AI spanning finance, procurement, HR, supply chain and customer experience.",
      },
      {
        name: "Infor",
        logo: "infor.png",
        url: "https://www.infor.com/",
        about: "Cloud-based, industry-specific enterprise software with AI and advanced analytics built in.",
      },
    ],
  },
  {
    tier: "Gold Partners",
    partners: [
      {
        name: "Kinaxis",
        logo: "kinaxis.png",
        url: "https://www.kinaxis.com/",
        about: "Supply chain planning that combines human and artificial intelligence to monitor risk and respond fast.",
      },
      { name: "Enmovil", logo: "enmovil.png", url: "https://www.enmovil.ai/", about: "AI-led logistics and supply chain visibility." },
    ],
  },
  {
    tier: "Logistics Partner",
    partners: [{ name: "Safexpress", logo: "safexpress.png", url: "https://www.safexpress.com/", about: "Supply chain and logistics across India." }],
  },
  {
    tier: "Networking Partners",
    partners: [
      { name: "ConverSight", logo: "conversight.png", url: "https://conversight.ai/" },
      { name: "Freight Tiger", logo: "freighttiger.png", url: "https://www.freighttiger.com/" },
      { name: "Stackbox", logo: "stackbox.png", url: "https://www.stackbox.xyz/" },
    ],
  },
];

export const ALL_PARTNERS: Partner[] = PARTNER_TIERS.flatMap((t) => t.partners);

export const PARTNER_BENEFITS = [
  { title: "Thought leadership", text: "Put your experts on stage in front of the people who set automotive supply chain strategy." },
  { title: "Relationships", text: "Meet procurement, logistics and planning heads from OEMs and Tier 1s in a focused, single-day room." },
  { title: "Qualified leads", text: "Generate tangible business leads and grow your contact base across the value chain." },
  { title: "Brand visibility", text: "Stage, print and social branding before, during and after the summit." },
];

// Companies that attended the 4th edition (report, p.8), de-duplicated
export const COMPANIES = [
  "Maruti Suzuki India",
  "Tata AutoComp Systems",
  "Ashok Leyland",
  "Bajaj Auto",
  "Hero MotoCorp",
  "Daimler India Commercial Vehicles",
  "Ford Motor Company",
  "Stellantis India",
  "Cummins India",
  "Michelin India",
  "Bridgestone India",
  "Goodyear India",
  "CEAT",
  "Uno Minda",
  "Spark Minda",
  "Endurance Technologies",
  "Varroc Engineering",
  "ZF India",
  "Dana India",
  "Gabriel India",
  "Lumax Auto Technologies",
  "Sona BLW Precision Forgings",
  "Tenneco India",
  "Timken",
  "Eaton",
  "Forvia",
  "John Deere India",
  "Liebherr CMCtec India",
  "MTU India (Rolls-Royce)",
  "Mahle Anand Thermal Systems",
  "Webasto Roofsystems India",
  "Shriram Pistons & Rings",
  "Pricol",
  "Exide Industries",
  "Brose India",
  "Bekaert Industries",
  "Yokohama Off-Highway Tyres",
  "JSW Motors",
  "Mahindra Commercial Vehicle",
  "Ather Energy",
  "Matter Motor Works",
  "Switch Mobility",
  "Piaggio Vehicles",
  "Atul Auto",
  "EMotorad",
  "Wardwizard Innovations & Mobility",
  "Bharat Seats",
  "Suprajit Engineering",
  "Alicon Castalloy",
  "Autoline Industries",
  "Automotive Stampings and Assemblies",
  "Advik Hi-Tech",
  "Bethel Automotive Safety Systems",
  "Hyva India",
  "Lenze Mechatronics",
  "Mindarika",
  "Marathwada Auto Compo",
  "MetTube Copper India",
  "Ognibene India",
  "PAI Industries",
  "CRI Pumps",
  "Holcim",
  "The Toro Company",
  "Dorman Products",
  "Safexpress",
  "ProcMart",
  "Enmovil Solutions",
];

export const SOCIAL_REACH = [
  { value: "2,16,762", label: "Impressions" },
  { value: "1,13,675", label: "Members reached" },
  { value: "4,077", label: "Reactions" },
  { value: "100+", label: "Comments" },
  { value: "50+", label: "Reposts" },
];

// Hero backdrop slideshow — photos from the 4th edition (ISCM Forums).
export const HERO_SLIDES = [
  { src: "/img/hero/01.jpg" },
  { src: "/img/hero/02.jpg" },
  { src: "/img/hero/03.jpg" },
  { src: "/img/hero/04.jpg" },
  { src: "/img/hero/05.jpg" },
  { src: "/img/hero/06.jpg" },
  { src: "/img/hero/07.jpg" },
  { src: "/img/hero/08.jpg" },
];

export const GALLERY = [
  { src: "/img/event/group.jpg", alt: "Speakers and delegates at the 4th Auto Supply Chain Summit, Pune" },
  { src: "/img/event/keynote.jpg", alt: "Theme address on stage at the summit" },
  { src: "/img/event/audience.jpg", alt: "Delegates following a panel discussion" },
  { src: "/img/event/networking.jpg", alt: "Delegates at the networking tables" },
  { src: "/img/event/stage-procurement.jpg", alt: "Panel 1: Procurement Transformation" },
  { src: "/img/event/stage-logistics.jpg", alt: "Panel 2: Logistics Reinvention" },
  { src: "/img/event/stage-planning.jpg", alt: "Panel 3: Integrated Supply Chain Planning" },
  { src: "/img/event/stage-decarbonisation.jpg", alt: "Panel 4: Decarbonising the automotive value chain" },
];
