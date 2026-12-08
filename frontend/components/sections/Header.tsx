"use client";

import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { getWhatsAppHref, isWhatsAppEnabled, SITE_CONFIG } from "@/lib/site-config";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openedAtPath, setOpenedAtPath] = useState<string | null>(null);
  const mobileOpen = openedAtPath !== null && openedAtPath === pathname;
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const openMobileMenu = () => setOpenedAtPath(pathname);
  const closeMobileMenu = () => setOpenedAtPath(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenedAtPath(null);
        openButtonRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b border-rule/70 transition-[padding,background-color,box-shadow] duration-200 ${
          scrolled
            ? "bg-ivory-raised/95 py-2.5 shadow-xs backdrop-blur-md"
            : "bg-ivory/95 py-3.5 backdrop-blur-xs"
        }`}
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-8">
          <Logo variant="lockup" tone="light-surface" compact={scrolled} />

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 rounded-full border border-rule bg-ivory-raised/90 px-2 py-1 shadow-2xs lg:flex xl:gap-1.5"
          >
            {SITE_CONFIG.navLinks.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[0.875rem] font-medium whitespace-nowrap transition-colors duration-150 ${
                    active ? "text-ink" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {active ? (
                    <m.span
                      layoutId="header-nav-underline"
                      transition={{ type: "spring", stiffness: 450, damping: 36 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-rule/80 bg-ivory shadow-2xs"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <a
              href={SITE_CONFIG.phone.href}
              data-analytics-event="phone_click"
              data-analytics-location="header"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-[0.875rem] font-medium whitespace-nowrap text-ink transition-colors hover:text-accent"
            >
              <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{SITE_CONFIG.phone.display}</span>
            </a>
            {isWhatsAppEnabled() ? (
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-event="whatsapp_click"
                data-analytics-location="header"
                className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-ink py-1.5 pr-1.5 pl-4 text-[0.875rem] font-medium whitespace-nowrap text-ivory-raised shadow-xs transition-colors hover:bg-ink/90"
              >
                <span>WhatsApp</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold-luminous text-ink transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            ) : null}
          </div>

          <button
            ref={openButtonRef}
            type="button"
            onClick={openMobileMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border-control bg-ivory-raised text-ink transition-colors hover:border-ink lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {mobileOpen ? (
        <div
          ref={drawerRef}
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-ivory px-6 py-5 lg:hidden"
        >
          <div>
            <div className="flex items-center justify-between border-b border-rule pb-4">
              <Logo variant="lockup" tone="light-surface" compact />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  openButtonRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-control bg-ivory-raised text-ink transition-colors hover:border-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-8">
              <ul className="divide-y divide-rule border-y border-rule">
                {SITE_CONFIG.navLinks.map((item) => {
                  const active =
                    item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMobileMenu}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-[56px] items-center justify-between py-3 ${
                          active ? "text-ink" : "text-ink-soft hover:text-ink"
                        }`}
                      >
                        <span className="font-display text-2xl font-medium">{item.label}</span>
                        {active ? <span className="h-px w-6 bg-brass" aria-hidden="true" /> : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-8 space-y-3">
              <Button
                href={SITE_CONFIG.phone.href}
                variant="secondary"
                className="w-full justify-center"
                onClick={closeMobileMenu}
                data-analytics-event="phone_click"
                data-analytics-location="mobile_menu"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {SITE_CONFIG.phone.display}</span>
              </Button>
              {isWhatsAppEnabled() ? (
                <Button
                  href={getWhatsAppHref()}
                  external
                  variant="primary"
                  className="w-full justify-center"
                  onClick={closeMobileMenu}
                  data-analytics-event="whatsapp_click"
                  data-analytics-location="mobile_menu"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </Button>
              ) : null}
            </div>
          </div>

          <div className="mt-10 border-t border-rule pt-5 text-sm text-ink-soft">
            <p className="font-figure text-xs font-medium text-ink">{SITE_CONFIG.phone.display}</p>
            <p className="mt-1">{SITE_CONFIG.email.address}</p>
            <p className="mt-1 text-xs">Office hours: {SITE_CONFIG.officeHours.hoursOnly}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
