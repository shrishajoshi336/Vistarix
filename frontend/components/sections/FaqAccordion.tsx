"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { ServiceFaq } from "@/content/services";

export function FaqAccordion({ items }: { items: readonly ServiceFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-rule border-y border-rule">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-btn-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-ink-soft cursor-pointer"
              >
                <span className="font-display text-lg font-medium text-ink sm:text-xl">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-rule bg-ivory-raised text-ink"
                >
                  <Plus
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6"
            >
              <p className="measure text-[0.98rem] leading-[1.65] text-ink-soft">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
