import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { Prose } from "@/components/ui/Prose";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Disclaimer",
  description:
    "Important scope and professional disclaimer for Vistarix Consulting Services website information.",
  path: "/disclaimer",
  eyebrow: "DISCLAIMER",
});

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Disclaimer", path: "/disclaimer" },
        ])}
      />
      <section className="mx-auto max-w-[1200px] px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-24">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Disclaimer" }]} />

        <SectionHeading
          as="h1"
          immediate
          eyebrow="SCOPE & REGULATORY CLARITY"
          title="Disclaimer"
          className="mb-10"
        />

        <Prose>
          <h2>Nature of services</h2>
          <p>{SITE_CONFIG.disclaimer}</p>
          <p>
            {SITE_CONFIG.name} provides accounting, bookkeeping, MIS reporting, payroll processing
            assistance, business registration assistance, and tax return preparation support. It is
            not a Chartered Accountancy (CA) firm, Company Secretary practice, or law firm, and does
            not perform statutory audits or issue statutory certifications restricted to regulated
            professions.
          </p>

          <h2>No guarantee of statutory outcomes</h2>
          <p>
            Tax liabilities, Input Tax Credit eligibility, refunds, registration approvals, and
            compliance timelines depend on verified client records, third-party portal processing,
            and prevailing laws and notifications. Nothing on this website constitutes a promise of
            refunds, tax savings, or regulatory approvals.
          </p>

          <h2>General information only</h2>
          <p>
            Static service descriptions and articles published on this website are general
            educational summaries. Specific tax rates, thresholds, or filing dates change
            periodically and should always be verified against official government notifications and
            confirmed in writing during consultation.
          </p>
        </Prose>
      </section>
    </>
  );
}
