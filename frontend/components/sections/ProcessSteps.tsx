import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import type { ServiceProcessStep } from "@/content/services";

export function ProcessSteps({
  steps,
  tone = "ivory",
}: {
  steps: readonly ServiceProcessStep[];
  tone?: "ivory" | "ink";
}) {
  const isInk = tone === "ink";

  return (
    <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {steps.map((item) => (
        <StaggerItem
          key={item.step}
          className={`rounded-2xl border p-6 transition-colors sm:p-7 ${
            isInk
              ? "border-ivory/15 bg-ivory/[0.06] text-ivory hover:border-gold-luminous/40"
              : "card-elevated border-rule bg-ivory-raised text-ink hover:border-brass"
          }`}
        >
          <span
            className={`font-figure inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-semibold ${
              isInk ? "bg-gold-luminous text-ink" : "bg-gold-tile text-accent-ink"
            }`}
          >
            {item.step}
          </span>
          <h3
            className={`font-display mt-4 text-xl font-semibold ${
              isInk ? "text-ivory" : "text-ink"
            }`}
          >
            {item.title}
          </h3>
          <p
            className={`mt-2.5 text-[0.95rem] leading-[1.65] ${
              isInk ? "text-ivory-deep" : "text-ink-soft"
            }`}
          >
            {item.description}
          </p>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
