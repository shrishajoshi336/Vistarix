import type { Metadata } from "next";
import { ContactBand } from "@/components/sections/ContactBand";
import { LedgerIndex } from "@/components/sections/LedgerIndex";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DoubleUnderline } from "@/components/ui/DoubleUnderline";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/content/services";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Accounting, GST & Tax Services in Bengaluru",
  description:
    "Explore all eight consulting services in Bengaluru: Bookkeeping, GST, TDS, MIS Reporting, Payroll, ITR, Professional Tax and Business Registration.",
  path: "/services",
  eyebrow: "SERVICES · 01–08",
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
      <section className="mx-auto max-w-[1200px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />

        <SectionHeading
          as="h1"
          immediate
          eyebrow="SERVICE LEDGER · 01–08"
          title={
            <>
              Accounting, taxation, payroll and{" "}
              <DoubleUnderline immediate>compliance support</DoubleUnderline>
            </>
          }
          description="Every engagement starts with a clear written scope. Expand any row below to inspect what is included, or select a service title to view typical documents, workflow steps, and FAQs."
          className="mb-12"
        />

        <LedgerIndex services={SERVICES} defaultExpandedSlug="accounting-bookkeeping" />

        <p className="measure mt-8 text-sm leading-relaxed text-ink-soft">
          {SITE_CONFIG.disclaimer}
        </p>
      </section>

      <ContactBand />
    </>
  );
}
