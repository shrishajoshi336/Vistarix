"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

interface DeliverableRow {
  workstream: string;
  input: string;
  check: string;
  output: string;
}

interface EngagementCycle {
  id: string;
  label: string;
  summary: string;
  rows: readonly DeliverableRow[];
}

const ENGAGEMENT_CYCLES: readonly EngagementCycle[] = [
  {
    id: "books-mis",
    label: "Monthly Books & MIS",
    summary:
      "Structured ledger entries, bank and party reconciliations, and management reports prepared on an agreed monthly rhythm.",
    rows: [
      {
        workstream: "Cash & Bank Book",
        input: "Bank & card statements",
        check: "Bank Reconciliation Statement (BRS)",
        output: "Reconciled cash & bank ledger",
      },
      {
        workstream: "Sales & Purchase",
        input: "Invoices, bills & vouchers",
        check: "Debtors & creditors party match",
        output: "Receivables & payables ageing list",
      },
      {
        workstream: "Management Pack",
        input: "Updated trial balance",
        check: "Budget vs. actual variance review",
        output: "Monthly MIS, cash flow & stock report",
      },
      {
        workstream: "Year-End Readiness",
        input: "Full-year trial balance",
        check: "Closing schedules & confirmations",
        output: "Accounts finalisation pack for review",
      },
    ],
  },
  {
    id: "gst-itc",
    label: "GST & ITC Cycle",
    summary:
      "Outward supply checks and supplier Input Tax Credit matching completed before summary returns are approved for filing.",
    rows: [
      {
        workstream: "Outward Supplies",
        input: "Sales register & credit notes",
        check: "Invoice & HSN/SAC consistency",
        output: "GSTR-1 draft & summary",
      },
      {
        workstream: "Input Tax Credit",
        input: "Purchase register & vendor bills",
        check: "ITC match against portal statements",
        output: "Mismatch flag list before filing",
      },
      {
        workstream: "Return Settlement",
        input: "Confirmed liability & credit",
        check: "Pre-filing liability verification",
        output: "GSTR-3B filing & challan record",
      },
      {
        workstream: "Annual Wrap-Up",
        input: "Full-year GST & book totals",
        check: "Annual GST reconciliation",
        output: "GSTR-9 preparation summary",
      },
    ],
  },
  {
    id: "payroll-tds",
    label: "Payroll, TDS & PT",
    summary:
      "Coordinated employee payroll registers, PF/ESI schedules, quarterly TDS statements, and Karnataka Professional Tax tracking.",
    rows: [
      {
        workstream: "Salary & Payslips",
        input: "Attendance & salary structure",
        check: "Deduction & allowance verification",
        output: "Payroll register & employee payslips",
      },
      {
        workstream: "PF & ESI",
        input: "Approved monthly payroll",
        check: "Employee eligibility & wage check",
        output: "Monthly ECR & contribution challans",
      },
      {
        workstream: "TDS Compliance",
        input: "Vendor & salary deduction log",
        check: "Challan & PAN verification",
        output: "Quarterly TDS returns & Form 16/16A",
      },
      {
        workstream: "Professional Tax",
        input: "Karnataka employee roll",
        check: "Enrolment & deduction alignment",
        output: "Periodic PT return & payment log",
      },
    ],
  },
] as const;

