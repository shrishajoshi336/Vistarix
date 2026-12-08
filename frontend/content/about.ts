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
  welcomeLead:
    "Structured bookkeeping, GST, TDS, payroll, MIS, and registration support for Bengaluru businesses—delivered against a clear written scope.",
  closingLine:
    "Your business deserves the right financial support. Let us take care of the numbers.",
  primaryCta: "Explore our services",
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
    title: "Written Scope Before Start",
    description:
      "Every assignment starts with a documented scope, typical document list, and clear boundaries—never vague verbal estimates.",
  },
  {
    number: "02",
    title: "Reconciliation-First Books",
    description:
      "Bank, party, and Input Tax Credit (ITC) reconciliations are checked before returns or trial balances are prepared.",
  },
  {
    number: "03",
    title: "Predictable Filing Rhythm",
    description:
      "Consistent monthly and quarterly cut-off reminders keep GSTR, TDS, PF/ESI, and Professional Tax records orderly.",
  },
  {
    number: "04",
    title: "Matched to Entity Stage",
    description:
      "Workflows tailored for sole proprietors, partnership firms, MSMEs, startups, and private limited companies.",
  },
  {
    number: "05",
    title: "Direct Consultant Access",
    description:
      "Speak directly by phone, WhatsApp, or at our Banashankari office without ticket queues or handoffs.",
  },
  {
    number: "06",
    title: "Accounting to MIS Under One Roof",
    description:
      "Day-to-day ledgers feed directly into tax filings, payroll registers, and monthly management reporting.",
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
  heading: "Speak with our Bengaluru consulting team",
  lead: "Looking for dependable accounting, taxation, or business compliance support? Reach out directly to review your requirements and confirm a written scope.",
  enquiriesTitle: "Direct Phone, WhatsApp & Email",
  enquiriesBody:
    "Call +91 81235 12929, message us on WhatsApp, or write by email during office hours to discuss your records and next steps.",
} as const;
