"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useState } from "react";
import type { ServiceItem } from "@/content/services";
import { getServiceWhatsAppHref, isWhatsAppEnabled, SITE_CONFIG } from "@/lib/site-config";

interface LedgerIndexProps {
  services: readonly ServiceItem[];
  defaultExpandedSlug?: string;
}

/**
 * Signature Ledger Index: numbered service rows (01–08) with Fraunces serif numerals,
 * hairline rules, direct page links, and in-place inclusion expansion on tap/click.
 */
export function LedgerIndex({ services, defaultExpandedSlug }: LedgerIndexProps) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(defaultExpandedSlug ?? null);

  const toggleRow = (slug: string) => {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <div className="border-y border-rule divide-y divide-rule">
      {services.map((service) => {
        const isOpen = expandedSlug === service.slug;
        const panelId = `service-inclusions-${service.slug}`;

        return (
          <article key={service.slug} className="group py-6 sm:py-7">
            <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-6">
              <div className="flex items-baseline justify-between lg:col-span-2">
                <span className="font-display text-3xl font-medium text-ink sm:text-[2.25rem]">
                  {service.number}
                </span>
                <span className="font-label text-[0.7rem] uppercase text-ink-soft lg:hidden">
                  {service.shortCode}
                </span>
              </div>

              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-baseline gap-3">
                  <Link
                    href={`/services/${service.slug}`}
                    className="font-display inline-flex items-center gap-2 text-2xl font-medium text-ink transition-colors duration-150 hover:text-ink-soft sm:text-[1.65rem]"
                  >
                    <span className="border-b border-transparent transition-colors group-hover:border-brass">
                      {service.title}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ink-soft" aria-hidden="true" />
                  </Link>
                  <span className="font-label hidden text-[0.7rem] uppercase text-ink-soft lg:inline">
                    {service.shortCode}
                  </span>
                </div>
                <p className="measure mt-2 text-[0.98rem] leading-[1.6] text-ink-soft">
                  {service.shortDescription}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleRow(service.slug)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-rule bg-ivory-raised px-3.5 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink hover:bg-ivory-deep cursor-pointer"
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

            <AnimatePresence initial={false}>
              {isOpen ? (
                <m.div
                  id={panelId}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 grid grid-cols-1 gap-6 border-t border-rule pt-5 lg:grid-cols-12">
                    <div className="lg:col-start-3 lg:col-span-7">
                      <p className="font-label mb-3 text-xs uppercase text-ink-soft">
                        Included under {service.number} · {service.title}
                      </p>
                      <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                        {service.inclusions.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-ink"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-brass"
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
                          className="inline-flex min-h-[44px] items-center border-b-[1.5px] border-brass text-sm font-medium text-ink hover:text-ink-soft"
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
                </m.div>
              ) : null}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}
