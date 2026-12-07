import type { Metadata } from "next";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { DoubleUnderline } from "@/components/ui/DoubleUnderline";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACT_COPY } from "@/content/about";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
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
  eyebrow: "CONTACT VCS",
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
      <section className="mx-auto max-w-[1200px] px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-24">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

        <SectionHeading
          as="h1"
          immediate
          eyebrow="CONTACT VISTARIX CONSULTING SERVICES"
          title={
            <>
              <DoubleUnderline immediate>{CONTACT_COPY.heading}</DoubleUnderline>
            </>
          }
          description={CONTACT_COPY.lead}
          className="mb-12"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left column: Direct Phone & WhatsApp contact */}
          <div className="border border-rule bg-ivory-raised p-7 sm:p-9 lg:col-span-6">
            <p className="font-label text-xs uppercase text-ink-soft">Direct Contact</p>
            <h2 className="font-display mt-2 text-2xl font-medium text-ink">
              {CONTACT_COPY.enquiriesTitle}
            </h2>
            <p className="measure mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
              {CONTACT_COPY.enquiriesBody}
            </p>

            <div className="mt-7 border-t border-rule pt-6">
              <p className="font-label text-[0.7rem] uppercase text-ink-soft">
                Phone &amp; WhatsApp Number
              </p>
              <a
                href={SITE_CONFIG.phone.href}
                data-analytics-event="phone_click"
                data-analytics-location="contact_page"
                className="font-display mt-2 inline-block border-b-2 border-brass text-3xl font-medium text-ink hover:text-ink-soft sm:text-[2.1rem]"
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
                <dt className="font-label flex items-center gap-2 text-[0.7rem] uppercase text-ink-soft">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email</span>
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={SITE_CONFIG.email.href}
                    data-analytics-event="email_click"
                    data-analytics-location="contact_page"
                    className="border-b border-brass font-medium text-ink hover:text-ink-soft"
                  >
                    {SITE_CONFIG.email.address}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: Office Address & Hours ledger */}
          <div className="flex flex-col justify-between border border-rule bg-ivory-raised p-7 sm:p-9 lg:col-span-6">
            <div>
              <p className="font-label text-xs uppercase text-ink-soft">Office Details</p>
              <p className="font-display mt-2 text-2xl font-medium text-ink">{SITE_CONFIG.name}</p>
              <p className="mt-1 text-sm italic text-ink-soft">{SITE_CONFIG.tagline}</p>

              <dl className="mt-6 divide-y divide-rule border-t border-rule text-sm">
                <div className="py-4">
                  <dt className="font-label flex items-center gap-2 text-[0.7rem] uppercase text-ink-soft">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Office Address</span>
                  </dt>
                  <dd className="mt-1.5 leading-relaxed text-ink">{SITE_CONFIG.address.full}</dd>
                  <dd className="mt-3">
                    <a
                      href={getDirectionsHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 border-b border-brass text-sm font-medium text-ink hover:text-ink-soft"
                    >
                      <span>Get directions on Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="font-label text-[0.7rem] uppercase text-ink-soft">Office Hours</dt>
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
          </div>
        </div>
      </section>
    </>
  );
}
