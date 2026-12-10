"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import type { ServiceItem } from "@/content/services";
import { ensureGsapRegistered, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { getServiceWhatsAppHref, isWhatsAppEnabled, SITE_CONFIG } from "@/lib/site-config";

interface LedgerIndexProps {
  services: readonly ServiceItem[];
  defaultExpandedSlug?: string;
}

/**
 * Hallmark Architectural Ledger Index: full-width numbered rows (01–08) with
 * crisp hairline dividers, Newsreader display titles, and GSAP panel glides.
 */
export function LedgerIndex({ services, defaultExpandedSlug }: LedgerIndexProps) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(defaultExpandedSlug ?? null);
  const rootRef = useRef<HTMLDivElement>(null);
  const hasToggledRef = useRef(false);

  const toggleRow = (slug: string) => {
    hasToggledRef.current = true;
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  useGSAP(
    () => {
      if (!hasToggledRef.current || !expandedSlug || prefersReducedMotion() || !rootRef.current) {
        return;
      }
      ensureGsapRegistered();
      const panel = rootRef.current.querySelector(
        `#service-inclusions-${CSS.escape(expandedSlug)}`
      );
      if (!panel) return;

      gsap.fromTo(
        panel,
        { y: -8, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.34,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    },
    { scope: rootRef, dependencies: [expandedSlug] }
  );

  return (
    <div
      ref={rootRef}
      className="card-elevated divide-y divide-rule overflow-hidden rounded-2xl border border-rule bg-ivory-raised"
    >
      {services.map((service) => {
        const isOpen = expandedSlug === service.slug;
        const panelId = `service-inclusions-${service.slug}`;

        return (
          <article
            key={service.slug}
            className={`group border-l-[3px] px-4 py-5 transition-colors sm:px-6 sm:py-6 ${
              isOpen
                ? "border-l-accent bg-gold-tile/35"
                : "border-l-transparent hover:bg-ivory-deep/35"
            }`}
          >
            <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-6">
              <div className="flex items-center justify-between lg:col-span-2">
                <span className="font-figure inline-flex h-8 min-w-[2.4rem] items-center justify-center rounded-full bg-gold-tile px-3 text-xs font-semibold text-accent-ink">
                  {service.number}
                </span>
              </div>

              <div className="lg:col-span-7">
                <h3 className="m-0 flex flex-wrap items-baseline gap-3">
                  <Link
                    href={`/services/${service.slug}`}
                    className="font-display inline-flex items-center gap-2 text-xl font-semibold text-ink transition-colors duration-150 hover:text-accent sm:text-2xl"
                  >
                    <span>{service.title}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-soft transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </Link>
                </h3>
                <p className="measure mt-1.5 text-[0.96rem] leading-[1.6] text-ink-soft">
                  {service.shortDescription}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleRow(service.slug)}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                    isOpen
                      ? "border-ink bg-ink text-ivory-raised"
                      : "border-border-control bg-ivory text-ink hover:border-ink hover:bg-ivory-deep"
                  }`}
                >
                  <span>{isOpen ? "Hide inclusions" : "View inclusions"}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {isOpen ? (
              <div
                id={panelId}
                className="mt-5 grid grid-cols-1 gap-6 border-t border-rule pt-5 lg:grid-cols-12"
              >
                <div className="lg:col-start-3 lg:col-span-7">
                  <p className="font-label mb-3 text-xs text-ink-soft">
                    Included under {service.number} {service.title}
                  </p>
                  <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                    {service.inclusions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-ink"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-red-pen"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between gap-3 border-t border-rule pt-4 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                  <p className="text-xs leading-relaxed text-ink-soft">
                    Scope and typical documentation are confirmed clearly in writing before work
                    begins.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex min-h-[44px] items-center border-b-[1.5px] border-accent text-sm font-medium text-accent hover:text-accent-ink"
                    >
                      Full service details
                    </Link>
                    <a
                      href={SITE_CONFIG.phone.href}
                      data-analytics-event="phone_click"
                      data-analytics-location="ledger_index"
                      className="inline-flex min-h-[44px] items-center border-b border-rule text-sm font-medium text-ink-soft hover:border-ink hover:text-ink"
                    >
                      Call {SITE_CONFIG.phone.display}
                    </a>
                    {isWhatsAppEnabled() ? (
                      <a
                        href={getServiceWhatsAppHref(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-analytics-event="whatsapp_click"
                        data-analytics-location="ledger_index"
                        className="inline-flex min-h-[44px] items-center border-b border-rule text-sm font-medium text-ink-soft hover:border-ink hover:text-ink"
                      >
                        WhatsApp
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
