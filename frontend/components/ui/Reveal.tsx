"use client";

import { motion, useReducedMotion } from "motion/react";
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
  const prefersReduced = useReducedMotion();

  if (prefersReduced || immediate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface HeadlineRevealProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
  immediate?: boolean;
}

/**
 * Mask slide-up headline reveal (~600ms). For hero H1 (immediate=true), keeps opacity 1
 * on initial SSR paint so LCP text is immediately visible without JS hydration delay.
 */
export function HeadlineReveal({
  children,
  as: Tag = "h2",
  className = "",
  immediate = false,
}: HeadlineRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Tag className={`overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={immediate ? { y: 10 } : { y: "18%", opacity: 0 }}
        {...(immediate
          ? { animate: { y: 0 } }
          : {
              whileInView: { y: 0, opacity: 1 },
              viewport: { once: true, amount: 0.25 },
            })}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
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
  const prefersReduced = useReducedMotion();
  const bg = tone === "brass" ? "bg-brass" : "bg-rule";

  if (prefersReduced) {
    return <div aria-hidden="true" className={`h-px w-full ${bg} ${className}`} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      className={`h-px w-full origin-left ${bg} ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
