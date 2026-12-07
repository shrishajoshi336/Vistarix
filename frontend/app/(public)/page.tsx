import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { ContactBand } from "@/components/sections/ContactBand";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { LedgerIndex } from "@/components/sections/LedgerIndex";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Button } from "@/components/ui/Button";
import { DoubleUnderline } from "@/components/ui/DoubleUnderline";
import { JsonLd } from "@/components/ui/JsonLd";
import { Logo } from "@/components/ui/Logo";
import { RedPenMark } from "@/components/ui/RedPenMark";
import { HairlineRule, HeadlineReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
  title: "Vistarix Consulting Services | Bengaluru Finance & Tax",
  description:
    "Accounting, bookkeeping, GST registration and return filing, TDS, MIS, payroll, ITR, Professional Tax and business registration support in Bengaluru.",
  path: "/",
  eyebrow: "BENGALURU · ACCOUNTING & COMPLIANCE",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildOrganizationAndServiceJsonLd()} />
      <JsonLd data={buildFaqPageJsonLd(HOME_FAQS)} />
      {/* 1. Hero */}
      <section
        aria-labelledby="home-hero-heading"
        className="relative overflow-hidden border-b border-rule"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-24 hidden w-[560px] opacity-[0.065] lg:block"
        >
          <Logo variant="mark" decorative />
        </div>

        <div className="mx-auto max-w-[1200px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <div className="mb-6 flex items-center gap-3">
                <RedPenMark variant="dash" immediate />
                <p className="font-label text-xs uppercase text-ink-soft">
                  {SITE_CONFIG.heroLabel}
                </p>
              </div>

              <HeadlineReveal
                as="h1"
                immediate
                className="font-display text-[clamp(2.35rem,1.75rem+2.8vw,4rem)] leading-[1.06] font-medium text-ink"
              >
                <span id="home-hero-heading">
                  Simplifying finance.{" "}
                  <DoubleUnderline immediate>Strengthening businesses.</DoubleUnderline>
                </span>
              </HeadlineReveal>

              <div className="mt-8 space-y-4">
                <p className="font-display text-xl font-medium text-ink sm:text-2xl">
                  {HOME_COPY.welcomeHeading}
                </p>
                <p className="measure text-[1.125rem] font-medium leading-[1.6] text-ink">
                  {HOME_COPY.welcomeLead}
                </p>
                <p className="measure text-[1.0625rem] leading-[1.68] text-ink-soft">
                  {HOME_COPY.welcomeBody}
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button href="/services" variant="primary">
                  {HOME_COPY.primaryCta}
                </Button>
                <Button
                  href={SITE_CONFIG.phone.href}
                  variant="secondary"
                  data-analytics-event="phone_click"
                  data-analytics-location="home_hero"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phone.display}</span>
                </Button>
                {isWhatsAppEnabled() ? (
                  <Button
                    href={getWhatsAppHref()}
                    external
                    variant="secondary"
                    data-analytics-event="whatsapp_click"
                    data-analytics-location="home_hero"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </Button>
                ) : null}
              </div>
            </div>

            <aside className="flex flex-col justify-end lg:col-span-3">
              <dl className="divide-y divide-rule border-y border-rule bg-ivory-raised/70 px-5 text-sm">
                <div className="py-3.5">
                  <dt className="font-label text-[0.68rem] uppercase text-ink-soft">
                    Brand Promise
                  </dt>
                  <dd className="mt-1 font-medium text-ink">{SITE_CONFIG.tagline}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-label text-[0.68rem] uppercase text-ink-soft">Location</dt>
                  <dd className="mt-1 text-ink">
                    Banashankari 1st Stage, {SITE_CONFIG.address.city}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-label text-[0.68rem] uppercase text-ink-soft">
                    Office hours
                  </dt>
                  <dd className="mt-1 text-ink">{SITE_CONFIG.officeHours.hoursOnly}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-label text-[0.68rem] uppercase text-ink-soft">
                    Direct telephone
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={SITE_CONFIG.phone.href}
                      data-analytics-event="phone_click"
                      data-analytics-location="home_aside"
                      className="border-b border-brass font-medium text-ink hover:text-ink-soft"
                    >
                      {SITE_CONFIG.phone.display}
                    </a>
                  </dd>
                </div>
                {isWhatsAppEnabled() ? (
                  <div className="py-3.5">
                    <dt className="font-label text-[0.68rem] uppercase text-ink-soft">WhatsApp</dt>
                    <dd className="mt-1">
                      <a
                        href={getWhatsAppHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-analytics-event="whatsapp_click"
                        data-analytics-location="home_aside"
                        className="border-b border-brass font-medium text-ink hover:text-ink-soft"
                      >
                        Message on WhatsApp
                      </a>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Ledger Index of the eight services */}
      <section aria-labelledby="home-services-heading" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="OUR SERVICES · 01–08"
              title={
                <span id="home-services-heading">Structured accounting, tax and compliance</span>
              }
              description="Eight focused consulting services for individuals, startups, MSMEs, and companies in Bengaluru. Expand any ledger row to review inclusions, or open its full guide."
            />
            <Button href="/services" variant="link" className="shrink-0">
              View complete services directory
            </Button>
          </div>

          <LedgerIndex services={SERVICES} />
        </div>
      </section>

      {/* 3. Why Choose VCS — six numbered rows */}
      <section
        aria-labelledby="home-why-heading"
        className="border-y border-rule bg-ivory-deep py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="WHY CHOOSE VCS"
                title={
                  <span id="home-why-heading">
                    Steady numbers, <DoubleUnderline>clear accountability</DoubleUnderline>
                  </span>
                }
                description="Built around accuracy, written scope, and consistent communication rather than guesswork."
              />
              <div className="mt-6 flex items-center gap-2.5 text-sm text-ink-soft">
                <RedPenMark variant="tick" />
                <span>Business &amp; financial consulting service</span>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ol className="divide-y divide-rule border-y border-rule">
                {WHY_CHOOSE_POINTS.map((point) => (
                  <li
                    key={point.number}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                  >
                    <span className="font-label text-xs uppercase text-ink-soft sm:col-span-2">
                      {point.number}
                    </span>
                    <h3 className="font-display text-xl font-medium text-ink sm:col-span-4">
                      {point.title}
                    </h3>
                    <p className="text-[0.96rem] leading-[1.6] text-ink-soft sm:col-span-6">
                      {point.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How we work — three steps */}
      <section aria-labelledby="home-process-heading" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="HOW WE WORK"
              title={
                <span id="home-process-heading">Three clear steps from first call to delivery</span>
              }
              className="mb-12"
            />
            <ProcessSteps steps={HOW_WE_WORK_STEPS} />
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <HairlineRule />
      </div>

      {/* 5. Who we serve */}
      <section aria-labelledby="home-serve-heading" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="WHO WE SERVE"
                title={
                  <span id="home-serve-heading">Support across every stage of business growth</span>
                }
                description={WHO_WE_SERVE_INTRO}
              />
              <p className="measure mt-5 text-[1rem] leading-[1.65] text-ink-soft">
                {WHO_WE_SERVE_CLOSING}
              </p>
              <div className="mt-7">
                <Button href="/who-we-serve" variant="link">
                  Explore segment guides
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-rule border-y border-rule bg-ivory-raised">
                {CLIENT_SEGMENTS.map((segment) => (
                  <li key={segment.number} className="px-5 py-5 sm:px-6">
                    <Link
                      href="/who-we-serve"
                      className="group flex items-baseline justify-between gap-4"
                    >
                      <div>
                        <span className="font-label text-xs uppercase text-ink-soft">
                          Segment {segment.number}
                        </span>
                        <h3 className="font-display mt-1 text-xl font-medium text-ink group-hover:text-ink-soft">
                          {segment.title}
                        </h3>
                      </div>
                      <span className="font-label text-xs uppercase text-ink-soft group-hover:text-ink">
                        View needs
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Top five FAQs */}
      <section
        aria-labelledby="home-faq-heading"
        className="border-t border-rule bg-ivory-deep/55 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="COMMON QUESTIONS"
                title={<span id="home-faq-heading">Frequently asked questions</span>}
                description="Clear answers on our consulting scope, Bengaluru location, and onboarding process."
              />
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={HOME_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Dark Contact Band */}
      <ContactBand />
    </>
  );
}
