import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/sections/ContactBand";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { HeroChoreography, Reveal } from "@/components/ui/Reveal";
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
        <section className="bg-ivory pt-4 pb-8 sm:pt-6">
          <HeroChoreography className="mx-auto max-w-[1240px] px-4 sm:px-8">
            <div className="mb-4">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Services", href: "/services" },
                  { label: service.title },
                ]}
              />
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
                      eyebrow={`Service ${service.number} of 08`}
                      title={service.title}
                    />
                  </div>

                  <div
                    data-gsap="hero-copy"
                    className="mt-6 space-y-4 text-[1.03rem] leading-[1.7] text-ivory-deep"
                  >
                    {service.introduction.map((para) => (
                      <p key={para} className="measure">
                        {para}
                      </p>
                    ))}
                  </div>

                  <div data-gsap="hero-actions" className="mt-8 flex flex-wrap items-center gap-3">
                    <Button
                      href={SITE_CONFIG.phone.href}
                      variant="primary"
                      surface="ink"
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
                        surface="ink"
                        data-analytics-event="whatsapp_click"
                        data-analytics-location={`service_${service.slug}`}
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>WhatsApp about this service</span>
                      </Button>
                    ) : null}
                    <Button href="/services" variant="link" surface="ink">
                      All eight services
                    </Button>
                  </div>
                </div>

                <aside data-gsap="hero-stage" className="lg:col-span-4">
                  <div className="rounded-2xl bg-ivory-raised p-6 text-ink shadow-md">
                    <p className="font-label text-xs text-accent">Service reference</p>
                    <dl className="mt-3 divide-y divide-rule border-t border-rule text-sm">
                      <div className="flex justify-between py-2.5">
                        <dt className="text-ink-soft">Ledger number</dt>
                        <dd className="font-figure text-ink">{service.number} / 08</dd>
                      </div>
                      <div className="flex justify-between py-2.5">
                        <dt className="text-ink-soft">Service area</dt>
                        <dd className="text-ink">{SITE_CONFIG.address.city}</dd>
                      </div>
                      <div className="flex justify-between py-2.5">
                        <dt className="text-ink-soft">Engagement terms</dt>
                        <dd className="font-medium text-accent-ink">Confirmed in writing</dd>
                      </div>
                    </dl>
                  </div>
                </aside>
              </div>
            </div>
          </HeroChoreography>
        </section>

        {/* What's included & Who this is for */}
        <section className="border-y border-rule bg-ivory-deep/45 py-14 sm:py-16">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <p className="font-label mb-2 text-xs text-accent">Scope summary</p>
                <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                  What’s included
                </h2>
                <ul className="card-elevated mt-6 divide-y divide-rule overflow-hidden rounded-2xl border border-rule bg-ivory-raised">
                  {service.inclusions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 px-5 py-3.5 text-[0.98rem] text-ink"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="lg:col-span-5" delay={0.08}>
                <p className="font-label mb-2 text-xs text-accent">Audience</p>
                <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                  Who this is for
                </h2>
                <ul className="mt-6 space-y-3 rounded-2xl bg-gold-tile p-6 text-ink">
                  {service.audience.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.98rem] leading-relaxed text-ink/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Typical documents */}
        <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-8 sm:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="font-label mb-2 text-xs text-accent">Preparation</p>
              <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                Documents we usually ask for
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                These items are typical, confirmed during consultation based on your entity type and
                filing history.
              </p>
            </Reveal>
            <Reveal className="lg:col-span-8" delay={0.08}>
              <ul className="card-elevated divide-y divide-rule overflow-hidden rounded-2xl border border-rule bg-ivory-raised">
                {service.documents.map((doc) => (
                  <li key={doc} className="px-5 py-4 text-[0.98rem] leading-relaxed text-ink">
                    {doc}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* How it works */}
        <section className="border-y border-rule bg-ivory-deep/45 py-14 sm:py-16">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
            <SectionHeading title="How it works" className="mb-10" />
            <ProcessSteps steps={service.process} />
          </div>
        </section>

        {/* FAQs */}
        <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-8 sm:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <SectionHeading
                title="Common questions"
                description="Conservative, general answers. Specific obligations depend on your records."
              />
            </Reveal>
            <Reveal className="lg:col-span-8" delay={0.08}>
              <FaqAccordion items={service.faqs} />
            </Reveal>
          </div>
        </section>

        {/* Related services */}
        {relatedServices.length > 0 ? (
          <section className="border-t border-rule bg-ivory-deep/35 py-14">
            <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
              <p className="font-label mb-6 text-xs text-ink-soft">Related services</p>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {relatedServices.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/services/${related.slug}`}
                    className="card-elevated group block rounded-2xl border border-rule bg-ivory-raised p-6 transition-colors hover:border-brass"
                  >
                    <p className="font-figure text-xs text-accent">Service {related.number}</p>
                    <h3 className="font-display mt-2 text-2xl font-semibold text-ink group-hover:text-accent">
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
