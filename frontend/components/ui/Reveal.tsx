"use client";

import { useRef, type ReactNode } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

interface HeroChoreographyProps {
  children: ReactNode;
  className?: string;
}

/**
 * Orchestrates immediate above-the-fold hero timeline via GSAP without hiding SSR HTML.
 * Targets optional `[data-gsap="hero-title|hero-copy|hero-actions|hero-stage|hero-rule"]` nodes.
 */
export function HeroChoreography({ children, className = "" }: HeroChoreographyProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (prefersReducedMotion() || !scopeRef.current) return;

      const root = scopeRef.current;
      const titleEls = root.querySelectorAll("[data-gsap='hero-title']");
      const copyEls = root.querySelectorAll("[data-gsap='hero-copy']");
      const actionEls = root.querySelectorAll("[data-gsap='hero-actions']");
      const stageEls = root.querySelectorAll("[data-gsap='hero-stage']");
      const ruleEls = root.querySelectorAll("[data-gsap='hero-rule']");

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (titleEls.length) {
        tl.from(titleEls, {
          y: 14,
          opacity: 0,
          duration: 0.44,
          stagger: 0.06,
          clearProps: "transform,opacity",
        });
      }
      if (copyEls.length) {
        tl.from(
          copyEls,
          {
            y: 10,
            opacity: 0,
            duration: 0.38,
            clearProps: "transform,opacity",
          },
          "-=0.3"
        );
      }
      if (actionEls.length) {
        tl.from(
          actionEls,
          {
            y: 10,
            opacity: 0,
            duration: 0.34,
            clearProps: "transform,opacity",
          },
          "-=0.28"
        );
      }
      if (stageEls.length) {
        tl.from(
          stageEls,
          {
            x: 14,
            y: 8,
            opacity: 0,
            duration: 0.46,
            clearProps: "transform,opacity",
          },
          "-=0.34"
        );
      }
      if (ruleEls.length) {
        tl.from(
          ruleEls,
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.46,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.35"
        );
      }

      const liftTrigger = root.querySelector<HTMLElement>("[data-gsap='hero-lift-trigger']");
      const liftTarget = root.querySelector<HTMLElement>("[data-gsap='hero-lift-target']");
      const liftBackdropCopy = root.querySelector<HTMLElement>("[data-gsap='hero-copy-column']");

      if (liftTrigger && liftTarget && typeof window.matchMedia === "function") {
        const mm = gsap.matchMedia();
        mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
          const liftTl = gsap.timeline({
            scrollTrigger: {
              trigger: liftTrigger,
              start: "top 80px",
              end: "+=440",
              scrub: 0.25,
              invalidateOnRefresh: true,
            },
          });

          if (liftBackdropCopy) {
            liftTl.fromTo(
              liftBackdropCopy,
              { y: 0, scale: 1, opacity: 1 },
              {
                y: 52,
                scale: 0.94,
                opacity: 0.24,
                ease: "none",
                force3D: true,
              },
              0
            );
          }

          liftTl.fromTo(
            liftTarget,
            { y: 0, scale: 0.92 },
            {
              y: -112,
              scale: 1,
              ease: "none",
              force3D: true,
            },
            0
          );
        });
        return () => mm.revert();
      }
    },
    { scope: scopeRef }
  );

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * ScrollTrigger section reveal powered by GSAP. Triggers reliably on narrow mobile viewports.
 */
export function Reveal({ children, className = "", delay = 0, immediate = false }: RevealProps) {
  const elRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (immediate) return;
      ensureGsapRegistered();
      if (prefersReducedMotion() || !elRef.current) return;

      gsap.from(elRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.58,
        delay,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: elRef.current,
          start: "top 92%",
          once: true,
        },
      });
    },
    { scope: elRef }
  );

  return (
    <div ref={elRef} className={className}>
      {children}
    </div>
  );
}

export function StaggerGroup({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const groupRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (prefersReducedMotion() || !groupRef.current) return;

      const items = groupRef.current.querySelectorAll("[data-gsap-stagger-item]");
      if (!items.length) return;

      gsap.from(items, {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.065,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: groupRef.current,
          start: "top 90%",
          once: true,
        },
      });
    },
    { scope: groupRef }
  );

  return (
    <div ref={groupRef} className={className}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-gsap-stagger-item className={className}>
      {children}
    </div>
  );
}

interface HeadlineRevealProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
  immediate?: boolean;
}

/**
 * Immediate headings render directly for zero LCP delay; below-fold headings glide smoothly via GSAP.
 */
export function HeadlineReveal({
  children,
  as: Tag = "h2",
  className = "",
  immediate = false,
}: HeadlineRevealProps) {
  const spanRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (immediate) return;
      ensureGsapRegistered();
      if (prefersReducedMotion() || !spanRef.current) return;

      gsap.from(spanRef.current, {
        y: 16,
        opacity: 0,
        duration: 0.56,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: spanRef.current,
          start: "top 92%",
          once: true,
        },
      });
    },
    { scope: spanRef }
  );

  if (immediate) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Tag className={className}>
      <span ref={spanRef} className="block">
        {children}
      </span>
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
  const ruleRef = useRef<HTMLDivElement>(null);
  const bg = tone === "brass" ? "bg-brass" : "bg-rule";

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (prefersReducedMotion() || !ruleRef.current) return;

      gsap.from(ruleRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.72,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ruleRef.current,
          start: "top 94%",
          once: true,
        },
      });
    },
    { scope: ruleRef }
  );

  return (
    <div
      ref={ruleRef}
      aria-hidden="true"
      className={`h-px w-full origin-left ${bg} ${className}`}
    />
  );
}
