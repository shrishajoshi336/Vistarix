import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "link";
type ButtonSurface = "ivory" | "ink";

interface BaseProps {
  variant?: ButtonVariant;
  surface?: ButtonSurface;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function getVariantClasses(variant: ButtonVariant, surface: ButtonSurface): string {
  if (variant === "link") {
    return surface === "ink"
      ? "inline-flex min-h-[44px] items-center gap-2 text-[0.95rem] font-medium text-ivory border-b-[1.5px] border-brass pb-0.5 transition-colors duration-150 hover:text-ivory-deep"
      : "inline-flex min-h-[44px] items-center gap-2 text-[0.95rem] font-medium text-ink border-b-[1.5px] border-brass pb-0.5 transition-colors duration-150 hover:text-ink-soft";
  }

  const base =
    "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] px-5 py-2.5 text-[0.9375rem] font-medium tracking-[0.01em] transition-colors duration-150 border cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  if (variant === "primary") {
    return surface === "ink"
      ? `${base} bg-ivory text-ink border-ivory hover:bg-ivory-deep`
      : `${base} bg-ink text-ivory border-ink hover:bg-ink-soft hover:border-ink-soft`;
  }

  return surface === "ink"
    ? `${base} bg-transparent text-ivory border-brass hover:bg-ivory/10`
    : `${base} bg-ivory-raised text-ink border-ink hover:bg-ivory-deep`;
}

export function Button(props: ButtonProps) {
  const { variant = "primary", surface = "ivory", children, className = "" } = props;
  const classes = `${getVariantClasses(variant, surface)} ${className}`.trim();

  if (typeof props.href === "string") {
    const {
      href,
      external,
      variant: _v,
      surface: _s,
      className: _c,
      children: _ch,
      ...anchorProps
    } = props;
    const isNativeProtocol =
      external ||
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:");

    if (isNativeProtocol) {
      const isHttp = href.startsWith("http://") || href.startsWith("https://");
      return (
        <a
          href={href}
          className={classes}
          {...(isHttp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const {
    variant: _v,
    surface: _s,
    className: _c,
    children: _ch,
    type = "button",
    ...buttonProps
  } = props;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
