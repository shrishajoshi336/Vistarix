export interface WhyChoosePoint {
  number: string;
  title: string;
  description: string;
}

export interface WorkStep {
  step: string;
  title: string;
  description: string;
}

export interface ApproachPillar {
  number: string;
  title: string;
  description: string;
}

export const HOME_COPY = {
  welcomeHeading: "Welcome to Vistarix Consulting Services!",
  welcomeLead:
    "We are your trusted partner for accounting, taxation, compliance and financial management solutions.",
  welcomeBody:
    "Managing finances and statutory compliances can be challenging for businesses. Our aim is to simplify these responsibilities through reliable, efficient and professional services. Whether you are a startup, entrepreneur, small business or established company, we help you stay financially organised and compliance-ready while you focus on growing your business.",
  closingLine:
    "Your business deserves the right financial support. Let us take care of the numbers.",
  primaryCta: "Explore our services",
  secondaryCta: "Contact us",
} as const;

export const ABOUT_COPY = {
  brochureProfile:
    "At Vistarix Consulting Services, we provide professional accounting, bookkeeping, taxation and business compliance support to individuals, entrepreneurs, startups, traders and business organisations. Our aim is to simplify financial management, streamline accounting processes and support informed business decisions through reliable and systematic services.",
  briefProfile:
    "Vistarix Consulting Services is a professional business consultancy offering accounting, taxation, compliance and financial management solutions. We believe effective financial management is the foundation of every successful business.",
  briefApproach:
    "Our approach focuses on accuracy, transparency, timely compliance and personalised client support. We work towards simplifying financial processes and helping businesses maintain organised financial records.",
  vision:
    "To become a trusted financial and business consulting partner, supporting businesses through reliable financial solutions.",
  mission:
    "To deliver accurate, efficient and dependable accounting, taxation and compliance services while building long-term relationships with our clients.",
  values: [
    "Integrity and Transparency",
    "Accuracy and Reliability",
    "Professional Excellence",
    "Timely Service Delivery",
    "Client-Centric Approach",
  ] as const,
  approachPillars: [
    {
      number: "01",
      title: "Accuracy",
      description:
        "Every ledger entry, bank reconciliation, and draft computation is cross-checked against supporting documents before review.",
    },
    {
      number: "02",
      title: "Transparency",
      description:
        "Engagement scope, typical documents, and filing statuses are confirmed clearly in writing with no hidden commitments.",
    },
    {
      number: "03",
      title: "Timely compliance",
      description:
        "Structured monthly and quarterly cut-off schedules keep records organised ahead of recurring statutory filings.",
    },
    {
      number: "04",
      title: "Personalised support",
      description:
        "Practical guidance aligned with your stage of business—whether a sole proprietorship, partnership firm, MSME, or private limited company.",
    },
  ] satisfies ApproachPillar[],
} as const;

export const WHY_CHOOSE_POINTS: readonly WhyChoosePoint[] = [
  {
    number: "01",
    title: "Reliable Financial Support",
    description: "Dependable accounting and compliance assistance for your business.",
  },
  {
    number: "02",
    title: "Accuracy Matters",
    description: "We focus on maintaining accurate records and quality in every assignment.",
  },
  {
    number: "03",
    title: "Timely Compliance",
    description:
      "We help businesses stay organised with statutory filing and compliance requirements.",
  },
  {
    number: "04",
    title: "Personalised Approach",
    description: "Solutions aligned with your business needs and requirements.",
  },
  {
    number: "05",
    title: "Transparent Communication",
    description: "Clear communication and professional support throughout our engagement.",
  },
  {
    number: "06",
    title: "One-Stop Business Support",
    description: "Accounting, taxation, payroll, MIS and business compliance support in one place.",
  },
] as const;

export const HOW_WE_WORK_STEPS: readonly WorkStep[] = [
  {
    step: "Step 01",
    title: "Call or message us directly",
    description:
      "Call +91 81235 12929, message us on WhatsApp, or write by email with your business type and requirements.",
  },
  {
    step: "Step 02",
    title: "We confirm the scope and plan",
    description:
      "We review your current records, list typical documentation needed, and confirm the scope of engagement in writing.",
  },
  {
    step: "Step 03",
    title: "We handle it and keep you updated",
    description:
      "We prepare books, reconciliations, reports, and filings systematically and keep you informed at every step.",
  },
] as const;

export const CONTACT_COPY = {
  heading: "Let’s Build Your Business Together!",
  lead: "Looking for reliable accounting, taxation or business compliance support? We would be happy to understand your requirements and help you find the right solutions.",
  enquiriesTitle: "Direct Phone, WhatsApp & Email",
  enquiriesBody:
    "Reach out directly by calling +91 81235 12929, messaging on WhatsApp, or emailing us to discuss your requirements and confirm a clear written scope.",
} as const;
