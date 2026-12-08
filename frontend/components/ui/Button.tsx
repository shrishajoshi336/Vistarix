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
      ? "inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-medium text-ivory border-b-[1.5px] border-brass pb-0.5 transition-colors duration-150 hover:text-ivory-deep"
      : "inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-medium text-accent border-b-[1.5px] border-accent/60 pb-0.5 transition-colors duration-150 hover:border-accent hover:text-accent-ink";
  }

  const base =
    "inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full px-5 py-2.5 text-[0.9375rem] font-medium tracking-[0.005em] transition-[background-color,border-color,color,transform,box-shadow] duration-150 active:scale-[0.985] border cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  if (variant === "primary") {
    return surface === "ink"
      ? `${base} bg-gold-luminous text-ink border-gold-luminous hover:bg-brass hover:border-brass font-semibold shadow-xs`
      : `${base} bg-ink text-ivory-raised border-ink hover:bg-ink/90 shadow-xs`;
  }

  return surface === "ink"
    ? `${base} bg-ivory/15 text-ivory border-ivory/25 backdrop-blur-sm hover:border-ivory/50 hover:bg-ivory/25`
    : `${base} bg-ivory-raised text-ink border-border-control hover:border-ink hover:bg-ivory-deep`;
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
