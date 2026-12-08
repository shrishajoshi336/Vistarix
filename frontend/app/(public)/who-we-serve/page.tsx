import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/sections/ContactBand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { HeroChoreography, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CLIENT_SEGMENTS, WHO_WE_SERVE_CLOSING, WHO_WE_SERVE_INTRO } from "@/content/segments";
import { getServiceBySlug } from "@/content/services";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Who We Serve in Bengaluru",
  description:
    "Accounting, tax and compliance support in Bengaluru for Proprietorships, Partnership Firms, MSMEs, Startups and Private Limited Companies.",
  path: "/who-we-serve",
  eyebrow: "Client Segments",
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
      <section className="bg-ivory pt-4 pb-8 sm:pt-6">
        <HeroChoreography className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <div className="mb-4">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Who We Serve" }]} />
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
                eyebrow="Client Segments"
                title="Who we serve"
                description={WHO_WE_SERVE_INTRO}
              />
            </div>
          </div>
        </HeroChoreography>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-10 sm:px-8 sm:py-14">
        <StaggerGroup className="space-y-5">
          {CLIENT_SEGMENTS.map((segment) => {
            const linkedServices = segment.relevantServiceSlugs
              .map((slug) => getServiceBySlug(slug))
              .filter((s): s is NonNullable<typeof s> => Boolean(s));

            return (
              <StaggerItem key={segment.number}>
                <section
                  id={segment.slug}
                  className="card-elevated scroll-mt-24 rounded-2xl border border-rule bg-ivory-raised px-5 py-7 sm:px-8 sm:py-9"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                      <span className="font-figure inline-flex h-8 w-8 items-center justify-center rounded-full bg-gold-tile text-xs font-semibold text-accent-ink">
                        {segment.number}
                      </span>
                      <h2 className="font-display mt-3 text-2xl font-semibold text-ink sm:text-3xl">
                        {segment.title}
                      </h2>
                    </div>

                    <div className="space-y-5 lg:col-span-5">
                      <p className="measure text-[1.01rem] leading-[1.68] text-ink">
                        {segment.summary}
                      </p>
                      <ul className="space-y-2 border-t border-rule pt-4">
                        {segment.needs.map((need) => (
                          <li
                            key={need}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            />
                            <span>{need}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-rule pt-4 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                      <p className="font-label mb-3 text-xs text-ink-soft">
                        Most relevant services
                      </p>
                      <ul className="space-y-1.5">
                        {linkedServices.map((srv) => (
                          <li key={srv.slug}>
                            <Link
                              href={`/services/${srv.slug}`}
                              className="inline-flex min-h-[44px] items-baseline gap-2 text-sm font-medium text-accent hover:text-accent-ink"
                            >
                              <span className="font-figure text-xs text-ink-soft">
                                {srv.number}
                              </span>
                              <span className="border-b border-accent/50 pb-0.5">{srv.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <p className="measure mt-10 rounded-2xl bg-gold-tile p-6 text-[1.02rem] leading-[1.7] text-ink sm:p-8">
          {WHO_WE_SERVE_CLOSING}
        </p>
      </section>

      <ContactBand />
    </>
  );
}
