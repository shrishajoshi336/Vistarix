import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { SERVICES } from "@/content/services";
import { getWhatsAppHref, isWhatsAppEnabled, SITE_CONFIG } from "@/lib/site-config";

export function Footer({ hasDocuments = false }: { hasDocuments?: boolean }) {
  const utilityLinks = SITE_CONFIG.footerUtilityLinks.filter(
    (item) => item.href !== "/resources" || hasDocuments
  );
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-brass/40 bg-ink text-ivory">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 border-b border-ivory/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="wordmark" tone="dark-surface" href="/" />
            <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-ivory-deep">
              {SITE_CONFIG.tagline} {SITE_CONFIG.secondaryLine}
            </p>
            <p className="font-label mt-4 text-[0.7rem] uppercase text-ivory-deep/80">
              {SITE_CONFIG.descriptor}
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="font-label mb-4 text-xs uppercase text-ivory-deep">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-ivory-deep transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="font-label mt-7 mb-3 text-xs uppercase text-ivory-deep">Governance</p>
            <ul className="space-y-2 text-sm">
              {utilityLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-ivory-deep transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-label mb-4 text-xs uppercase text-ivory-deep">Services · 01–08</p>
            <ul className="space-y-2 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex items-baseline gap-2.5 py-1 text-ivory-deep transition-colors hover:text-ivory"
                  >
                    <span className="font-label text-[0.7rem] text-ivory-deep/75">
                      {service.number}
                    </span>
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-label mb-4 text-xs uppercase text-ivory-deep">Office Ledger</p>
            <dl className="divide-y divide-ivory/15 border-y border-ivory/15 text-sm">
              <div className="py-3">
                <dt className="font-label text-[0.68rem] uppercase text-ivory-deep/75">Address</dt>
                <dd className="mt-1 leading-relaxed text-ivory">{SITE_CONFIG.address.full}</dd>
              </div>
              <div className="py-3">
                <dt className="font-label text-[0.68rem] uppercase text-ivory-deep/75">
                  Telephone
                </dt>
                <dd className="mt-1">
                  <a
                    href={SITE_CONFIG.phone.href}
                    data-analytics-event="phone_click"
                    data-analytics-location="footer"
                    className="text-ivory underline decoration-brass underline-offset-4 hover:text-ivory-deep"
                  >
                    {SITE_CONFIG.phone.display}
                  </a>
                </dd>
              </div>
              <div className="py-3">
                <dt className="font-label text-[0.68rem] uppercase text-ivory-deep/75">Email</dt>
                <dd className="mt-1">
                  <a
                    href={SITE_CONFIG.email.href}
                    data-analytics-event="email_click"
                    data-analytics-location="footer"
                    className="text-ivory underline decoration-brass underline-offset-4 hover:text-ivory-deep"
                  >
                    {SITE_CONFIG.email.address}
                  </a>
                </dd>
              </div>
              <div className="py-3">
                <dt className="font-label text-[0.68rem] uppercase text-ivory-deep/75">
                  Office hours
                </dt>
                <dd className="mt-1 text-ivory">{SITE_CONFIG.officeHours.hoursOnly}</dd>
              </div>
              {isWhatsAppEnabled() ? (
                <div className="py-3">
                  <dt className="font-label text-[0.68rem] uppercase text-ivory-deep/75">
                    WhatsApp
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={getWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-analytics-event="whatsapp_click"
                      data-analytics-location="footer"
                      className="text-ivory underline decoration-brass underline-offset-4 hover:text-ivory-deep"
                    >
                      Start a WhatsApp enquiry
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>

        <div className="mt-8 space-y-4 text-xs leading-relaxed text-ivory-deep">
          <p className="max-w-[85ch]">{SITE_CONFIG.disclaimer}</p>
          <div className="flex flex-col justify-between gap-3 border-t border-ivory/15 pt-5 sm:flex-row sm:items-center">
            <p>
              &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <p className="font-label text-[0.7rem] uppercase">Bengaluru · Karnataka · India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
