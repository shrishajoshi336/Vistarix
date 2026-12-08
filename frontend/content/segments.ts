export interface ClientSegment {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  needs: string[];
  relevantServiceSlugs: [string, string, string];
}

export const CLIENT_SEGMENTS: readonly ClientSegment[] = [
  {
    number: "01",
    slug: "proprietorship-businesses",
    title: "Proprietorship Businesses",
    shortTitle: "Proprietorships",
    summary:
      "Sole proprietors need clean separation between personal and business finances without heavy administrative overhead. We handle day-to-day ledgers, GST returns, and annual proprietorship ITR preparation.",
    needs: [
      "Day-to-day cash, bank, and party ledger maintenance",
      "Monthly or quarterly GST returns and ITC checks",
      "Proprietorship Income Tax Return and AIS/26AS verification",
    ],
    relevantServiceSlugs: ["accounting-bookkeeping", "gst-services", "income-tax-itr"],
  },
  {
    number: "02",
    slug: "partnership-firms",
    title: "Partnership Firms",
    shortTitle: "Partnership Firms",
    summary:
      "Partnership firms require transparent partner capital tracking, systematic debtors and creditors reconciliation, and timely TDS and GST compliance so every partner shares accurate financial visibility.",
    needs: [
      "Ledger maintenance, BRS, and year-end accounts finalisation assistance",
      "Quarterly TDS returns and GST reconciliation",
      "Monthly profitability and receivables MIS reports",
    ],
    relevantServiceSlugs: ["accounting-bookkeeping", "tds-services", "mis-services"],
  },
  {
    number: "03",
    slug: "msmes",
    title: "MSMEs",
    shortTitle: "MSMEs",
    summary:
      "Micro, Small and Medium Enterprises balance tight working capital with multiple recurring statutory filings. We combine structured bookkeeping, inventory and cash flow MIS, and employee compliance under one roof.",
    needs: [
      "Udyam (MSME), Shop & Establishment, and trade licence support",
      "Monthly MIS dashboards, stock reports, and cash flow statements",
      "Payroll processing, PF, ESI, and Professional Tax compliance",
    ],
    relevantServiceSlugs: ["mis-services", "payroll-employee-compliance", "business-registration"],
  },
  {
    number: "04",
    slug: "startups-entrepreneurs",
    title: "Startups & Entrepreneurs",
    shortTitle: "Startups & Entrepreneurs",
    summary:
      "Early-stage teams need registrations completed cleanly and financial records structured for monthly cash tracking. We help founders focus on product and customers while keeping filings orderly.",
    needs: [
      "Foundational business registrations, PAN/TAN, Udyam, and GST setup",
      "Monthly budget variance analysis and cash flow tracking",
      "Structured payroll, payslips, and Professional Tax returns",
    ],
    relevantServiceSlugs: ["business-registration", "mis-services", "payroll-employee-compliance"],
  },
  {
    number: "05",
    slug: "private-limited-companies",
    title: "Private Limited Companies",
    shortTitle: "Private Limited Companies",
    summary:
      "Incorporated companies need disciplined monthly books, accurate TDS and GST reconciliations, and organised payroll registers ready for internal reviews and statutory auditor handover.",
    needs: [
      "Complete bookkeeping, BRS, trial balance, and year-end accounts preparation",
      "GST, TDS, PF, ESI, and Professional Tax compliance coordination",
      "Board-ready monthly MIS packs and budget variance analysis",
    ],
    relevantServiceSlugs: ["accounting-bookkeeping", "gst-services", "payroll-employee-compliance"],
  },
] as const;

export const WHO_WE_SERVE_INTRO =
  "We provide professional financial and compliance support to businesses across different stages of growth.";

export const WHO_WE_SERVE_CLOSING =
  "From managing everyday accounting requirements to supporting statutory compliances, we help businesses maintain financial discipline and operational efficiency.";
