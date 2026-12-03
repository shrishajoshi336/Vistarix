"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { RedPenMark } from "@/components/ui/RedPenMark";
import { HOME_COPY } from "@/content/about";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppHref, isWhatsAppEnabled, SITE_CONFIG } from "@/lib/site-config";

interface ContactBandProps {
  preselectedServiceSlug?: string;
  heading?: string;
  subcopy?: string;
}

export function ContactBand({
  preselectedServiceSlug,
  heading = HOME_COPY.closingLine,
  subcopy = "Share your requirements and our Bengaluru team will respond with clear next steps and a written scope.",
}: ContactBandProps) {
  const formHref = preselectedServiceSlug
    ? `/contact?service=${encodeURIComponent(preselectedServiceSlug)}`
    : "/contact";

  return (
    <section
      aria-labelledby="contact-band-heading"
      className="border-t border-brass/40 bg-ink text-ivory"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3">
              <RedPenMark variant="dash" />
              <p className="font-label text-xs uppercase text-ivory-deep">
                Speak with Vistarix Consulting Services
              </p>
            </div>
            <h2
              id="contact-band-heading"
              className="font-display text-[clamp(1.75rem,1.4rem+1.6vw,2.6rem)] leading-[1.15] font-medium text-ivory"
            >
              {heading}
            </h2>
            <p className="measure mt-4 text-base leading-[1.65] text-ivory-deep">{subcopy}</p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Button href={formHref} variant="primary" surface="ink">
              Request a consultation
            </Button>
            <Button
              href={SITE_CONFIG.phone.href}
              variant="secondary"
              surface="ink"
              onClick={() => trackEvent("phone_click", { location: "contact_band" })}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {SITE_CONFIG.phone.display}</span>
            </Button>
            {isWhatsAppEnabled() ? (
              <Button
                href={getWhatsAppHref()}
                external
                variant="secondary"
                surface="ink"
                onClick={() => trackEvent("whatsapp_click", { location: "contact_band" })}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </Button>
            ) : null}
            <Button
              href={SITE_CONFIG.email.href}
              variant="secondary"
              surface="ink"
              onClick={() => trackEvent("email_click", { location: "contact_band" })}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
