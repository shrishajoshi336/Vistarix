"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

interface ScopeTrack {
  code: string;
  title: string;
  detail: string;
  cadence: string;
  href: string;
}

interface EntityProfile {
  id: string;
  label: string;
  stageCode: string;
  segmentSlug: string;
  summary: string;
  tracks: readonly ScopeTrack[];
}

const ENTITY_PROFILES: readonly EntityProfile[] = [
  {
    id: "proprietorship",
    label: "Proprietorship",
    stageCode: "STAGE 01",
    segmentSlug: "proprietorship-businesses",
    summary: "Clean separation of personal and business ledgers without heavy overhead.",
    tracks: [
      {
        code: "01",
        title: "Bookkeeping & BRS",
        detail: "Cash, bank book, and party ledger maintenance",
        cadence: "Monthly",
        href: "/services/accounting-bookkeeping",
      },
      {
        code: "02",
        title: "GST Filing & ITC",
        detail: "GSTR-1, GSTR-3B, and purchase credit checks",
        cadence: "Monthly / Qtr",
        href: "/services/gst-services",
      },
      {
        code: "03",
        title: "Proprietorship ITR",
        detail: "AIS, TIS, Form 26AS checks & return prep",
        cadence: "Annual",
        href: "/services/income-tax-itr",
      },
    ],
  },
  {
    id: "msme",
    label: "MSME / Firm",
    stageCode: "STAGE 02",
    segmentSlug: "msmes",
    summary: "Coordinated books, working-capital MIS, and recurring statutory filings.",
    tracks: [
      {
        code: "01",
        title: "Ledgers & MIS Pack",
        detail: "Trial balance, receivables ageing & cash flow",
        cadence: "Monthly",
        href: "/services/mis-services",
      },
      {
        code: "02",
        title: "GST & TDS Compliance",
        detail: "ITC reconciliation, GSTR-9 & quarterly TDS",
        cadence: "Monthly / Qtr",
        href: "/services/tds-services",
      },
      {
        code: "03",
        title: "Payroll, PF & PT",
        detail: "Payslips, PF/ESI ECR & Karnataka PT returns",
        cadence: "Monthly",
        href: "/services/payroll-employee-compliance",
      },
    ],
  },
  {
    id: "company",
    label: "Startup / Pvt Ltd",
    stageCode: "STAGE 03",
    segmentSlug: "private-limited-companies",
    summary: "Audit-handover-ready monthly close, registrations, and board MIS.",
    tracks: [
      {
        code: "01",
        title: "Registrations & Setup",
        detail: "Udyam, Shop & Establishment, GST, PAN/TAN",
        cadence: "Onboarding",
        href: "/services/business-registration",
      },
      {
        code: "02",
        title: "Full-Cycle Accounting",
        detail: "BRS, schedules & year-end finalisation support",
        cadence: "Monthly",
        href: "/services/accounting-bookkeeping",
      },
      {
        code: "03",
        title: "Variance & Tax Prep",
        detail: "Budget vs. actual MIS, TDS & GST returns",
        cadence: "Monthly / Qtr",
        href: "/services/mis-services",
      },
    ],
  },
] as const;

/**
 * Hallmark Practice Scope Preview folio: switches entity stages with a directional
 * GSAP slide animation and smooth brass rail indicator without bloated card chrome.
 */
