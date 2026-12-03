import type { ServiceProcessStep } from "@/content/services";

export function ProcessSteps({ steps }: { steps: readonly ServiceProcessStep[] }) {
  return (
    <ol className="grid grid-cols-1 divide-y divide-rule border-y border-rule md:grid-cols-3 md:divide-x md:divide-y-0">
      {steps.map((item) => (
        <li key={item.step} className="py-6 md:px-6 md:py-8 md:first:pl-0 md:last:pr-0">
          <p className="font-label text-xs uppercase text-ink-soft">{item.step}</p>
          <h3 className="font-display mt-3 text-xl font-medium text-ink">{item.title}</h3>
          <p className="mt-2.5 text-[0.95rem] leading-[1.6] text-ink-soft">{item.description}</p>
        </li>
      ))}
    </ol>
  );
}
