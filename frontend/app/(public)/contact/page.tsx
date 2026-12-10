import type { Metadata } from "next";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { HeroChoreography, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACT_COPY } from "@/content/about";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationAndServiceJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import {
  getDirectionsHref,
  getWhatsAppHref,
  isWhatsAppEnabled,
  SITE_CONFIG,
} from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us in Hanumanthanagar, Bengaluru",
  description:
    "Contact Vistarix Consulting Services in Banashankari 1st Stage, Hanumanthanagar, Bengaluru. Call +91 81235 12929 or message us on WhatsApp.",
  path: "/contact",
  eyebrow: "Contact VCS",
});

export default function ContactPage() {
  const whatsappEnabled = isWhatsAppEnabled();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <JsonLd data={buildOrganizationAndServiceJsonLd()} />
      <section className="bg-ivory pt-4 pb-8 sm:pt-6">
        <HeroChoreography className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <div className="mb-4">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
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
                eyebrow="Contact VCS"
                title={CONTACT_COPY.heading}
                description={CONTACT_COPY.lead}
              />
            </div>
          </div>
        </HeroChoreography>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-10 pb-20 sm:px-8 sm:py-14 sm:pb-24">
        <StaggerGroup className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left column: Direct Phone & WhatsApp contact */}
          <StaggerItem className="card-elevated rounded-2xl border border-rule bg-ivory-raised p-7 sm:p-9 lg:col-span-6">
            <p className="font-label text-xs text-accent">Direct contact</p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-ink">
              {CONTACT_COPY.enquiriesTitle}
            </h2>
            <p className="measure mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
              {CONTACT_COPY.enquiriesBody}
            </p>

            <div className="mt-7 border-t border-rule pt-6">
              <p className="font-label text-xs text-ink-soft">Phone and WhatsApp number</p>
              <a
                href={SITE_CONFIG.phone.href}
                data-analytics-event="phone_click"
                data-analytics-location="contact_page"
                className="font-display mt-2 inline-block border-b-2 border-accent text-3xl font-bold text-ink hover:text-accent sm:text-[2.1rem]"
              >
                {SITE_CONFIG.phone.display}
              </a>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href={SITE_CONFIG.phone.href}
                  variant="primary"
                  data-analytics-event="phone_click"
                  data-analytics-location="contact_page_button"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phone.display}</span>
                </Button>

                {whatsappEnabled ? (
                  <Button
                    href={getWhatsAppHref()}
                    external
                    variant="secondary"
                    data-analytics-event="whatsapp_click"
                    data-analytics-location="contact_page_button"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </Button>
                ) : null}
              </div>
            </div>

            <dl className="mt-8 divide-y divide-rule border-t border-rule text-sm">
              <div className="py-4">
                <dt className="font-label flex items-center gap-2 text-xs text-ink-soft">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email</span>
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={SITE_CONFIG.email.href}
                    data-analytics-event="email_click"
                    data-analytics-location="contact_page"
                    className="inline-flex min-h-[44px] items-center border-b border-accent/60 font-medium text-accent hover:text-accent-ink"
                  >
                    {SITE_CONFIG.email.address}
                  </a>
                </dd>
              </div>
            </dl>
          </StaggerItem>

          {/* Right column: Office Address & Hours ledger */}
          <StaggerItem className="card-elevated flex flex-col justify-between rounded-2xl border border-rule bg-ivory-raised p-7 sm:p-9 lg:col-span-6">
            <div>
              <p className="font-label text-xs text-accent">Office details</p>
              <p className="font-display mt-2 text-2xl font-semibold text-ink">
                {SITE_CONFIG.name}
              </p>
              <p className="mt-1 text-sm text-ink-soft">{SITE_CONFIG.tagline}</p>

              <dl className="mt-6 divide-y divide-rule border-t border-rule text-sm">
                <div className="py-4">
                  <dt className="font-label flex items-center gap-2 text-xs text-ink-soft">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Office address</span>
                  </dt>
                  <dd className="mt-1.5 leading-relaxed text-ink">{SITE_CONFIG.address.full}</dd>
                  <dd className="mt-3">
                    <a
                      href={getDirectionsHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-accent/60 text-sm font-medium text-accent hover:text-accent-ink"
                    >
                      <span>Get directions on Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="font-label text-xs text-ink-soft">Office hours</dt>
                  <dd className="mt-1.5 text-ink">{SITE_CONFIG.officeHours.hoursOnly}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 border-t border-rule pt-5">
              <p className="text-xs leading-relaxed text-ink-soft">
                Situated in Hanumanthanagar, Banashankari 1st Stage, Bengaluru, we welcome scheduled
                office visits as well as remote discussions by phone or WhatsApp.
              </p>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </section>
    </>
  );
}
