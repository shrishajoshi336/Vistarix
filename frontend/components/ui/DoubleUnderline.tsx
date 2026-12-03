"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface DoubleUnderlineProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
  tone?: "brass" | "red-pen";
}

/**
 * Signature element: two thin hairline rules under key phrases or text links
 * that draw from left to right once when entering the viewport.
 */
export function DoubleUnderline({
  children,
  className = "",
  immediate = false,
  tone = "brass",
}: DoubleUnderlineProps) {
  const prefersReduced = useReducedMotion();
  const lineColor = tone === "red-pen" ? "bg-red-pen" : "bg-brass";

  return (
    <span className={`relative inline-block pb-1.5 ${className}`}>
      <span>{children}</span>
      <motion.span
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 bottom-[3px] left-0 block h-[1.5px] origin-left ${lineColor}`}
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        {...(immediate
          ? { animate: { scaleX: 1 } }
          : { whileInView: { scaleX: 1 }, viewport: { once: true, amount: 0.6 } })}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.span
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 bottom-0 left-0 block h-px origin-left opacity-80 ${lineColor}`}
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        {...(immediate
          ? { animate: { scaleX: 1 } }
          : { whileInView: { scaleX: 1 }, viewport: { once: true, amount: 0.6 } })}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </span>
  );
}
