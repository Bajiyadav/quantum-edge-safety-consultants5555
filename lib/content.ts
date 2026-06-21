export const GOOGLE_FORM_URL = "https://forms.gle/iQYoRffweZGCZDKS7";

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "industrial",
    title: "Industrial Safety",
    description:
      "Process-level risk control for plants, sites, and operations where the margin for error is measured in lives, not line items.",
    items: [
      "Hazard Identification & Risk Assessment (HIRA)",
      "Lockout-Tagout (LOTO) Program Design",
      "Electrical Safety & Arc Flash Studies",
      "Confined Space Entry Systems",
      "Work at Height Protocols",
      "Chemical Safety & Process Hazard Analysis",
      "Construction Site Safety Management",
    ],
  },
  {
    id: "fire",
    title: "Fire Safety",
    description:
      "Engineering and drilling sites until fire response is muscle memory, not a binder on a shelf.",
    items: [
      "Fire Fighting Systems & Tactics",
      "Emergency Response Planning",
      "Fire Audit & Code Compliance",
      "Evacuation Drill Design & Execution",
      "Fire Risk Assessment",
    ],
  },
  {
    id: "road",
    title: "Road Safety",
    description:
      "Fleet and driver risk programs for organizations that move people and product across distance, every day, at speed.",
    items: [
      "Defensive Driving Training",
      "Fleet Safety Management Systems",
      "Driver Risk Assessment",
      "Transport Safety Auditing",
    ],
  },
  {
    id: "health",
    title: "Health & Wellness",
    description:
      "Frontline medical readiness and human-factors engineering for the workforce that keeps operations running.",
    items: [
      "CPR Certification",
      "AED Deployment & Training",
      "First Aid Response Systems",
      "Workplace Ergonomics",
      "Mental Wellness Programs",
    ],
  },
  {
    id: "disaster",
    title: "Disaster Management",
    description:
      "Crisis architecture built before the crisis arrives — planning, drills, and command structures for low-probability, high-consequence events.",
    items: [
      "Emergency Planning & Command Structures",
      "Search & Rescue Operations",
      "Flood Preparedness Programs",
      "Crisis Management Simulation",
    ],
  },
  {
    id: "audits",
    title: "Audits & Consultancy",
    description:
      "Independent, evidence-based assurance that closes the gap between what your policy says and what your site actually does.",
    items: [
      "EHS Compliance Audits",
      "ISO 45001 Certification Support",
      "Regulatory Compliance Review",
      "Safety Inspection Programs",
      "Quantitative Risk Assessment",
    ],
  },
];

export interface Industry {
  name: string;
}

export const industries: Industry[] = [
  { name: "Oil & Gas" },
  { name: "Manufacturing" },
  { name: "Construction" },
  { name: "Infrastructure" },
  { name: "Mining" },
  { name: "Logistics" },
  { name: "Healthcare" },
  { name: "IT Parks" },
  { name: "Warehousing" },
  { name: "Energy" },
];

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 200, suffix: "+", label: "Enterprise Clients" },
  { value: 15, suffix: "+", label: "Years in Operation" },
  { value: 98, suffix: "%", label: "Engagement Success Rate" },
];

export interface FrameworkStage {
  code: string;
  title: string;
  description: string;
}

export const frameworkStages: FrameworkStage[] = [
  {
    code: "ASSESS",
    title: "Risk Baseline",
    description:
      "On-site audit, hazard mapping, and gap analysis against ISO 45001 and applicable regulatory frameworks. You get a quantified risk position before any program design begins.",
  },
  {
    code: "DESIGN",
    title: "Control Architecture",
    description:
      "Site-specific safety systems engineered around your actual operations — not templated policy documents. Controls are designed to survive contact with a real shift, not just an audit.",
  },
  {
    code: "DEPLOY",
    title: "Workforce Activation",
    description:
      "Training, drills, and certification delivered to supervisors and frontline teams until the response is procedural, not improvised. We measure competency, not attendance.",
  },
  {
    code: "SUSTAIN",
    title: "Continuous Assurance",
    description:
      "Scheduled audits, incident trend analysis, and program recalibration. Safety performance is tracked the same way you track production — as a live metric, not an annual event.",
  },
];