export function DeliverablePreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prevIndexRef = useRef(0);
  const hasInteractedRef = useRef(false);

  const activeCycle = ENGAGEMENT_CYCLES[activeIndex] ?? ENGAGEMENT_CYCLES[0]!;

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

      if (!hasInteractedRef.current) return;

      const direction = activeIndex >= prevIndexRef.current ? 1 : -1;
      prevIndexRef.current = activeIndex;

      if (prefersReducedMotion() || !slideRef.current) return;

      const panel = slideRef.current;
      const rows = panel.querySelectorAll("[data-cycle-row]");

      gsap.killTweensOf(panel);
      gsap.killTweensOf(rows);

      gsap.fromTo(
        panel,
        { xPercent: direction * 9, opacity: 0 },
        {
          xPercent: 0,
          opacity: 1,
          duration: 0.4,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );

      if (rows.length) {
        gsap.fromTo(
          rows,
          { x: direction * 14, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.34,
            stagger: 0.045,
            delay: 0.04,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      }
    },
    { scope: rootRef, dependencies: [activeIndex] }
  );

  const selectTab = (nextIndex: number, moveFocus = false) => {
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
      selectTab((index + 1) % ENGAGEMENT_CYCLES.length, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectTab((index - 1 + ENGAGEMENT_CYCLES.length) % ENGAGEMENT_CYCLES.length, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTab(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectTab(ENGAGEMENT_CYCLES.length - 1, true);
    }
  };

  return (
    <div
      ref={rootRef}
      className="card-elevated overflow-hidden rounded-2xl border border-rule bg-ivory-raised text-ink"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-rule bg-ivory-deep/45 px-4 py-3.5 sm:flex-row sm:items-center sm:px-6">
        <div
          role="tablist"
          aria-label="Deliverable cycle preview"
          className="relative grid grid-cols-1 rounded-full bg-ivory-deep/85 p-1 sm:inline-flex"
        >
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="pointer-events-none hidden rounded-full border border-rule/80 bg-ivory-raised shadow-2xs sm:absolute sm:top-1 sm:bottom-1 sm:left-0 sm:block"
          />
          {ENGAGEMENT_CYCLES.map((cycle, index) => {
            const selected = index === activeIndex;
            const tabId = `${baseId}-tab-${cycle.id}`;
            const panelId = `${baseId}-panel-${cycle.id}`;
            return (
              <button
                key={cycle.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(index)}
                onKeyDown={(e) => onTabKeyDown(e, index)}
                className={`relative z-10 min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-left text-sm font-medium transition-colors sm:text-center ${
                  selected
                    ? "bg-ivory-raised text-ink shadow-2xs sm:bg-transparent sm:shadow-none"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                {cycle.label}
              </button>
            );
          })}
        </div>

        <p className="font-label text-xs text-ink-soft">Sample working-paper flow</p>
      </div>

      <div
        id={`${baseId}-panel-${activeCycle.id}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeCycle.id}`}
        className="overflow-hidden p-4 sm:p-6"
      >
        <div ref={slideRef} key={activeCycle.id}>
          <p className="measure mb-5 text-[0.98rem] leading-[1.6] text-ink-soft">
            {activeCycle.summary}
          </p>

          {/* Mobile stacked rounded strips */}
          <ul className="divide-y divide-rule overflow-hidden rounded-xl border border-rule bg-ivory/60 md:hidden">
            {activeCycle.rows.map((row) => (
              <li key={row.workstream} data-cycle-row className="space-y-2 px-4 py-4 text-sm">
                <p className="font-display text-base font-semibold text-ink">{row.workstream}</p>
                <dl className="grid grid-cols-1 gap-1.5 text-xs">
                  <div>
                    <dt className="font-label inline text-ink-soft">Records: </dt>
                    <dd className="inline text-ink-soft">{row.input}</dd>
                  </div>
                  <div>
                    <dt className="font-label inline text-ink-soft">Check: </dt>
                    <dd className="inline text-ink-soft">{row.check}</dd>
                  </div>
                  <div>
                    <dt className="font-label inline text-accent-ink">Output: </dt>
                    <dd className="inline font-medium text-ink">{row.output}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>

          {/* Tablet/Desktop table */}
          <div className="hidden overflow-hidden rounded-xl border border-rule md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-rule bg-ivory-deep/65">
                  <th scope="col" className="font-label px-4 py-3 text-xs text-ink-soft">
                    Workstream
                  </th>
                  <th scope="col" className="font-label px-4 py-3 text-xs text-ink-soft">
                    Client records
                  </th>
                  <th scope="col" className="font-label px-4 py-3 text-xs text-ink-soft">
                    Verification step
                  </th>
                  <th scope="col" className="font-label px-4 py-3 text-xs text-ink-soft">
                    Deliverable shared
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule bg-ivory/50">
                {activeCycle.rows.map((row) => (
                  <tr
                    key={row.workstream}
                    data-cycle-row
                    className="transition-colors hover:bg-ivory-raised"
                  >
                    <th scope="row" className="px-4 py-3.5 font-semibold text-ink">
                      {row.workstream}
                    </th>
                    <td className="px-4 py-3.5 text-ink-soft">{row.input}</td>
                    <td className="px-4 py-3.5 text-ink-soft">{row.check}</td>
                    <td className="px-4 py-3.5 font-medium text-accent-ink">{row.output}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
