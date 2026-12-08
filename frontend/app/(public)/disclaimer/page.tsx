import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { Prose } from "@/components/ui/Prose";
import { HeroChoreography } from "@/components/ui/Reveal";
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
      <section className="mx-auto max-w-[1240px] px-4 pt-6 pb-20 sm:px-8 sm:pb-24">
        <div className="mb-4">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Disclaimer" }]} />
        </div>

        <HeroChoreography>
          <div
            data-gsap="hero-title"
            className="mb-8 overflow-hidden rounded-[24px] bg-ink px-6 py-8 text-ivory shadow-lg sm:px-10 sm:py-10"
          >
            <SectionHeading as="h1" tone="ink" immediate title="Disclaimer" />
          </div>

          <div
            data-gsap="hero-copy"
            className="card-elevated rounded-2xl border border-rule bg-ivory-raised p-6 sm:p-10"
          >
            <Prose>
              <h2>Nature of services</h2>
              <p>{SITE_CONFIG.disclaimer}</p>
              <p>
                {SITE_CONFIG.name} provides accounting, bookkeeping, MIS reporting, payroll
                processing assistance, business registration assistance, and tax return preparation
                support. It is not a Chartered Accountancy (CA) firm, Company Secretary practice, or
                law firm, and does not perform statutory audits or issue statutory certifications
                restricted to regulated professions.
              </p>

              <h2>No guarantee of statutory outcomes</h2>
              <p>
                Tax liabilities, Input Tax Credit eligibility, refunds, registration approvals, and
                compliance timelines depend on verified client records, third-party portal
                processing, and prevailing laws and notifications. Nothing on this website
                constitutes a promise of refunds, tax savings, or regulatory approvals.
              </p>

              <h2>General information only</h2>
              <p>
                Static service descriptions and articles published on this website are general
                educational summaries. Specific tax rates, thresholds, or filing dates change
                periodically and should always be verified against official government notifications
                and confirmed in writing during consultation.
              </p>
            </Prose>
          </div>
        </HeroChoreography>
      </section>
    </>
  );
}
