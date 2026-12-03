import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/sections/ContactBand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DoubleUnderline } from "@/components/ui/DoubleUnderline";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CLIENT_SEGMENTS, WHO_WE_SERVE_CLOSING, WHO_WE_SERVE_INTRO } from "@/content/segments";
import { getServiceBySlug } from "@/content/services";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Who We Serve in Bengaluru",
  description:
    "Accounting, tax and compliance support in Bengaluru for Proprietorships, Partnership Firms, MSMEs, Startups and Private Limited Companies.",
  path: "/who-we-serve",
  eyebrow: "CLIENT SEGMENTS",
});

export default function WhoWeServePage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Who We Serve", path: "/who-we-serve" },
        ])}
      />
      <section className="mx-auto max-w-[1200px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Who We Serve" }]} />

        <SectionHeading
          as="h1"
          immediate
          eyebrow="CLIENT SEGMENTS · 01–05"
          title={
            <>
              Who we <DoubleUnderline immediate>serve</DoubleUnderline>
            </>
          }
          description={WHO_WE_SERVE_INTRO}
          className="mb-14"
        />

        <div className="divide-y divide-rule border-y border-rule">
          {CLIENT_SEGMENTS.map((segment) => {
            const linkedServices = segment.relevantServiceSlugs
              .map((slug) => getServiceBySlug(slug))
              .filter((s): s is NonNullable<typeof s> => Boolean(s));

            return (
              <section key={segment.number} className="py-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="font-label text-xs uppercase text-ink-soft">
                      Segment {segment.number}
                    </p>
                    <h2 className="font-display mt-2 text-2xl font-medium text-ink sm:text-3xl">
                      {segment.title}
                    </h2>
                  </div>

                  <div className="space-y-5 lg:col-span-5">
                    <p className="measure text-[1.03rem] leading-[1.68] text-ink">
                      {segment.summary}
                    </p>
                    <ul className="space-y-2 border-t border-rule pt-4">
                      {segment.needs.map((need) => (
                        <li
                          key={need}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft"
                        >
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-brass" />
                          <span>{need}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-rule pt-4 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                    <p className="font-label mb-3 text-xs uppercase text-ink-soft">
                      Most Relevant Services
                    </p>
                    <ul className="space-y-2.5">
                      {linkedServices.map((srv) => (
                        <li key={srv.slug}>
                          <Link
                            href={`/services/${srv.slug}`}
                            className="inline-flex items-baseline gap-2 border-b border-brass pb-0.5 text-sm font-medium text-ink hover:text-ink-soft"
                          >
                            <span className="font-label text-[0.7rem] text-ink-soft">
                              {srv.number}
                            </span>
                            <span>{srv.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <p className="measure mt-12 border-l-2 border-brass pl-5 text-[1.0625rem] leading-[1.7] text-ink">
          {WHO_WE_SERVE_CLOSING}
        </p>
      </section>

      <ContactBand />
    </>
  );
}
