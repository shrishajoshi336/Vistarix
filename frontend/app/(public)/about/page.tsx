import type { Metadata } from "next";
import { ContactBand } from "@/components/sections/ContactBand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DoubleUnderline } from "@/components/ui/DoubleUnderline";
import { JsonLd } from "@/components/ui/JsonLd";
import { RedPenMark } from "@/components/ui/RedPenMark";
import { HairlineRule, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ABOUT_COPY } from "@/content/about";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us in Bengaluru",
  description:
    "Vistarix Consulting Services in Hanumanthanagar, Banashankari, Bengaluru — our mission, values, and approach to accounting, tax, and compliance.",
  path: "/about",
  eyebrow: "ABOUT VCS",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <section className="mx-auto max-w-[1200px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionHeading
              as="h1"
              immediate
              eyebrow="ABOUT VISTARIX CONSULTING SERVICES"
              title={
                <>
                  Dependable financial support,{" "}
                  <DoubleUnderline immediate>rooted in clarity</DoubleUnderline>
                </>
              }
            />

            <div className="mt-8 space-y-5 text-[1.0625rem] leading-[1.7] text-ink">
              <p className="measure font-medium">{ABOUT_COPY.brochureProfile}</p>
              <p className="measure text-ink-soft">{ABOUT_COPY.briefProfile}</p>
              <p className="measure text-ink-soft">
                From our office in Banashankari 1st Stage, Hanumanthanagar, Bengaluru, we support
                businesses and individuals with orderly books, recurring filings, and management
                reports.
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-rule bg-ivory-raised p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <RedPenMark variant="dash" immediate />
                <p className="font-label text-xs uppercase text-ink-soft">Scope Clarification</p>
              </div>
              <p className="text-sm leading-relaxed text-ink">{SITE_CONFIG.disclaimer}</p>
            </div>
          </aside>
        </div>
      </section>

      <section
        aria-labelledby="vision-mission-heading"
        className="border-y border-rule bg-ivory-deep py-16"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 id="vision-mission-heading" className="sr-only">
            Vision and Mission
          </h2>
          <div className="grid grid-cols-1 divide-y divide-rule border-y border-rule md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="py-8 md:pr-10">
              <p className="font-label text-xs uppercase text-ink-soft">01 · Our Vision</p>
              <p className="font-display mt-3 text-2xl leading-[1.35] font-medium text-ink">
                {ABOUT_COPY.vision}
              </p>
            </div>
            <div className="py-8 md:pl-10">
              <p className="font-label text-xs uppercase text-ink-soft">02 · Our Mission</p>
              <p className="font-display mt-3 text-2xl leading-[1.35] font-medium text-ink">
                {ABOUT_COPY.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="values-heading"
        className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="CORE PRINCIPLES"
              title={<span id="values-heading">Our Values</span>}
              description="Five standards that guide every ledger entry, filing schedule, and client conversation."
            />
          </div>
          <div className="lg:col-span-8">
            <ol className="divide-y divide-rule border-y border-rule bg-ivory-raised">
              {ABOUT_COPY.values.map((value, idx) => (
                <li
                  key={value}
                  className="flex items-baseline justify-between gap-4 px-5 py-5 sm:px-6"
                >
                  <span className="font-display text-xl font-medium text-ink">{value}</span>
                  <span className="font-label text-xs text-ink-soft">0{idx + 1}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <HairlineRule />
      </div>

      <section
        aria-labelledby="approach-heading"
        className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20"
      >
        <Reveal>
          <SectionHeading
            eyebrow="OUR APPROACH"
            title={<span id="approach-heading">How we manage every engagement</span>}
            description={ABOUT_COPY.briefApproach}
            className="mb-12"
          />

          <div className="grid grid-cols-1 divide-y divide-rule border-y border-rule md:grid-cols-2 md:divide-x md:divide-y-0">
            {ABOUT_COPY.approachPillars.map((pillar, idx) => (
              <div
                key={pillar.number}
                className={`py-7 md:px-7 ${idx < 2 ? "md:border-b md:border-rule" : ""} ${
                  idx % 2 === 0 ? "md:pl-0" : "md:pr-0"
                }`}
              >
                <p className="font-label text-xs uppercase text-ink-soft">Pillar {pillar.number}</p>
                <h3 className="font-display mt-2 text-2xl font-medium text-ink">{pillar.title}</h3>
                <p className="measure mt-2.5 text-[0.98rem] leading-[1.65] text-ink-soft">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <ContactBand />
    </>
  );
}
