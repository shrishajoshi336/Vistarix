import type { Metadata } from "next";
import { ContactBand } from "@/components/sections/ContactBand";
import { DeliverablePreview } from "@/components/sections/DeliverablePreview";
import { LedgerIndex } from "@/components/sections/LedgerIndex";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { HeroChoreography, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/content/services";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Accounting, GST & Tax Services in Bengaluru",
  description:
    "Explore all eight consulting services in Bengaluru: Bookkeeping, GST, TDS, MIS Reporting, Payroll, ITR, Professional Tax and Business Registration.",
  path: "/services",
  eyebrow: "Services 01–08",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <section className="bg-ivory pt-4 pb-8 sm:pt-6">
        <HeroChoreography className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <div className="mb-4">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
          </div>

          <div className="relative overflow-hidden rounded-[24px] bg-ink px-6 py-8 text-ivory shadow-lg sm:px-10 sm:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(216,177,90,0.2),transparent_50%)]"
            />
            <div data-gsap="hero-title" className="relative z-10">
              <SectionHeading
                as="h1"
                tone="ink"
                immediate
                eyebrow="Services 01–08"
                title="Accounting, taxation, payroll and compliance support"
                description="Every engagement starts with a clear written scope. Expand any row below to inspect what is included, or select a service title to view typical documents, workflow steps, and FAQs."
              />
            </div>
          </div>
        </HeroChoreography>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-10 sm:px-8 sm:py-14">
        <Reveal>
          <LedgerIndex services={SERVICES} defaultExpandedSlug="accounting-bookkeeping" />
        </Reveal>

        <Reveal className="mt-14" delay={0.08}>
          <div className="mb-5">
            <h2 className="font-display text-2xl font-semibold text-ink">
              How services combine in recurring practice
            </h2>
            <p className="measure mt-1.5 text-sm leading-relaxed text-ink-soft">
              Review the inputs, checks, and outputs across monthly books, GST, and payroll cycles.
            </p>
          </div>
          <DeliverablePreview />
        </Reveal>

        <p className="measure mt-10 text-sm leading-relaxed text-ink-soft">
          {SITE_CONFIG.disclaimer}
        </p>
      </section>

      <ContactBand />
    </>
  );
}
