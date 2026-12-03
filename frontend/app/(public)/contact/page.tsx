import type { Metadata } from "next";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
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
import { resolveInitialService } from "@/lib/validation";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us in Hanumanthanagar, Bengaluru",
  description:
    "Contact Vistarix Consulting Services in Banashankari 1st Stage, Hanumanthanagar, Bengaluru. Call +91 81235 12929 or request a consultation.",
  path: "/contact",
  eyebrow: "CONTACT VCS",
});

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolvedSearchParams = await searchParams;
  const initialService = resolveInitialService(resolvedSearchParams.service);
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

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left column: Office details ledger */}
          <div className="space-y-8 lg:col-span-5">
            <div className="border border-rule bg-ivory-raised p-6">
              <p className="font-label text-xs uppercase text-ink-soft">Office Details</p>
              <p className="font-display mt-2 text-xl font-medium text-ink">{SITE_CONFIG.name}</p>
              <p className="mt-1 text-sm italic text-ink-soft">{SITE_CONFIG.tagline}</p>

              <dl className="mt-6 divide-y divide-rule border-t border-rule text-sm">
                <div className="py-4">
                  <dt className="font-label flex items-center gap-2 text-[0.7rem] uppercase text-ink-soft">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Address</span>
                  </dt>
                  <dd className="mt-1.5 leading-relaxed text-ink">{SITE_CONFIG.address.full}</dd>
                  <dd className="mt-3">
                    <a
                      href={getDirectionsHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 border-b border-brass text-sm font-medium text-ink hover:text-ink-soft"
                    >
                      <span>Get directions</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="font-label flex items-center gap-2 text-[0.7rem] uppercase text-ink-soft">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Phone</span>
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={SITE_CONFIG.phone.href}
                      className="border-b border-brass font-medium text-ink hover:text-ink-soft"
                    >
                      {SITE_CONFIG.phone.display}
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="font-label flex items-center gap-2 text-[0.7rem] uppercase text-ink-soft">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email</span>
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={SITE_CONFIG.email.href}
                      className="border-b border-brass font-medium text-ink hover:text-ink-soft"
                    >
                      {SITE_CONFIG.email.address}
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="font-label text-[0.7rem] uppercase text-ink-soft">Office hours</dt>
                  <dd className="mt-1.5 text-ink">{SITE_CONFIG.officeHours.hoursOnly}</dd>
                </div>
              </dl>

              {whatsappEnabled ? (
                <div className="mt-4 border-t border-rule pt-5">
                  <Button
                    href={getWhatsAppHref()}
                    external
                    variant="secondary"
                    className="w-full justify-center"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Message us on WhatsApp</span>
                  </Button>
                </div>
              ) : null}
            </div>

            <div className="border-t border-rule pt-6">
              <h2 className="font-display text-xl font-medium text-ink">
                {CONTACT_COPY.enquiriesTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                {CONTACT_COPY.enquiriesBody}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-ink-soft">
                Situated in Hanumanthanagar, Banashankari 1st Stage, Bengaluru, we welcome scheduled
                office visits as well as remote consultations.
              </p>
            </div>
          </div>

          {/* Right column: Enquiry form */}
          <div className="lg:col-span-7">
            <ContactForm initialService={initialService} />
          </div>
        </div>
      </section>
    </>
  );
}
