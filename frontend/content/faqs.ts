import type { ServiceFaq } from "./services";

export const HOME_FAQS: readonly ServiceFaq[] = [
  {
    question: "What services does Vistarix Consulting Services provide?",
    answer:
      "We provide eight structured financial and business consulting services: Accounting & Bookkeeping, GST Services, TDS Services, MIS Services (Management Reporting), Payroll & Employee Compliance, Income Tax Services / ITR, Professional Tax Services, and All Business Registration & Support.",
  },
  {
    question: "Is Vistarix Consulting Services a Chartered Accountancy (CA) firm?",
    answer:
      "No. Vistarix Consulting Services is a business and financial consulting service. We provide accounting, bookkeeping, MIS reporting, registration assistance, and tax return preparation support, and we do not perform statutory audits or issue CA certifications.",
  },
  {
    question: "Where is your office located and do you work with businesses across Bengaluru?",
    answer:
      "Our office is located at No. 500, 2nd Floor, 3rd Main, Banashankari 1st Stage, 1st Block, Hanumanthanagar, Bengaluru – 560050, Karnataka, India. We support individuals, startups, and businesses across Bengaluru and Karnataka.",
  },
  {
    question: "How do we start an engagement with VCS?",
    answer:
      "You can reach us directly on +91 81235 12929 by phone or WhatsApp, or email us. We discuss your requirements, review your current records, and confirm the exact scope of work in writing before starting.",
  },
  {
    question:
      "Can we engage VCS for multiple services such as bookkeeping, GST, and payroll together?",
    answer:
      "Yes. Many clients combine Accounting & Bookkeeping with GST, TDS, Payroll, Professional Tax, and monthly MIS reporting so all ledgers and filings stay consistent in one place.",
  },
] as const;
