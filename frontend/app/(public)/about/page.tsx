import type { Metadata } from "next";
import { ContactBand } from "@/components/sections/ContactBand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  HairlineRule,
  HeroChoreography,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ABOUT_COPY } from "@/content/about";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us in Bengaluru",
  description:
    "Vistarix Consulting Services in Hanumanthanagar, Banashankari, Bengaluru — our mission, values, and approach to accounting, tax, and compliance.",
  path: "/about",
  eyebrow: "About VCS",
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
      <section className="bg-ivory pt-4 pb-8 sm:pt-6">
        <HeroChoreography className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <div className="mb-4">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
          </div>

          <div className="relative overflow-hidden rounded-[24px] bg-ink px-6 py-8 text-ivory shadow-lg sm:px-10 sm:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(216,177,90,0.2),transparent_50%)]"
            />
            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <div data-gsap="hero-title">
                  <SectionHeading
                    as="h1"
                    tone="ink"
                    immediate
                    title="Dependable financial support, rooted in clarity"
                  />
                </div>

                <div
                  data-gsap="hero-copy"
                  className="mt-6 space-y-4 text-[1.03rem] leading-[1.7] text-ivory-deep"
                >
                  <p className="measure font-medium text-ivory">{ABOUT_COPY.brochureProfile}</p>
                  <p className="measure text-ivory-deep">{ABOUT_COPY.briefProfile}</p>
                  <p className="measure text-ivory-deep">
                    From our office in Banashankari 1st Stage, Hanumanthanagar, Bengaluru, we
                    support businesses and individuals with orderly books, recurring filings, and
                    management reports.
                  </p>
                </div>
              </div>

              <aside data-gsap="hero-stage" className="lg:col-span-4">
                <div className="rounded-2xl bg-ivory-raised p-6 text-ink shadow-md">
                  <p className="font-label mb-3 inline-flex rounded-full bg-gold-tile px-3 py-1 text-xs font-semibold text-accent-ink">
                    Scope clarification
                  </p>
                  <p className="text-sm leading-relaxed text-ink">{SITE_CONFIG.disclaimer}</p>
                </div>
              </aside>
            </div>
          </div>
        </HeroChoreography>
      </section>

      <section aria-labelledby="vision-mission-heading" className="bg-ivory py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <h2 id="vision-mission-heading" className="sr-only">
            Vision and Mission
          </h2>
          <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <StaggerItem className="rounded-2xl bg-gold-tile p-7 text-ink sm:p-9">
              <h3 className="font-label text-xs font-semibold text-accent-ink">Our Vision</h3>
              <p className="font-display mt-3 text-xl leading-[1.4] font-semibold text-ink sm:text-2xl">
                {ABOUT_COPY.vision}
              </p>
            </StaggerItem>
            <StaggerItem className="card-elevated rounded-2xl border border-rule bg-ivory-raised p-7 sm:p-9">
              <h3 className="font-label text-xs text-accent">Our Mission</h3>
              <p className="font-display mt-3 text-xl leading-[1.4] font-semibold text-ink sm:text-2xl">
                {ABOUT_COPY.mission}
              </p>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      <section
        aria-labelledby="values-heading"
        className="mx-auto max-w-[1240px] px-4 py-14 sm:px-8 sm:py-18"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              title={<span id="values-heading">Our Values</span>}
              description="Five standards that guide every ledger entry, filing schedule, and client conversation."
            />
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.08}>
            <ul className="card-elevated divide-y divide-rule overflow-hidden rounded-2xl border border-rule bg-ivory-raised">
              {ABOUT_COPY.values.map((value, idx) => (
                <li key={value} className="flex items-center gap-4 px-5 py-5 sm:px-7">
                  <span className="font-figure flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-tile text-xs font-semibold text-accent-ink">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-xl font-semibold text-ink sm:text-[1.35rem]">
                    {value}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <HairlineRule />
      </div>

      <section
        aria-labelledby="approach-heading"
        className="mx-auto max-w-[1240px] px-4 py-14 sm:px-8 sm:py-18"
      >
        <Reveal>
          <SectionHeading
            title={<span id="approach-heading">How we manage every engagement</span>}
            description={ABOUT_COPY.briefApproach}
            className="mb-10"
          />
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ABOUT_COPY.approachPillars.map((pillar) => (
            <StaggerItem
              key={pillar.number}
              className="card-elevated rounded-2xl border border-rule bg-ivory-raised p-6 sm:p-8"
            >
              <span className="font-figure inline-flex h-7 items-center rounded-full bg-gold-tile px-3 text-xs font-semibold text-accent-ink">
                {pillar.number}
              </span>
              <h3 className="font-display mt-3 text-xl font-semibold text-ink sm:text-2xl">
                {pillar.title}
              </h3>
              <p className="measure mt-2.5 text-[0.98rem] leading-[1.65] text-ink-soft">
                {pillar.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <ContactBand />
    </>
  );
}
