import type { ReactNode } from "react";
import { HeadlineReveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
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
  const eyebrowClass = tone === "ink" ? "text-brass" : "text-accent";
  const headingClass = tone === "ink" ? "text-ivory" : "text-ink";
  const descClass = tone === "ink" ? "text-ivory-deep" : "text-ink-soft";

  return (
    <div className={`max-w-[68ch] ${className}`}>
      {eyebrow ? (
        <p className={`font-label mb-2 text-[0.8125rem] ${eyebrowClass}`}>{eyebrow}</p>
      ) : null}
      <HeadlineReveal
        as={as}
        immediate={immediate}
        className={`font-display font-semibold ${headingClass} ${
          as === "h1" ? "hero-display-scale" : "section-display-scale"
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
