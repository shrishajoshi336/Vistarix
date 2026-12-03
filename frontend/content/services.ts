export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  number: string;
  slug: string;
  shortCode: string;
  title: string;
  shortDescription: string;
  introduction: string[];
  inclusions: string[];
  audience: string[];
  documents: string[];
  process: [ServiceProcessStep, ServiceProcessStep, ServiceProcessStep];
  faqs: ServiceFaq[];
  relatedSlugs: [string, string];
  seo: {
    title: string;
    description: string;
  };
}

export const SERVICES: readonly ServiceItem[] = [
  {
    number: "01",
    slug: "accounting-bookkeeping",
    shortCode: "ACC · 01",
    title: "Accounting & Bookkeeping",
    shortDescription:
      "Day-to-day ledger maintenance, cash and bank reconciliation, and structured financial statements.",
    introduction: [
      "Accurate books keep everyday operations clear and prepare your business for tax filings, reviews, and commercial decisions. We maintain systematic ledgers, cash and bank records, and party reconciliations tailored to your transaction volume.",
      "Based in Bengaluru, our accounting and bookkeeping support follows a consistent monthly rhythm so founders and finance teams always know where balances stand.",
    ],
    inclusions: [
      "Day-to-day accounting and bookkeeping",
      "Ledger maintenance",
      "Cash and bank book maintenance",
      "Bank Reconciliation Statements (BRS)",
      "Debtors and creditors reconciliation",
      "Trial balance preparation",
      "Financial statements preparation",
      "Year-end accounts finalisation assistance",
    ],
    audience: [
      "Proprietorship businesses seeking organised monthly records",
      "Partnership firms and trading businesses tracking receivables and payables",
      "MSMEs and growing startups moving away from ad-hoc spreadsheets",
      "Private limited companies needing clean books ahead of year-end close",
    ],
    documents: [
      "Bank account statements and credit card statements for the period",
      "Sales invoices, credit notes, and purchase bills",
      "Cash expense vouchers and petty cash records",
      "Existing chart of accounts, opening balances, or prior trial balance",
      "Customer and vendor ledger confirmations where available",
    ],
    process: [
      {
        step: "Step 01",
        title: "Review current records",
        description:
          "We understand your business model, transaction volume, and existing accounting software or spreadsheets, then agree on a written scope.",
      },
      {
        step: "Step 02",
        title: "Record and reconcile",
        description:
          "Entries are posted systematically across cash, bank, sales, and purchase ledgers, followed by BRS and party reconciliations.",
      },
      {
        step: "Step 03",
        title: "Close and share statements",
        description:
          "We prepare trial balances and draft financial statements, highlighting open items for your review and year-end finalisation assistance.",
      },
    ],
    faqs: [
      {
        question: "What is a Bank Reconciliation Statement (BRS)?",
        answer:
          "A BRS matches entries in your accounting bank book against your actual bank statement so uncleared cheques, bank charges, or missing entries are identified early.",
      },
      {
        question: "Do you support businesses that are behind on their bookkeeping?",
        answer:
          "Yes. During consultation we review the backlog period, list missing records, and prepare a phased catch-up plan before moving to regular monthly maintenance.",
      },
      {
        question: "Do you provide statutory audit sign-off on financial statements?",
        answer:
          "No. Vistarix Consulting Services is a business and financial consulting service, not a Chartered Accountancy firm. We prepare ledgers, reconciliations, and year-end accounts finalisation assistance for management use or handover to your statutory auditor.",
      },
      {
        question: "How often are accounts updated and shared?",
        answer:
          "Frequency depends on your transaction volume and written engagement scope—typically weekly or monthly, with periodic debtors, creditors, and bank reconciliation summaries.",
      },
    ],
    relatedSlugs: ["gst-services", "mis-services"],
    seo: {
      title: "Accounting & Bookkeeping Services in Bengaluru",
      description:
        "Day-to-day accounting, ledger maintenance, bank reconciliation (BRS), and year-end accounts finalisation assistance in Bengaluru.",
    },
  },
  {
    number: "02",
    slug: "gst-services",
    shortCode: "GST · 02",
    title: "GST Services",
    shortDescription:
      "GST registration, monthly and quarterly return filing, Input Tax Credit reconciliation, and GSTR-9 assistance.",
    introduction: [
      "Goods and Services Tax (GST) compliance requires clean invoice data and careful matching between your sales register, purchase records, and portal statements. We assist businesses in Bengaluru and across Karnataka with registrations, amendments, and periodic return preparation.",
      "By reconciling Input Tax Credit (ITC) before filing, our team helps keep your GST records orderly and transparent.",
    ],
    inclusions: [
      "GST registration and amendments",
      "Monthly and quarterly GST return filing",
      "GSTR-1 and GSTR-3B preparation and filing",
      "Annual GST return assistance (GSTR-9)",
      "Input Tax Credit (ITC) reconciliation",
      "GST reconciliation",
    ],
    audience: [
      "New businesses applying for GST registration or updating registration details",
      "Traders, service providers, and MSMEs filing monthly or quarterly returns",
      "Businesses needing systematic Input Tax Credit matching against supplier filings",
      "Registered entities preparing annual GST return data (GSTR-9)",
    ],
    documents: [
      "PAN, Aadhaar, and constitutional documents of the business and proprietors/partners/directors",
      "Principal place of business proof (rental agreement, electricity bill, or consent letter)",
      "Sales register, tax invoices, and debit/credit notes",
      "Purchase register and vendor tax invoices for ITC verification",
      "Portal login credentials or OTP access when filing returns",
    ],
    process: [
      {
        step: "Step 01",
        title: "Collect invoice data",
        description:
          "We gather your monthly or quarterly sales and purchase registers and check HSN/SAC and tax-rate classifications provided in your invoices.",
      },
      {
        step: "Step 02",
        title: "Reconcile ITC and summaries",
        description:
          "We compare your purchase records against portal statements to flag mismatches before preparing GSTR-1 and GSTR-3B drafts.",
      },
      {
        step: "Step 03",
        title: "Approve and file returns",
        description:
          "Once you review and confirm the liability or credit summary, we assist with challan payment steps and file the returns.",
      },
    ],
    faqs: [
      {
        question: "What is Input Tax Credit (ITC) reconciliation?",
        answer:
          "ITC reconciliation compares the GST paid on your purchases against what your suppliers have reported on the GST portal so ineligible or missing credits are spotted before filing.",
      },
      {
        question: "What is the difference between GSTR-1 and GSTR-3B?",
        answer:
          "GSTR-1 reports outward supply (sales) invoice details, whereas GSTR-3B is a summary return used to report net tax liability, claim eligible ITC, and settle GST payments.",
      },
      {
        question: "Can you help update an address or add an additional place of business?",
        answer:
          "Yes. We prepare and submit GST registration amendment applications along with the supporting address documentation.",
      },
      {
        question: "Do you handle GST litigation or tribunal representation?",
        answer:
          "No. We provide return preparation, filing assistance, and record reconciliation. Legal representation or formal appellate matters fall outside our consulting scope.",
      },
    ],
    relatedSlugs: ["accounting-bookkeeping", "tds-services"],
    seo: {
      title: "GST Registration & Return Filing in Bengaluru",
      description:
        "GST registration, amendments, GSTR-1 & GSTR-3B filing, GSTR-9 assistance, and Input Tax Credit reconciliation in Bengaluru.",
    },
  },
  {
    number: "03",
    slug: "tds-services",
    shortCode: "TDS · 03",
    title: "TDS Services",
    shortDescription:
      "Quarterly TDS return preparation and filing, payment assistance, and correction statements.",
    introduction: [
      "Tax Deducted at Source (TDS) requires accurate deduction tracking, timely challan payments, and quarterly statement filing so deductees receive proper credit. We handle preparation, filing support, and corrections for businesses managing vendor, rent, salary, and professional payments.",
      "Keeping TDS records aligned with your monthly ledger prevents mismatches during annual tax reconciliation.",
    ],
    inclusions: [
      "TDS return preparation and filing",
      "Quarterly TDS compliance",
      "TDS payment assistance",
      "TDS correction",
    ],
    audience: [
      "Businesses and companies holding a TAN and deducting tax on salaries or vendor bills",
      "Proprietorships and partnership firms subject to TDS compliance",
      "Organisations that need to revise PAN details, challans, or entries via TDS correction statements",
    ],
    documents: [
      "TAN details and TRACES / Income Tax portal access",
      "Monthly deduction summary with deductee PANs, payment dates, and nature of payment",
      "Paid TDS challan receipts (CIN / BSR code details)",
      "Prior quarterly filing receipts or justification reports when filing corrections",
    ],
    process: [
      {
        step: "Step 01",
        title: "Verify deductions and PANs",
        description:
          "We review your monthly vendor and payroll deduction register, check PAN validity, and compile payable challan summaries.",
      },
      {
        step: "Step 02",
        title: "Assist with payment and return prep",
        description:
          "After challans are settled, we prepare the quarterly TDS statement and validate it against official file utilities.",
      },
      {
        step: "Step 03",
        title: "File and support certificates",
        description:
          "We submit the quarterly return, share the filing acknowledgement, and assist with Form 16/16A downloads or correction statements if needed.",
      },
    ],
    faqs: [
      {
        question: "What is a TDS correction statement?",
        answer:
          "A TDS correction statement updates an already filed quarterly return—for example, to fix a deductee's PAN, update challan mapping, or adjust a missed entry.",
      },
      {
        question: "Do I need a TAN before filing quarterly TDS returns?",
        answer:
          "Yes. A Tax Deduction and Collection Account Number (TAN) is required for standard business TDS deductions and quarterly returns; we also assist with TAN applications under our Business Registration service.",
      },
      {
        question: "Can you help reconcile TDS with our accounting books?",
        answer:
          "Yes. When paired with our Accounting & Bookkeeping service, we reconcile TDS payable ledgers against challans paid and returns filed.",
      },
      {
        question: "Do you guarantee zero interest or late fees on TDS defaults?",
        answer:
          "No consulting service can guarantee statutory outcomes. We maintain clear calendars and preparation workflows to support timely, accurate filings.",
      },
    ],
    relatedSlugs: ["income-tax-itr", "accounting-bookkeeping"],
    seo: {
      title: "TDS Return Filing & Compliance Support in Bengaluru",
      description:
        "Quarterly TDS return preparation and filing, TDS payment assistance, and TDS correction support for businesses in Bengaluru.",
    },
  },
  {
    number: "04",
    slug: "mis-services",
    shortCode: "MIS · 04",
    title: "MIS Services (Management Reporting)",
    shortDescription:
      "Monthly MIS reports, profitability and cash flow statements, budget variance, and decision-support dashboards.",
    introduction: [
      "Management Information System (MIS) reports translate raw accounting entries into clear monthly visibility over margins, receivables, stock, and cash flow. We structure reporting packs around the decisions business owners and managers actually make.",
      "Whether you run a trading business, service company, or growing startup, concise management reporting helps spot working-capital pressure early.",
    ],
    inclusions: [
      "Monthly MIS reports",
      "Sales and purchase analysis",
      "Income and expense analysis",
      "Profitability analysis",
      "Cash flow statements",
      "Debtors and creditors reports",
      "Inventory and stock reports",
      "Payroll MIS reports",
      "Business performance dashboards",
      "Budget preparation and variance analysis",
      "Management information and decision-support reports",
    ],
    audience: [
      "Founders and managing partners who want concise monthly P&L and cash visibility",
      "Trading and manufacturing MSMEs monitoring inventory turnover and receivables ageing",
      "Growing startups tracking departmental expenses against approved budgets",
      "Multi-unit businesses requiring standardised performance summaries",
    ],
    documents: [
      "Updated accounting ledgers or trial balance from your bookkeeping system",
      "Sales, purchase, and inventory registers for the reporting period",
      "Payroll summaries and departmental cost allocations",
      "Annual or quarterly budget baselines where variance analysis is needed",
    ],
    process: [
      {
        step: "Step 01",
        title: "Define reporting metrics",
        description:
          "We agree on the key metrics, cost centres, and comparison periods that matter most to your business decisions.",
      },
      {
        step: "Step 02",
        title: "Compile and validate data",
        description:
          "After books are reconciled, we structure sales, expense, working-capital, and payroll figures into a uniform reporting pack.",
      },
      {
        step: "Step 03",
        title: "Deliver monthly MIS pack",
        description:
          "You receive clear tables, variance notes, and cash flow summaries on a predictable schedule for management review.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between statutory accounts and MIS reports?",
        answer:
          "Statutory accounts follow formal annual compliance formats, whereas MIS reports are tailored monthly for internal management decisions—covering product margins, receivables ageing, and cash flow.",
      },
      {
        question: "Do I need to use your bookkeeping service to get MIS reporting?",
        answer:
          "Not necessarily. We can prepare MIS packs from your existing internal accounting team's reconciled data or combine both services under one engagement.",
      },
      {
        question: "How do budget preparation and variance analysis help a small business?",
        answer:
          "Comparing actual monthly income and expenses against a planned budget highlights unexpected cost increases or revenue shortfalls early enough to act.",
      },
      {
        question: "In what format are MIS reports and dashboards delivered?",
        answer:
          "Reports are typically shared as clean structured spreadsheets and PDF summaries tailored to your review cadence.",
      },
    ],
    relatedSlugs: ["accounting-bookkeeping", "payroll-employee-compliance"],
    seo: {
      title: "MIS & Management Reporting Services in Bengaluru",
      description:
        "Monthly MIS reports, profitability analysis, cash flow statements, budget variance, and business performance reporting in Bengaluru.",
    },
  },
  {
    number: "05",
    slug: "payroll-employee-compliance",
    shortCode: "PAY · 05",
    title: "Payroll & Employee Compliance",
    shortDescription:
      "Monthly salary processing, payslips, attendance tracking, and PF & ESI registration and return assistance.",
    introduction: [
      "Paying staff accurately and maintaining Provident Fund (PF) and Employees' State Insurance (ESI) records requires consistent monthly administration. We manage payroll computation, attendance inputs, payslip generation, and employee statutory return assistance.",
      "Pairing monthly payroll with clean statutory registers gives employers and employees transparent salary records.",
    ],
    inclusions: [
      "Monthly payroll processing",
      "Salary calculation and payslip preparation",
      "Employee attendance records",
      "PF registration and return assistance",
      "ESI registration and return assistance",
      "Employee-related statutory compliance",
    ],
    audience: [
      "Startups and MSMEs formalising monthly salary slips and attendance records",
      "Employers applying for PF and ESI registrations or handling monthly contributions",
      "Businesses seeking unified salary, TDS, PF, ESI, and Professional Tax coordination",
    ],
    documents: [
      "Employee master details (joining date, salary structure, PAN, bank details, UAN/ESIC numbers)",
      "Monthly attendance, leave, overtime, or variable pay inputs",
      "New joinee onboarding forms and exit settlement details",
      "Existing EPFO / ESIC employer portal credentials if already registered",
    ],
    process: [
      {
        step: "Step 01",
        title: "Collect monthly inputs",
        description:
          "Before the payroll cut-off date, you share attendance, leave adjustments, reimbursements, and new joinee or exit details.",
      },
      {
        step: "Step 02",
        title: "Compute salary and deductions",
        description:
          "We prepare the salary register covering gross pay, PF, ESI, Professional Tax, and TDS deductions, then share it for your approval.",
      },
      {
        step: "Step 03",
        title: "Issue payslips and file returns",
        description:
          "Upon your confirmation, we generate individual payslips, share bank-transfer summaries, and assist with monthly PF and ESI return filings.",
      },
    ],
    faqs: [
      {
        question: "What are PF and ESI compliance assistance services?",
        answer:
          "PF (Provident Fund) and ESI (Employees' State Insurance) are social-security contributions for eligible establishments and employees. We assist with employer registration, monthly ECR/return preparation, and record maintenance.",
      },
      {
        question: "Is Professional Tax included or separate?",
        answer:
          "Salary calculations factor in Professional Tax deductions, and we also offer dedicated Professional Tax registration and return support under Service 07.",
      },
      {
        question: "How is employee salary data kept confidential?",
        answer:
          "Payroll files and employee records are handled strictly by assigned team members on a need-to-know basis, with clear access protocols confirmed in our engagement terms.",
      },
      {
        question: "Can you assist a small team that does not yet have structured payslips?",
        answer:
          "Yes. We help set up salary components cleanly from scratch and issue clear monthly payslips for every team member.",
      },
    ],
    relatedSlugs: ["professional-tax", "tds-services"],
    seo: {
      title: "Payroll, PF & ESI Compliance Services in Bengaluru",
      description:
        "Monthly payroll processing, payslip preparation, attendance records, and PF & ESI registration and return assistance in Bengaluru.",
    },
  },
  {
    number: "06",
    slug: "income-tax-itr",
    shortCode: "ITR · 06",
    title: "Income Tax Services / ITR",
    shortDescription:
      "Income Tax Return preparation and filing support for individuals, salaried employees, proprietors, and professionals.",
    introduction: [
      "Filing an accurate Income Tax Return (ITR) starts with verifying your Annual Information Statement (AIS), Form 26AS, salary certificates, and business or investment records. We provide calm, systematic ITR preparation and filing assistance for individuals, freelancers, and proprietorship businesses.",
      "Every return is prepared strictly from verified supporting documents so your income and tax credits match official portal records.",
    ],
    inclusions: [
      "Individual Income Tax Return filing",
      "Salaried employees’ ITR filing",
      "Proprietorship business ITR filing",
      "Freelancers and professionals ITR filing",
      "Income from house property reporting",
      "Capital gains income reporting",
      "AIS and Form 26AS verification",
      "ITR filing for eligible other income sources",
      "Belated and revised ITR filing",
    ],
    audience: [
      "Salaried employees with Form 16, interest income, or property/capital gains",
      "Proprietorship business owners preparing annual business income filings",
      "Freelancers, consultants, and independent professionals",
      "Individuals needing AIS/26AS verification or belated/revised return assistance",
    ],
    documents: [
      "PAN, Aadhaar, and Income Tax portal access",
      "Form 16 / Form 16A and salary or retainer certificates",
      "AIS (Annual Information Statement), TIS, and Form 26AS summary",
      "Bank interest certificates, housing loan interest statements, and capital gains statements",
      "Profit & loss and balance sheet records for proprietorship or professional income",
    ],
    process: [
      {
        step: "Step 01",
        title: "Verify portal statements",
        description:
          "We review your AIS, TIS, and Form 26AS alongside Form 16, bank summaries, and capital gains statements to note every reported item.",
      },
      {
        step: "Step 02",
        title: "Prepare computation draft",
        description:
          "We prepare a clear income and tax computation summary based on your documents and walk you through each schedule before filing.",
      },
      {
        step: "Step 03",
        title: "File and share acknowledgement",
        description:
          "Once you confirm the computation and settle any self-assessment tax, we file the return and assist with e-verification.",
      },
    ],
    faqs: [
      {
        question: "What are AIS and Form 26AS?",
        answer:
          "Form 26AS shows taxes deducted or collected against your PAN, while the Annual Information Statement (AIS) also summarises reported interest, dividends, securities trades, and high-value transactions.",
      },
      {
        question: "Can you file a return if I missed the original due date or spotted an error?",
        answer:
          "Yes. Subject to statutory windows, we assist with belated ITR filings for missed returns and revised ITR filings to correct prior submissions.",
      },
      {
        question: "Do you handle statutory tax audits under the Income Tax Act?",
        answer:
          "No. Vistarix Consulting Services is not a Chartered Accountancy firm and does not conduct statutory tax audits or issue audit reports. We prepare accounting records and assist with ITR preparation.",
      },
      {
        question: "Do you promise tax refunds or specific tax savings?",
        answer:
          "No. Tax liability or any eligible refund depends strictly on verified income, tax credits, and prevailing provisions.",
      },
    ],
    relatedSlugs: ["tds-services", "accounting-bookkeeping"],
    seo: {
      title: "Income Tax Return (ITR) Filing Assistance in Bengaluru",
      description:
        "Individual, salaried, proprietorship, and freelancer ITR filing assistance, AIS & Form 26AS verification, and capital gains reporting in Bengaluru.",
    },
  },
  {
    number: "07",
    slug: "professional-tax",
    shortCode: "PT · 07",
    title: "Professional Tax Services",
    shortDescription:
      "Professional Tax registration assistance, monthly and annual returns, payment support, and ongoing compliance.",
    introduction: [
      "In Karnataka, employers and eligible self-employed professionals must manage state-level Professional Tax (PT) registrations, periodic deductions, and return filings. We help businesses in Bengaluru stay organised with both registration and recurring PT compliance.",
      "Handling Professional Tax alongside your monthly payroll ensures employee deductions and employer filings remain consistent.",
    ],
    inclusions: [
      "Professional Tax registration assistance",
      "Monthly Professional Tax returns",
      "Annual Professional Tax returns",
      "Professional Tax payment assistance",
      "Professional Tax compliance support",
    ],
    audience: [
      "Newly incorporated businesses and employers enrolling under Karnataka Professional Tax",
      "Employers filing monthly Professional Tax returns for salaried staff",
      "Sole proprietors, directors, and partners maintaining annual PT enrolment compliance",
    ],
    documents: [
      "Business registration documents (Certificate of Incorporation, Partnership Deed, or Udyam/Shop Act)",
      "PAN of the entity and KYC details of proprietor, partners, or directors",
      "Address proof of the business premises in Karnataka",
      "Monthly employee salary register (for employer PT returns)",
    ],
    process: [
      {
        step: "Step 01",
        title: "Check registration applicability",
        description:
          "We review your entity structure and employee headcount to determine required employer and enrolment registrations.",
      },
      {
        step: "Step 02",
        title: "Prepare registration or returns",
        description:
          "We compile monthly employee deduction tables or annual enrolment schedules and prepare the PT return draft.",
      },
      {
        step: "Step 03",
        title: "Assist with payment and filing",
        description:
          "After confirmation, we guide challan settlement and complete the portal return submission, archiving receipts for your records.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between PTRC and PTEC?",
        answer:
          "In general state terminology, employer registration (often called PTRC) covers deductions from employees' salaries, while enrolment registration (PTEC) covers the business or professional entity itself.",
      },
      {
        question:
          "Do employers need to file Professional Tax returns even in months with no changes?",
        answer:
          "Yes, periodic filing requirements apply to active registrations as specified by state rules; keeping filings regular avoids accumulated compliance gaps.",
      },
      {
        question: "Can Professional Tax be bundled with our monthly payroll?",
        answer:
          "Yes. Most clients combine Service 05 (Payroll & Employee Compliance) with Service 07 so salary deductions and PT filings happen together.",
      },
      {
        question: "Do you handle Karnataka Professional Tax registrations outside Bengaluru?",
        answer:
          "Yes. We support businesses located in Bengaluru as well as across Karnataka through digital documentation workflows.",
      },
    ],
    relatedSlugs: ["payroll-employee-compliance", "business-registration"],
    seo: {
      title: "Professional Tax Registration & Filing in Bengaluru",
      description:
        "Professional Tax registration assistance, monthly and annual PT returns, payment assistance, and compliance support in Bengaluru.",
    },
  },
  {
    number: "08",
    slug: "business-registration",
    shortCode: "REG · 08",
    title: "All Business Registration & Support",
    shortDescription:
      "Proprietorship/partnership setup, Udyam (MSME), Shop & Establishment, trade licence, PAN/TAN, IEC, and FSSAI assistance.",
    introduction: [
      "Starting or formalising a business involves multiple registrations—each requesting consistent address, identity, and activity details. We prepare applications, organise supporting paperwork, and track filings for foundational registrations across Bengaluru and Karnataka.",
      "Having your registrations aligned from day one prevents avoidable delays when opening bank accounts or applying for GST.",
    ],
    inclusions: [
      "Proprietorship/partnership registration",
      "Udyam (MSME) registration",
      "Shop and Establishment registration",
      "Trade licence assistance",
      "PAN and TAN application assistance",
      "Import Export Code (IEC) application assistance",
      "FSSAI registration and licence assistance",
      "Business documentation support",
    ],
    audience: [
      "Founders and sole proprietors setting up their first formal business registrations",
      "Retail shops, offices, and food businesses in Bengaluru needing local municipal or FSSAI licences",
      "Exporters and importers requiring an Import Export Code (IEC)",
      "MSMEs seeking Udyam registration for formal enterprise recognition",
    ],
    documents: [
      "PAN and Aadhaar of proprietor, partners, or authorised signatories",
      "Passport-size photographs and active mobile/email for portal OTPs",
      "Business premises proof (rental/lease agreement, recent utility bill, and owner NOC)",
      "Partnership deed draft or business activity description",
      "Cancelled cheque or bank account details where requested by the portal",
    ],
    process: [
      {
        step: "Step 01",
        title: "Confirm required registrations",
        description:
          "We discuss your business activity and location to list which registrations apply and confirm scope in writing.",
      },
      {
        step: "Step 02",
        title: "Prepare documentation and forms",
        description:
          "We assemble KYC, address proofs, and activity codes consistently across applications and verify details with you.",
      },
      {
        step: "Step 03",
        title: "Submit and deliver certificates",
        description:
          "We file the applications, track portal queries, and share issued registration certificates and acknowledgements.",
      },
    ],
    faqs: [
      {
        question: "What is Udyam (MSME) registration?",
        answer:
          "Udyam is the Government of India's official online registration for Micro, Small and Medium Enterprises, providing a permanent enterprise recognition number.",
      },
      {
        question: "When is a Shop and Establishment registration required?",
        answer:
          "Commercial offices, shops, and service establishments operating from physical premises in Karnataka generally obtain Shop and Establishment registration under state labour rules.",
      },
      {
        question: "Do you incorporate Private Limited companies or issue statutory certifications?",
        answer:
          "We provide business documentation support and foundational registrations (proprietorship/partnership support, Udyam, Shop & Establishment, trade licence, PAN/TAN, IEC, FSSAI). Statutory certifications that legally require a practising CA/CS/lawyer are not issued by VCS.",
      },
      {
        question:
          "Can you help check whether a food business needs basic FSSAI registration or a state licence?",
        answer:
          "Yes. During consultation we review your business category and operational details to assist with the appropriate FSSAI application.",
      },
    ],
    relatedSlugs: ["gst-services", "professional-tax"],
    seo: {
      title: "Business Registration, Udyam & Licence Support in Bengaluru",
      description:
        "Udyam (MSME), Shop and Establishment, trade licence, PAN/TAN, IEC, FSSAI, and proprietorship/partnership registration support in Bengaluru.",
    },
  },
] as const;

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
