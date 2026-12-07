"use client";

import { Menu, MessageCircle, Phone, X } from "lucide-react";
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
        className={`sticky top-0 z-40 border-b border-rule bg-ivory transition-[padding] duration-200 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
          <Logo variant="lockup" tone="light-surface" compact={scrolled} />

          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {SITE_CONFIG.navLinks.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[0.875rem] font-medium whitespace-nowrap transition-colors duration-150 xl:text-[0.9375rem] ${
                    active ? "text-ink" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0.5 left-0 block h-[1.5px] bg-brass"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <Button
              href={SITE_CONFIG.phone.href}
              variant="secondary"
              data-analytics-event="phone_click"
              data-analytics-location="header"
              className="px-3 py-2 text-[0.8125rem] whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{SITE_CONFIG.phone.display}</span>
            </Button>
            {isWhatsAppEnabled() ? (
              <Button
                href={getWhatsAppHref()}
                external
                variant="primary"
                data-analytics-event="whatsapp_click"
                data-analytics-location="header"
                className="px-3.5 py-2 text-[0.8125rem] whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </Button>
            ) : null}
          </div>

          <button
            ref={openButtonRef}
            type="button"
            onClick={openMobileMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-rule bg-ivory-raised text-ink transition-colors hover:border-ink lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {mobileOpen ? (
        <div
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
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-rule bg-ivory-raised text-ink transition-colors hover:border-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-8">
              <ul className="divide-y divide-rule border-y border-rule">
                {SITE_CONFIG.navLinks.map((item, idx) => {
                  const active =
                    item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMobileMenu}
                        aria-current={active ? "page" : undefined}
                        className="flex min-h-[56px] items-baseline justify-between py-3 text-ink"
                      >
                        <span className="font-display text-2xl font-medium">{item.label}</span>
                        <span className="font-label text-xs text-ink-soft">0{idx + 1}</span>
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
            <p className="font-label text-xs uppercase text-ink">{SITE_CONFIG.phone.display}</p>
            <p className="mt-1">{SITE_CONFIG.email.address}</p>
            <p className="mt-1 text-xs">Office hours: {SITE_CONFIG.officeHours.hoursOnly}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
