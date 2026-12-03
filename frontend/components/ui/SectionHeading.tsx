import type { ReactNode } from "react";
import { HeadlineReveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  as?: "h1" | "h2" | "h3";
  tone?: "ivory" | "ink";
  immediate?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as = "h2",
  tone = "ivory",
  immediate = false,
  className = "",
}: SectionHeadingProps) {
  const eyebrowClass = tone === "ink" ? "text-ivory-deep" : "text-ink-soft";
  const headingClass = tone === "ink" ? "text-ivory" : "text-ink";
  const descClass = tone === "ink" ? "text-ivory-deep" : "text-ink-soft";

  return (
    <div className={`max-w-[68ch] ${className}`}>
      <div className="mb-3 flex items-center gap-3">
        <span className="inline-block h-px w-6 bg-brass" aria-hidden="true" />
        <p className={`font-label text-xs uppercase ${eyebrowClass}`}>{eyebrow}</p>
      </div>
      <HeadlineReveal
        as={as}
        immediate={immediate}
        className={`font-display font-medium ${headingClass} ${
          as === "h1"
            ? "text-[clamp(2.2rem,1.6rem+2.5vw,3.5rem)] leading-[1.08]"
            : "text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)] leading-[1.15]"
        }`}
      >
        {title}
      </HeadlineReveal>
      {description ? (
        <p className={`measure mt-4 text-[1.0625rem] leading-[1.65] ${descClass}`}>{description}</p>
      ) : null}
    </div>
  );
}