export interface CaseStudy {
  industry: string;
  client: string;
  challenge: string;
  outcome: string;
  metric: string;
  metricLabel: string;
}

export const caseStudies: CaseStudy[] = [
  {
    industry: "Oil & Gas",
    client: "Upstream Processing Facility, Western India",
    challenge:
      "A multi-contractor site with overlapping confined space and hot-work permits had recorded three near-miss incidents in a single quarter, with no unified permit-to-work system across contractors.",
    outcome:
      "Quantum Edge redesigned the permit-to-work architecture, ran HIRA across all active work fronts, and trained 340 contractor personnel on confined space and LOTO procedures within eight weeks.",
    metric: "0",
    metricLabel: "Lost-time incidents in 18 months post-engagement",
  },
  {
    industry: "Manufacturing",
    client: "Auto-Components Plant, Pune Cluster",
    challenge:
      "Rapid headcount growth had outpaced the safety management system. Fire audit findings showed non-compliant evacuation routes and an untrained emergency response team.",
    outcome:
      "Delivered a full fire risk assessment, redesigned evacuation routing, and trained an internal emergency response team of 45 staff, supported by quarterly drill audits.",
    metric: "100%",
    metricLabel: "Fire code compliance achieved at next statutory audit",
  },
  {
    industry: "Logistics",
    client: "National Fleet Operator, 1,200+ Vehicles",
    challenge:
      "Rising fleet incident rates and insurance premiums were traced to inconsistent driver vetting and no structured defensive driving program across regional depots.",
    outcome:
      "Built a driver risk assessment framework, rolled out defensive driving certification across nine depots, and instituted a fleet safety scorecard reviewed monthly by operations leadership.",
    metric: "41%",
    metricLabel: "Reduction in fleet incident rate within one year",
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Quantum Edge didn't hand us a binder. They sat in our control room, mapped our actual failure points, and rebuilt our permit-to-work system around them. Our audit findings dropped to zero in the first cycle.",
    name: "Operations Director",
    role: "Plant Operations",
    company: "Upstream Processing Facility",
  },
  {
    quote:
      "We've worked with safety consultants before. This was the first engagement where the training stuck — supervisors still run the drills the way they were taught, eighteen months later.",
    name: "Head of HSE",
    role: "Health, Safety & Environment",
    company: "Auto-Components Manufacturer",
  },
  {
    quote:
      "The fleet safety scorecard changed how our regional managers think about risk. It's not a compliance exercise anymore — it's a number they're accountable for every month.",
    name: "VP Operations",
    role: "Logistics & Fleet",
    company: "National Fleet Operator",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "What industries does Quantum Edge Safety Consultants serve?",
    answer:
      "We work across high-consequence operating environments including oil & gas, manufacturing, construction, infrastructure, mining, logistics, healthcare, IT parks, warehousing, and energy. Our engagement model is built for sites where safety failure carries real operational and human cost.",
  },
  {
    question: "Do you only deliver training, or do you redesign safety systems?",
    answer:
      "Both, in that order. Training without system redesign produces certificates, not safer sites. Every engagement starts with a risk baseline and control architecture review before we deploy any workforce training, so what we teach matches what your operation actually needs.",
  },
  {
    question: "Can you support ISO 45001 certification end-to-end?",
    answer:
      "Yes. We run gap analysis against the current ISO 45001 standard, build the required documentation and management system architecture, train internal auditors, and support you through external certification audits.",
  },
  {
    question: "How is Quantum Edge different from a training institute?",
    answer:
      "A training institute sells you a course. We are an engineering and risk advisory firm — training is one deliverable inside a broader program that includes audits, system design, and ongoing compliance assurance. Our work is measured by incident reduction, not attendance certificates.",
  },
  {
    question: "How quickly can an engagement begin?",
    answer:
      "Most engagements begin with an on-site or virtual assessment within two weeks of initial contact. Submit your requirements through our consultation form and our team will scope timeline and access requirements with you directly.",
  },
  {
    question: "Do you work with single-site operations or only large enterprises?",
    answer:
      "We support both. Our framework scales from a single facility audit to multi-site, multi-country compliance programs for enterprise clients with distributed operations.",
  },
];

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Approach", href: "#framework" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "FAQ", href: "#faq" },
];
