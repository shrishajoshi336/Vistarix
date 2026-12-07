import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/sections/ContactBand";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { DoubleUnderline } from "@/components/ui/DoubleUnderline";
import { JsonLd } from "@/components/ui/JsonLd";
import { RedPenMark } from "@/components/ui/RedPenMark";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getServiceBySlug, SERVICES } from "@/content/services";
import {
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";
import { getServiceWhatsAppHref, isWhatsAppEnabled, SITE_CONFIG } from "@/lib/site-config";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return buildPageMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}`,
    eyebrow: service.shortCode,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = service.relatedSlugs
    .map((relSlug) => getServiceBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd data={buildServiceJsonLd(service)} />
      <JsonLd data={buildFaqPageJsonLd(service.faqs)} />
      <article>
        <section className="mx-auto max-w-[1200px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-18">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionHeading
                as="h1"
                immediate
                eyebrow={service.shortCode}
                title={
                  <>
                    <DoubleUnderline immediate>{service.title}</DoubleUnderline>
                  </>
                }
              />

              <div className="mt-7 space-y-4 text-[1.0625rem] leading-[1.7] text-ink">
                {service.introduction.map((para) => (
                  <p key={para} className="measure">
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  href={SITE_CONFIG.phone.href}
                  variant="primary"
                  data-analytics-event="phone_click"
                  data-analytics-location={`service_${service.slug}`}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phone.display}</span>
                </Button>
                {isWhatsAppEnabled() ? (
                  <Button
                    href={getServiceWhatsAppHref(service.title)}
                    external
                    variant="secondary"
                    data-analytics-event="whatsapp_click"
                    data-analytics-location={`service_${service.slug}`}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp about this service</span>
                  </Button>
                ) : null}
                <Button href="/services" variant="link">
                  All eight services
                </Button>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-rule bg-ivory-raised p-6">
                <p className="font-label text-xs uppercase text-ink-soft">Service Reference</p>
                <dl className="mt-3 divide-y divide-rule border-t border-rule text-sm">
                  <div className="flex justify-between py-2.5">
                    <dt className="text-ink-soft">Ledger Code</dt>
                    <dd className="font-label text-ink">{service.shortCode}</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-ink-soft">Service Area</dt>
                    <dd className="text-ink">{SITE_CONFIG.address.city}</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-ink-soft">Engagement Terms</dt>
                    <dd className="text-ink">Confirmed in writing</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </section>

        {/* What's included & Who this is for */}
        <section className="border-y border-rule bg-ivory-deep py-16">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-3 flex items-center gap-2.5">
                  <RedPenMark variant="tick" />
                  <p className="font-label text-xs uppercase text-ink-soft">Scope Summary</p>
                </div>
                <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
                  What’s included
                </h2>
                <ul className="mt-6 divide-y divide-rule border-y border-rule bg-ivory-raised">
                  {service.inclusions.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-baseline justify-between gap-4 px-5 py-3.5 text-[0.98rem] text-ink"
                    >
                      <span>{item}</span>
                      <span className="font-label text-xs text-ink-soft">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5">
                <p className="font-label mb-3 text-xs uppercase text-ink-soft">Audience</p>
                <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
                  Who this is for
                </h2>
                <ul className="mt-6 space-y-3 border-t border-rule pt-5">
                  {service.audience.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.98rem] leading-relaxed text-ink-soft"
                    >
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-brass" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Typical documents */}
        <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-label mb-2 text-xs uppercase text-ink-soft">Preparation</p>
              <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
                Documents we usually ask for
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                These items are typical, confirmed during consultation based on your entity type and
                filing history.
              </p>
            </div>
            <div className="lg:col-span-8">
              <ul className="divide-y divide-rule border-y border-rule bg-ivory-raised">
                {service.documents.map((doc) => (
                  <li key={doc} className="px-5 py-4 text-[0.98rem] leading-relaxed text-ink">
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-t border-rule bg-ivory-deep/50 py-16">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <SectionHeading eyebrow="WORKFLOW" title="How it works" className="mb-10" />
            <ProcessSteps steps={service.process} />
          </div>
        </section>

        {/* FAQs */}
        <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="SERVICE FAQS"
                title="Common questions"
                description="Conservative, general answers. Specific obligations depend on your records."
              />
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={service.faqs} />
            </div>
          </div>
        </section>

        {/* Related services */}
        {relatedServices.length > 0 ? (
          <section className="border-t border-rule py-14">
            <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
              <p className="font-label mb-6 text-xs uppercase text-ink-soft">Related Services</p>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {relatedServices.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/services/${related.slug}`}
                    className="group block border border-rule bg-ivory-raised p-6 transition-colors hover:border-ink"
                  >
                    <p className="font-label text-xs uppercase text-ink-soft">
                      {related.shortCode}
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-medium text-ink group-hover:text-ink-soft">
                      {related.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {related.shortDescription}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </article>

      <ContactBand
        serviceTitle={service.title}
        heading={`Need assistance with ${service.title}?`}
        subcopy={`Call ${SITE_CONFIG.phone.display} or message us on WhatsApp to confirm typical documents and written scope.`}
      />
    </>
  );
}
