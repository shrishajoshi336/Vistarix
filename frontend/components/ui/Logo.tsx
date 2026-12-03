import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

interface LogoProps {
  variant?: "lockup" | "wordmark" | "mark";
  tone?: "light-surface" | "dark-surface";
  href?: string;
  compact?: boolean;
  className?: string;
  decorative?: boolean;
}

/**
 * Single source of truth for rendering the Vistarix logo.
 * Light surfaces use the official cropped PNG lockup/mark; dark surfaces render
 * the Fraunces typographic wordmark paired with mono "Consulting Services".
 */
export function Logo({
  variant = "lockup",
  tone = "light-surface",
  href = "/",
  compact = false,
  className = "",
  decorative = false,
}: LogoProps) {
  const inner =
    tone === "dark-surface" || variant === "wordmark" ? (
      <span className={`inline-flex flex-col leading-none ${className}`}>
        <span
          className={`font-display font-semibold tracking-[0.06em] ${
            tone === "dark-surface" ? "text-ivory" : "text-ink"
          } ${compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-[1.75rem]"}`}
        >
          {SITE_CONFIG.wordmark}
        </span>
        <span
          className={`font-label mt-1.5 flex items-center gap-2 text-[0.65rem] uppercase ${
            tone === "dark-surface" ? "text-ivory-deep" : "text-ink-soft"
          }`}
        >
          <span className="inline-block h-px w-4 bg-brass" aria-hidden="true" />
          <span>Consulting Services</span>
          <span className="inline-block h-px w-4 bg-brass" aria-hidden="true" />
        </span>
      </span>
    ) : variant === "mark" ? (
      <Image
        src={SITE_CONFIG.brandAssets.markSrc}
        alt={decorative ? "" : SITE_CONFIG.brandAssets.markAlt}
        width={443}
        height={272}
        aria-hidden={decorative || undefined}
        className={`h-auto w-full object-contain select-none ${className}`}
      />
    ) : (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <Image
          src={SITE_CONFIG.brandAssets.lockupSrc}
          alt={SITE_CONFIG.brandAssets.lockupAlt}
          width={1569}
          height={272}
          priority
          className={`w-auto object-contain transition-[height] duration-200 ${
            compact ? "h-7 sm:h-8" : "h-8 sm:h-9"
          }`}
        />
        <span className="sr-only">{SITE_CONFIG.name}</span>
      </span>
    );

  if (!href || decorative) {
    return inner;
  }

  return (
    <Link
      href={href}
      aria-label={`${SITE_CONFIG.name} — Home`}
      className="inline-flex items-center rounded-[2px] focus-visible:outline-2"
    >
      {inner}
    </Link>
  );
}
