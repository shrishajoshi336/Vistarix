"use client";

import * as m from "motion/react-m";

type RedPenVariant = "dash" | "tick" | "underline" | "circle";

interface RedPenMarkProps {
  variant?: RedPenVariant;
  className?: string;
  immediate?: boolean;
}

/**
 * Decorative hand-drawn editorial mark in --red-pen (#B5412C).
 * Always aria-hidden and never the sole carrier of meaning.
 */
export function RedPenMark({
  variant = "dash",
  className = "",
  immediate = false,
}: RedPenMarkProps) {
  const pathByVariant: Record<RedPenVariant, { viewBox: string; d: string; width: string }> = {
    dash: {
      viewBox: "0 0 36 8",
      d: "M2 4.8 C11 2.9, 23 3.1, 34 4.2",
      width: "w-7 h-2",
    },
    tick: {
      viewBox: "0 0 24 20",
      d: "M3 10.5 L9.2 16.2 L21 4",
      width: "w-4 h-4",
    },
    underline: {
      viewBox: "0 0 120 12",
      d: "M2 7.5 C34 4.2, 78 3.6, 118 6.8",
      width: "w-24 h-3",
    },
    circle: {
      viewBox: "0 0 44 28",
      d: "M21 3 C33 2.5, 41 7.5, 41 14 C41 21, 31 25.5, 19 25 C8 24.5, 3 19.5, 3.5 13 C4 7, 13 3.5, 25 4",
      width: "w-10 h-6",
    },
  };

  const spec = pathByVariant[variant];

  if (immediate) {
    return (
      <svg
        aria-hidden="true"
        viewBox={spec.viewBox}
        fill="none"
        className={`inline-block shrink-0 text-red-pen ${spec.width} ${className}`}
      >
        <path
          d={spec.d}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox={spec.viewBox}
      fill="none"
      className={`inline-block shrink-0 text-red-pen ${spec.width} ${className}`}
    >
      <m.path
        d={spec.d}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