export function FinancialScopeCard() {
  const [activeIndex, setActiveIndex] = useState(1);
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prevIndexRef = useRef(1);
  const hasInteractedRef = useRef(false);

  const active = ENTITY_PROFILES[activeIndex] ?? ENTITY_PROFILES[1]!;

  const positionIndicator = (index: number, animate: boolean) => {
    const bar = indicatorRef.current;
    const btn = tabRefs.current[index];
    if (!bar || !btn) return;

    const targetX = btn.offsetLeft;
    const targetWidth = btn.offsetWidth;

    if (!animate || prefersReducedMotion()) {
      gsap.set(bar, { x: targetX, width: targetWidth });
      return;
    }

    gsap.to(bar, {
      x: targetX,
      width: targetWidth,
      duration: 0.36,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  useEffect(() => {
    const handleResize = () => positionIndicator(activeIndex, false);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeIndex]);

  useGSAP(
    () => {
      ensureGsapRegistered();
      positionIndicator(activeIndex, hasInteractedRef.current);

      if (!hasInteractedRef.current) {
        return;
      }

      const direction = activeIndex >= prevIndexRef.current ? 1 : -1;
      prevIndexRef.current = activeIndex;

      if (prefersReducedMotion() || !slideRef.current) return;

      const panel = slideRef.current;
      const rows = panel.querySelectorAll("[data-scope-row]");

      gsap.killTweensOf(panel);
      gsap.killTweensOf(rows);

      gsap.fromTo(
        panel,
        { xPercent: direction * 11, opacity: 0 },
        {
          xPercent: 0,
          opacity: 1,
          duration: 0.42,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );

      if (rows.length) {
        gsap.fromTo(
          rows,
          { x: direction * 18, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.36,
            stagger: 0.055,
            delay: 0.04,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      }
    },
    { scope: rootRef, dependencies: [activeIndex] }
  );

  const selectIndex = (nextIndex: number, moveFocus = false) => {
    if (nextIndex === activeIndex) return;
    hasInteractedRef.current = true;
    prevIndexRef.current = activeIndex;
    setActiveIndex(nextIndex);
    if (moveFocus) {
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectIndex((index + 1) % ENTITY_PROFILES.length, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectIndex((index - 1 + ENTITY_PROFILES.length) % ENTITY_PROFILES.length, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectIndex(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectIndex(ENTITY_PROFILES.length - 1, true);
    }
  };

  return (
    <div
      ref={rootRef}
      className="relative z-30 overflow-hidden rounded-t-[18px] rounded-b-[16px] border border-ivory/65 border-t-ivory bg-ivory-raised text-ink shadow-[0_24px_60px_-14px_rgba(6,13,26,0.52),0_4px_16px_-4px_rgba(6,13,26,0.28),inset_0_1px_0_rgba(255,255,255,0.9)]"
    >
      {/* Browser-window chrome strip */}
      <div className="flex items-center justify-between gap-2.5 border-b border-rule/80 bg-gradient-to-b from-ivory-raised to-ivory-deep/65 px-3.5 py-2 sm:px-5">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-brass/45 ring-1 ring-ink/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-gold-luminous/75 ring-1 ring-ink/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/20 ring-1 ring-ink/10" />
        </div>
        <div className="flex min-w-0 items-center gap-1.5 rounded-full border border-rule/80 bg-ivory/80 px-2.5 py-0.5 text-[0.68rem] font-medium text-ink-soft">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span className="font-figure truncate whitespace-nowrap tracking-tight">
            <span className="hidden sm:inline">vistarix / </span>practice-scope
          </span>
        </div>
        <span className="font-figure shrink-0 rounded-full border border-brass/35 bg-gold-tile/65 px-2.5 py-0.5 text-[0.66rem] font-medium whitespace-nowrap text-accent-ink">
          {active.stageCode}
        </span>
      </div>

      {/* Header strip */}
      <div className="flex items-center justify-between gap-3 border-b border-rule bg-ivory-deep/35 px-4 py-2.5 sm:px-5">
        <div className="flex min-w-0 flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 sm:w-full">
          <p className="font-label text-[0.72rem] font-medium text-accent">
            Practice Scope Preview
          </p>
          <p className="font-display text-[0.95rem] font-semibold text-ink">
            Structured Engagement Tracks
          </p>
        </div>
      </div>

      {/* Entity Stage Pill Switcher with Gliding GSAP Indicator */}
      <div className="border-b border-rule px-4 py-2 sm:px-5">
        <div
          role="tablist"
          aria-label="Business stage scope preview"
          className="relative grid grid-cols-3 rounded-full bg-ivory-deep/80 p-1"
        >
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full border border-rule/80 bg-ivory-raised shadow-2xs"
          />
          {ENTITY_PROFILES.map((profile, index) => {
            const selected = index === activeIndex;
            const tabId = `${baseId}-tab-${profile.id}`;
            const panelId = `${baseId}-panel-${profile.id}`;
            return (
              <button
                key={profile.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectIndex(index)}
                onKeyDown={(e) => onTabKeyDown(e, index)}
                className={`relative z-10 min-h-[40px] cursor-pointer rounded-full px-1.5 py-1.5 text-center text-[0.72rem] font-medium transition-colors duration-150 sm:px-2 sm:text-[0.8rem] ${
                  selected ? "text-ink font-semibold" : "text-ink-soft hover:text-ink"
                }`}
              >
                {profile.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Directional GSAP Sliding Tracks */}
      <div
        id={`${baseId}-panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active.id}`}
        className="overflow-hidden p-4 sm:px-5 sm:py-4"
      >
        <div ref={slideRef} key={active.id}>
          <p className="mb-3 text-[0.82rem] leading-relaxed text-ink-soft">{active.summary}</p>

          <ul className="divide-y divide-rule overflow-hidden rounded-xl border border-rule bg-ivory/45">
            {active.tracks.map((track) => (
              <li key={track.title} data-scope-row>
                <Link
                  href={track.href}
                  className="group flex min-h-[48px] items-center justify-between gap-3 px-3.5 py-2 transition-colors hover:bg-ivory-raised sm:px-4"
                >
                  <div className="flex min-w-0 items-start gap-2.5">
                    <span className="font-figure mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-tile text-[0.65rem] font-semibold text-accent-ink">
                      {track.code}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.84rem] font-semibold text-ink transition-colors group-hover:text-accent">
                        {track.title}
                      </p>
                      <p className="mt-0.5 text-[0.74rem] leading-snug text-ink-soft">
                        {track.detail}
                      </p>
                    </div>
                  </div>
                  <span className="font-figure shrink-0 rounded-full border border-rule bg-ivory-raised px-2 py-0.5 text-[0.66rem] font-medium text-ink-soft">
                    {track.cadence}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs">
          <span className="inline-flex items-center gap-1.5 text-ink-soft">
            <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Written scope before start</span>
          </span>
          <Link
            href={`/who-we-serve#${active.segmentSlug}`}
            className="inline-flex min-h-[40px] items-center gap-1 font-medium text-accent transition-colors hover:text-accent-ink"
          >
            <span>View {active.label} guide</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
