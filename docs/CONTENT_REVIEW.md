# Content & Compliance Review Checklist

**Action Required:** The business owner must review and confirm every item below before public launch.

---

## 1. Professional & Regulatory Positioning

All pages have been written to strictly describe **Vistarix Consulting Services (VCS)** as a **business and financial consulting service**—never as a Chartered Accountancy (CA) firm or statutory auditor, and never guaranteeing refunds, approvals, savings, or zero penalties.

- [ ] Confirm service introductions and FAQs in `frontend/content/services.ts` accurately describe VCS's permitted consulting scope.
- [ ] Confirm footer and `/disclaimer` wording:
  > _"Vistarix Consulting Services is a business and financial consulting service. Information on this website is general in nature and is not legal, tax or audit advice. The scope of every engagement is confirmed in writing."_

## 2. Evergreen Indian Tax & Compliance Statements (Verify Before Launch)

No tax rates, turnover thresholds, statutory due dates, fees, or penalties are hardcoded on static pages. Verify that every general statement below remains accurate and aligned with VCS's service practice:

- [ ] **01 Accounting & Bookkeeping**: BRS definition, ledger/trial balance preparation, and disclaimer that statutory audit sign-off is outside VCS's scope.
- [ ] **02 GST Services**: General explanation of Input Tax Credit (ITC) reconciliation, GSTR-1 (outward supply details), GSTR-3B (summary liability/credit return), GSTR-9 assistance, and registration amendments. Note that brief's mention of GSTR-2B reconciliation is covered under general ITC / GST reconciliation per brochure inclusions.
- [ ] **03 TDS Services**: Requirement of TAN for standard deductions, quarterly TDS statements, Form 16/16A download assistance, and TDS correction statements.
- [ ] **04 MIS Services (Management Reporting)**: Distinction between internal monthly MIS packs and formal annual statutory statements.
- [ ] **05 Payroll & Employee Compliance**: General summary of PF (Provident Fund) and ESI (Employees' State Insurance) employer registration and monthly ECR/return assistance.
- [ ] **06 Income Tax Services / ITR**: General summary of AIS, TIS, Form 26AS verification, belated/revised filing assistance (subject to statutory windows), and explicit exclusion of statutory tax audits.
- [ ] **07 Professional Tax Services**: General distinction between Karnataka employer PT obligations and entity enrolment, and monthly/annual filing cadence.
- [ ] **08 All Business Registration & Support**: General summaries of Udyam (MSME), Shop and Establishment, trade licence, PAN/TAN, IEC, and FSSAI registration/licence assistance, and exclusion of statutory certifications requiring a practising CA/CS/advocate.

## 3. Copy Adjustments Made Against the Design Brief

- [ ] **About Us — Our Vision**: Design Brief Section 4 used the word _"empowering"_. Per the style rule prohibiting filler words (`empower`, `seamless`, `journey`, `cutting-edge`, `synergy`, `unlock`), this was adjusted to _"supporting"_:
  > _"To become a trusted financial and business consulting partner, supporting businesses through reliable financial solutions."_
- [ ] **Spelling & Address Normalisation**: British/Indian English enforced (`organisations`, `licence`, `finalisation`, `personalised`, `organised`, `Hanumanthanagar`); full address from the printed brochure (`No. 500, 2nd Floor, 3rd Main, Banashankari 1st Stage, 1st Block, Hanumanthanagar, Bengaluru – 560050, Karnataka, India`) used consistently.

## 4. Open Business Confirmations

- [ ] **WhatsApp Number**: Assumed `+91 81235 12929` (`https://wa.me/918123512929`) behind `NEXT_PUBLIC_WHATSAPP_ENABLED`. Confirm if active for client enquiries, or set `NEXT_PUBLIC_WHATSAPP_ENABLED=false`.
- [ ] **Office Operating Days**: Brochure states `9:30 AM – 7:30 PM` without days of the week. Days are omitted across the UI and omitted from Schema.org `OpeningHoursSpecification`. Confirm operating days (e.g., Monday – Saturday) so they can be added cleanly.
- [ ] **Privacy Policy (`/privacy-policy`)**: Drafted with India's **Digital Personal Data Protection Act, 2023 (DPDP Act)** in mind for direct phone, WhatsApp, and email communications (with no web contact forms or tracking cookies). Have legal counsel or the business owner review before launch.
- [ ] **Final Logo Assets**: Confirm whether `frontend/public/brand/logo-lockup.png` and `logo-mark.png` (derived from `logo.png`) are final or supply final master SVG/PNG files.
- [ ] **Custom Domain (`SITE_URL`)**: Supply purchased production domain once registered.
