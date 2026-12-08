"use client";

import { Plus } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { ServiceFaq } from "@/content/services";
import { ensureGsapRegistered, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

export function FaqAccordion({ items }: { items: readonly ServiceFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const hasToggledRef = useRef(false);

  const toggleItem = (index: number) => {
    hasToggledRef.current = true;
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  useGSAP(
    () => {
      if (
        !hasToggledRef.current ||
        openIndex === null ||
        prefersReducedMotion() ||
        !rootRef.current
      ) {
        return;
      }
      ensureGsapRegistered();
      const panelId = `${baseId}-panel-${openIndex}`;
      const panel = rootRef.current.querySelector(`#${CSS.escape(panelId)}`);
      if (!panel) return;

      gsap.fromTo(
        panel,
        { y: -6, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.3,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    },
    { scope: rootRef, dependencies: [openIndex] }
  );

  return (
    <div
      ref={rootRef}
      className="card-elevated divide-y divide-rule overflow-hidden rounded-2xl border border-rule bg-ivory-raised"
    >
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-btn-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.question} className="px-5 sm:px-6">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
                className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-accent"
              >
                <span className="font-display text-lg font-semibold text-ink sm:text-xl">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? "border-ink bg-ink text-gold-luminous"
                      : "border-border-control bg-ivory text-ink"
                  }`}
                >
                  <Plus
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </span>
              </button>
            </h3>
            {isOpen ? (
              <div id={panelId} role="region" aria-labelledby={buttonId}>
                <p className="measure pb-6 text-[0.98rem] leading-[1.68] text-ink-soft">
                  {item.answer}
                </p>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
