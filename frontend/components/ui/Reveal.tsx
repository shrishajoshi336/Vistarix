"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Calm section/block fade-up (12px once). Never masks critical LCP elements at opacity 0.
 */
export function Reveal({ children, className = "", delay = 0, immediate = false }: RevealProps) {
  if (immediate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}

interface HeadlineRevealProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
  immediate?: boolean;
}

/**
 * Mask slide-up headline reveal (~600ms). Hero headlines (immediate=true) render directly
 * in SSR HTML with zero JS blocking so LCP paints immediately.
 */
export function HeadlineReveal({
  children,
  as: Tag = "h2",
  className = "",
  immediate = false,
}: HeadlineRevealProps) {
  if (immediate) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Tag className={`overflow-hidden ${className}`}>
      <m.span
        className="block"
        initial={{ y: "18%", opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </m.span>
    </Tag>
  );
}

export function HairlineRule({
  className = "",
  tone = "rule",
}: {
  className?: string;
  tone?: "rule" | "brass";
}) {
  const bg = tone === "brass" ? "bg-brass" : "bg-rule";

  return (
    <m.div
      aria-hidden="true"
      className={`h-px w-full origin-left ${bg} ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
