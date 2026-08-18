// Central source of truth for firm details, team, services, and contact info.
// Edit here and it propagates across the whole site.

export const firm = {
  name: "Shivam Pandey & Company",
  fullName: "Shivam Pandey & Company, Chartered Accountants",
  shortName: "SP & Co.",
  tagline: "Chartered Accountants & Legal Advisory",
  founded: 2023,
  description:
    "A chartered accountancy and legal advisory practice handling tax, GST, company registration, audit and compliance for individuals and growing businesses.",
  email: "cashivam2324@gmail.com",
  phones: [
    { display: "+91 96702 00022", tel: "+919670200022" },
    { display: "+91 63067 10861", tel: "+916306710861" },
  ],
  whatsapp: "919670200022",
} as const;

export type TeamMember = {
  name: string;
  role: string;
  group: "Leadership" | "Legal";
  initials: string;
  photo: string;
};

export const team: TeamMember[] = [
  {
    name: "CA Shivam Pandey",
    role: "Founder",
    group: "Leadership",
    initials: "SP",
    photo: "/team/shivam-pandey.jpeg",
  },
  {
    name: "CA Arun Maurya",
    role: "Co-Founder",
    group: "Leadership",
    initials: "AM",
    photo: "/team/arun-maurya.jpg",
  },
  {
    name: "CA Gautam Raj",
    role: "Partner",
    group: "Leadership",
    initials: "GR",
    photo: "/team/gautam-raj.jpeg",
  },
  {
    name: "Ananya Pandey",
    role: "Associate",
    group: "Leadership",
    initials: "AP",
    photo: "/team/ananya-pandey.jpeg",
  },
  {
    name: "Adv. Navneet Singh",
    role: "Legal Advisor",
    group: "Legal",
    initials: "NS",
    photo: "/team/navneet-singh.jpeg",
  },
  {
    name: "Adv. Mohit Singh",
    role: "Legal Advisor",
    group: "Legal",
    initials: "MS",
    photo: "/team/mohit-singh.jpeg",
  },
];

export type Service = {
  slug: string;
  title: string;
  summary: string;
  icon:
    | "receipt-text"
    | "landmark"
    | "building-2"
    | "shield-check"
    | "book-open-check"
    | "file-stack"
    | "scale"
    | "stamp"
    | "line-chart";
  points: string[];
};

export const services: Service[] = [
  {
    slug: "income-tax",
    title: "Income Tax Filing & Advisory",
    summary:
      "Return filing and tax planning for individuals, professionals, firms and companies.",
    icon: "receipt-text",
    points: [
      "ITR filing for individuals, firms & companies",
      "Tax planning & advance tax calculation",
      "TDS/TCS compliance and returns",
      "Assessment & notice handling",
    ],
  },
  {
    slug: "gst",
    title: "GST Services",
    summary:
      "End-to-end GST compliance, from registration to return filing and audits.",
    icon: "landmark",
    points: [
      "GST registration & amendments",
      "Monthly, quarterly & annual return filing",
      "GST audit & reconciliation",
      "Notice replies & departmental support",
    ],
  },
  {
    slug: "company-registration",
    title: "Company & Business Registration",
    summary:
      "Structuring and registering the right entity for your business, start to finish.",
    icon: "building-2",
    points: [
      "Private Limited & OPC incorporation",
      "LLP & Partnership registration",
      "Proprietorship & Startup India recognition",
      "MSME/Udyam registration",
    ],
  },
  {
    slug: "audit-assurance",
    title: "Audit & Assurance",
    summary:
      "Statutory and internal audits that keep your books accurate and defensible.",
    icon: "shield-check",
    points: [
      "Statutory audit",
      "Tax audit under Section 44AB",
      "Internal & stock audit",
      "Management audit reports",
    ],
  },
  {
    slug: "accounting-bookkeeping",
    title: "Accounting & Bookkeeping",
    summary: "Clean, up-to-date books and reporting you can hand to a bank or investor.",
    icon: "book-open-check",
    points: [
      "Monthly bookkeeping",
      "MIS & management reports",
      "Payroll processing",
      "Bank reconciliation",
    ],
  },
  {
    slug: "roc-compliance",
    title: "ROC & Corporate Compliance",
    summary: "Annual filings and secretarial compliance so your company stays in good standing.",
    icon: "file-stack",
    points: [
      "Annual ROC filings (AOC-4, MGT-7)",
      "Company law compliance",
      "DIN & DSC assistance",
      "Board resolutions & minutes",
    ],
  },
  {
    slug: "legal-advisory",
    title: "Legal & Advisory Services",
    summary: "Drafting and litigation support from our associated legal advocates.",
    icon: "scale",
    points: [
      "Contract & agreement drafting",
      "Legal notices & replies",
      "Litigation support",
      "Business legal advisory",
    ],
  },
  {
    slug: "trademark-ip",
    title: "Trademark & IP Registration",
    summary: "Protecting your brand name and identity with the right filings.",
    icon: "stamp",
    points: [
      "Trademark search & registration",
      "Trademark renewal & objection replies",
      "Copyright assistance",
      "Brand protection advisory",
    ],
  },
  {
    slug: "financial-advisory",
    title: "Financial & Business Advisory",
    summary: "Numbers-backed advice for funding, planning and valuation decisions.",
    icon: "line-chart",
    points: [
      "Project reports & CMA data",
      "Loan documentation support",
      "Business valuation",
      "Financial planning",
    ],
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
] as const;
