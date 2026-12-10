import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Phone, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ContactBand } from "@/components/sections/ContactBand";
import { DeliverablePreview } from "@/components/sections/DeliverablePreview";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { LedgerIndex } from "@/components/sections/LedgerIndex";
import { Button } from "@/components/ui/Button";
import { FinancialScopeCard } from "@/components/ui/FinancialScopeCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { HeroChoreography, Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { HOME_COPY, HOW_WE_WORK_STEPS, WHY_CHOOSE_POINTS } from "@/content/about";
import { HOME_FAQS } from "@/content/faqs";
import { CLIENT_SEGMENTS, WHO_WE_SERVE_CLOSING, WHO_WE_SERVE_INTRO } from "@/content/segments";
import { SERVICES } from "@/content/services";
import {
  buildFaqPageJsonLd,
  buildOrganizationAndServiceJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { getWhatsAppHref, isWhatsAppEnabled, SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Vistarix Consulting Services | Bookkeeping, GST & Tax",
  description:
    "Accounting, bookkeeping, GST filing, TDS, MIS, payroll, ITR, Professional Tax & business registration in Hanumanthanagar, Bengaluru. Call +91 81235 12929.",
  path: "/",
  eyebrow: "Bengaluru Accounting & Compliance",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildOrganizationAndServiceJsonLd()} />
      <JsonLd data={buildFaqPageJsonLd(HOME_FAQS)} />

      {/* 1. Framed Sovereign Navy Hero Panel + Floating Practice Scope Card (Zeifmans UI Pattern) */}
      <section aria-labelledby="home-hero-heading" className="bg-ivory pt-3 pb-8 sm:pt-4">
        <HeroChoreography className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <div
            data-gsap="hero-lift-trigger"
            className="relative overflow-hidden rounded-[24px] bg-ink px-5 pt-7 pb-0 text-ivory shadow-lg sm:px-9 sm:py-8"
          >
            {/* Subtle atmospheric lighting & architectural ledger grid lines (zero fake photos) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(216,177,90,0.22),transparent_48%),radial-gradient(circle_at_12%_88%,rgba(184,145,70,0.14),transparent_45%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #FDFBF7 1px, transparent 1px), linear-gradient(to bottom, #FDFBF7 1px, transparent 1px)",
                backgroundSize: "56px 56px",
              }}
            />

            {/* Top hero pill strip matching reference corner pills */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-ivory/10 px-3.5 py-1.5 text-xs font-medium text-ivory-deep backdrop-blur-md">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold-luminous" />
                <span>{SITE_CONFIG.heroLabel}</span>
              </div>

              <div className="hidden items-center gap-2 rounded-full border border-ivory/15 bg-ivory/10 px-3.5 py-1.5 text-xs font-medium text-ivory-deep backdrop-blur-md sm:inline-flex">
                <ShieldCheck className="h-3.5 w-3.5 text-gold-luminous" aria-hidden="true" />
                <span>Written scope confirmed before start</span>
              </div>
            </div>

            {/* Hero 12-column composition */}
            <div className="relative z-10 mt-6 grid grid-cols-1 items-start gap-8 lg:mt-7 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div
                data-gsap="hero-copy-column"
                className="relative z-10 origin-top max-md:will-change-transform lg:col-span-7"
              >
                <div data-gsap="hero-title">
                  <h1
                    id="home-hero-heading"
                    className="font-display hero-display-scale font-semibold text-ivory"
                  >
                    <span className="block text-ivory">Simplifying finance.</span>
                    <span className="mt-1 block text-gold-luminous">Strengthening businesses.</span>
                  </h1>
                </div>

                <p
                  data-gsap="hero-copy"
                  className="measure mt-5 text-[1.03rem] leading-[1.68] text-ivory-deep sm:text-[1.1rem]"
                >
                  {HOME_COPY.welcomeLead}
                </p>

                <div data-gsap="hero-actions" className="mt-7 flex flex-wrap items-center gap-3">
                  <Button href="/services" variant="primary" surface="ink">
                    <span>{HOME_COPY.primaryCta}</span>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink text-ivory">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Button>
                  <Button
                    href={SITE_CONFIG.phone.href}
                    variant="secondary"
                    surface="ink"
                    data-analytics-event="phone_click"
                    data-analytics-location="home_hero"
                  >
                    <Phone className="h-4 w-4 text-gold-luminous" aria-hidden="true" />
                    <span>Call {SITE_CONFIG.phone.display}</span>
                  </Button>
                </div>
              </div>

              <div data-gsap="hero-stage" className="relative z-30 min-w-0 lg:col-span-5">
                <div
                  data-gsap="hero-lift-target"
                  className="origin-top max-md:will-change-transform"
                >
                  <FinancialScopeCard />
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Horizontal Overview Row directly below framed hero (matching Image 1 & 2) */}
          <div data-gsap="hero-rule" className="mt-8 border-b border-rule pb-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
              <p className="font-label pt-1 text-xs font-medium text-ink-soft lg:col-span-2">
                Practice overview
              </p>

              <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-10 lg:grid-cols-4">
                <div>
                  <dt className="font-label text-xs text-accent">Advisory scope</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    Written scope confirmed before start
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-xs text-accent">Office location</dt>
                  <dd className="mt-1 text-sm text-ink">
                    Banashankari 1st Stage, {SITE_CONFIG.address.city}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-xs text-accent">Office hours</dt>
                  <dd className="mt-1 text-sm text-ink">{SITE_CONFIG.officeHours.hoursOnly}</dd>
                </div>
                {isWhatsAppEnabled() ? (
                  <div>
                    <dt className="font-label text-xs text-accent">Direct messaging</dt>
                    <dd className="mt-0.5">
                      <a
                        href={getWhatsAppHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-analytics-event="whatsapp_click"
                        data-analytics-location="home_strip"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-ink underline decoration-brass underline-offset-4 hover:text-accent"
                      >
                        <span>Message on WhatsApp</span>
                        <ArrowRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                ) : (
                  <div>
                    <dt className="font-label text-xs text-accent">Email</dt>
                    <dd className="mt-0.5">
                      <a
                        href={SITE_CONFIG.email.href}
                        className="inline-flex min-h-[40px] items-center text-sm font-medium text-ink underline decoration-brass underline-offset-4 hover:text-accent"
                      >
                        {SITE_CONFIG.email.address}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </HeroChoreography>
      </section>

      {/* 2. Asymmetric Bento Feature Grid ("More than technical expertise..." pattern from Image 2) */}
      <section aria-labelledby="home-why-heading" className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <Reveal>
            <div className="mb-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-label mb-2.5 inline-flex items-center gap-2 text-xs text-accent">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
                  <span>Why Vistarix</span>
                </p>
                <h2
                  id="home-why-heading"
                  className="font-display section-display-scale font-semibold text-ink"
                >
                  <span className="block text-ink">Steady numbers,</span>
                  <span className="block text-ink-soft/80">clear accountability.</span>
                </h2>
              </div>

              <div className="lg:col-span-5">
                <p className="measure text-base leading-[1.65] text-ink-soft">
                  Built around written scope, pre-filing reconciliation checks, and direct
                  consultant access from initial onboarding through recurring returns.
                </p>
                <div className="mt-5">
                  <Link
                    href="/about"
                    className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-border-control bg-ivory-raised py-1.5 pr-1.5 pl-4 text-sm font-medium text-ink transition-colors hover:border-ink"
                  >
                    <span>About our practice</span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold-tile text-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Large Dark Navy Bento Block: 3-Step Onboarding & Execution Process */}
            <StaggerItem className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-ink p-7 text-ivory shadow-sm sm:p-9 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(216,177,90,0.18),transparent_55%)]"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-label text-xs text-gold-luminous">
                    01–03 Engagement Flow
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ivory/10 text-gold-luminous">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <h3
                  id="home-process-heading"
                  className="font-display mt-3 text-2xl font-semibold text-ivory sm:text-[1.7rem]"
                >
                  Three steps from first call to recurring delivery
                </h3>

                <ol className="mt-6 space-y-4 border-t border-ivory/15 pt-5">
                  {HOW_WE_WORK_STEPS.map((item, idx) => (
                    <li key={item.step} className="flex items-start gap-3.5">
                      <span className="font-figure mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-luminous/20 text-xs font-semibold text-gold-luminous">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ivory">{item.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-ivory-deep">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="relative z-10 mt-7 border-t border-ivory/15 pt-5">
                <Link
                  href="/services"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gold-luminous px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-brass"
                >
                  <span>Explore all 8 services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </StaggerItem>

            {/* Right Asymmetric Bento Stack: Top Dark Block + Bottom Champagne & Porcelain Pair */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {/* Top full-span Navy Bento tile */}
              <StaggerItem className="rounded-2xl bg-ink p-7 text-ivory shadow-sm sm:col-span-2 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-label text-xs text-gold-luminous">Core practice tenets</p>
                    <h3 className="font-display mt-2 text-2xl font-semibold text-ivory">
                      {WHY_CHOOSE_POINTS[0]!.title} &amp; {WHY_CHOOSE_POINTS[1]!.title}
                    </h3>
                  </div>
                  <Link
                    href="/services"
                    aria-label="Inspect our service tracks"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-luminous text-ink transition-transform hover:scale-105"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 border-t border-ivory/15 pt-5 sm:grid-cols-2">
                  <div>
                    <p className="font-figure text-xs text-gold-luminous">
                      {WHY_CHOOSE_POINTS[0]!.number}
                    </p>
                    <p className="mt-1 text-base font-semibold text-ivory">
                      {WHY_CHOOSE_POINTS[0]!.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ivory-deep">
                      {WHY_CHOOSE_POINTS[0]!.description}
                    </p>
                  </div>
                  <div>
                    <p className="font-figure text-xs text-gold-luminous">
                      {WHY_CHOOSE_POINTS[1]!.number}
                    </p>
                    <p className="mt-1 text-base font-semibold text-ivory">
                      {WHY_CHOOSE_POINTS[1]!.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ivory-deep">
                      {WHY_CHOOSE_POINTS[1]!.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>

              {/* Bottom-left Warm Champagne Gold Bento highlight */}
              <StaggerItem className="flex flex-col justify-between rounded-2xl bg-gold-tile p-6 text-ink sm:p-7">
                <div>
                  <p className="font-figure text-xs font-semibold text-accent-ink">
                    {WHY_CHOOSE_POINTS[2]!.number} — {WHY_CHOOSE_POINTS[3]!.number}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-semibold text-ink">
                    {WHY_CHOOSE_POINTS[2]!.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/85">
                    {WHY_CHOOSE_POINTS[2]!.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-ink/15 pt-4">
                  <p className="text-sm font-semibold text-ink">{WHY_CHOOSE_POINTS[3]!.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink/80">
                    {WHY_CHOOSE_POINTS[3]!.description}
                  </p>
                </div>
              </StaggerItem>

              {/* Bottom-right Porcelain Raised Bento tile */}
              <StaggerItem className="card-elevated flex flex-col justify-between rounded-2xl border border-rule bg-ivory-raised p-6 sm:p-7">
                <div>
                  <p className="font-figure text-xs font-medium text-accent">
                    {WHY_CHOOSE_POINTS[4]!.number} — {WHY_CHOOSE_POINTS[5]!.number}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-semibold text-ink">
                    {WHY_CHOOSE_POINTS[4]!.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {WHY_CHOOSE_POINTS[4]!.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-rule pt-4">
                  <p className="text-sm font-semibold text-ink">{WHY_CHOOSE_POINTS[5]!.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                    {WHY_CHOOSE_POINTS[5]!.description}
                  </p>
                </div>
              </StaggerItem>
            </div>
          </StaggerGroup>
        </div>
      </section>

      {/* 3. Numbered Segment Pill Matrix ("Deep expertise in the industries..." pattern from Image 2) */}
      <section
        aria-labelledby="home-serve-heading"
        className="border-y border-rule bg-ivory-raised/70 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-label mb-2 inline-flex items-center gap-2 text-xs text-accent">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
                  <span>Client segments</span>
                </p>
                <h2
                  id="home-serve-heading"
                  className="font-display section-display-scale font-semibold text-ink"
                >
                  <span className="block text-ink">Support across every stage</span>
                  <span className="block text-ink-soft/80">of business growth.</span>
                </h2>
              </div>
              <p className="measure text-base leading-[1.65] text-ink-soft lg:col-span-5">
                {WHO_WE_SERVE_INTRO}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              {CLIENT_SEGMENTS.map((segment) => (
                <Link
                  key={segment.number}
                  href={`/who-we-serve#${segment.slug}`}
                  className="group inline-flex min-h-[48px] items-center gap-3 rounded-full border border-rule bg-ivory-raised py-2 pr-5 pl-2.5 text-sm font-medium text-ink shadow-2xs transition-colors hover:border-brass hover:bg-gold-tile/35"
                >
                  <span className="font-figure inline-flex h-8 w-8 items-center justify-center rounded-full bg-gold-tile text-xs font-semibold text-accent-ink">
                    {segment.number}
                  </span>
                  <span>{segment.title}</span>
                </Link>
              ))}

              <Link
                href="/who-we-serve"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-ink py-2 pr-2.5 pl-5 text-sm font-semibold text-ivory-raised shadow-xs transition-colors hover:bg-ink/90"
              >
                <span>Explore segment guides</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gold-luminous text-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Service Directory (01–08) */}
      <section aria-labelledby="home-services-heading" className="bg-ivory py-16 sm:py-22">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-label mb-2 inline-flex items-center gap-2 text-xs text-accent">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
                  <span>Services 01–08</span>
                </p>
                <h2
                  id="home-services-heading"
                  className="font-display section-display-scale font-semibold text-ink"
                >
                  <span className="block text-ink">Structured accounting,</span>
                  <span className="block text-ink-soft/80">tax and compliance.</span>
                </h2>
              </div>
              <Link
                href="/services"
                className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-border-control bg-ivory-raised py-1.5 pr-1.5 pl-4 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                <span>View complete services directory</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold-tile text-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </div>

            <LedgerIndex services={SERVICES} />
          </Reveal>
        </div>
      </section>

      {/* 5. Deliverable Cycles & Advisory Scope Callout */}
      <section
        aria-labelledby="home-deliverables-heading"
        className="border-t border-rule bg-ivory-deep/45 py-16 sm:py-22"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <Reveal>
            <div className="mb-8 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-label mb-2 inline-flex items-center gap-2 text-xs text-accent">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
                  <span>Working-paper flow</span>
                </p>
                <h2
                  id="home-deliverables-heading"
                  className="font-display section-display-scale font-semibold text-ink"
                >
                  <span className="block text-ink">What each recurring</span>
                  <span className="block text-ink-soft/80">cycle delivers.</span>
                </h2>
              </div>
              <p className="measure text-base leading-[1.65] text-ink-soft lg:col-span-5">
                Inspect client inputs, verification checks, and outputs prepared across monthly
                books, GST returns, and employee payroll cycles.
              </p>
            </div>

            <DeliverablePreview />
          </Reveal>
        </div>
      </section>

      {/* 6. Top Five FAQs + Warm Champagne Advisory Clarification Note */}
      <section aria-labelledby="home-faq-heading" className="bg-ivory py-16 sm:py-22">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-6">
            <Reveal className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
              <p className="font-label mb-2 inline-flex items-center gap-2 text-xs text-accent">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
                <span>Client clarity</span>
              </p>
              <h2
                id="home-faq-heading"
                className="font-display section-display-scale font-semibold text-ink"
              >
                <span className="block text-ink">Frequently asked</span>
                <span className="block text-ink-soft/80">questions.</span>
              </h2>
              <p className="measure mt-4 text-base leading-[1.65] text-ink-soft">
                Clear answers on our consulting scope, Bengaluru location, and onboarding process.
              </p>
            </Reveal>

            <Reveal
              className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1"
              delay={0.06}
            >
              <FaqAccordion items={HOME_FAQS} />
            </Reveal>

            <Reveal className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-end">
              <div className="rounded-2xl bg-gold-tile p-6 text-ink sm:p-7">
                <p className="font-label text-xs font-semibold text-accent-ink">
                  Advisory commitment
                </p>
                <p className="font-display mt-2.5 text-lg leading-[1.45] font-medium text-ink">
                  “{WHO_WE_SERVE_CLOSING}”
                </p>
                <p className="mt-4 border-t border-ink/15 pt-3 text-xs leading-relaxed text-ink/80">
                  {SITE_CONFIG.disclaimer}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Framed Sovereign Navy Contact Band */}
      <ContactBand />
    </>
  );
}
