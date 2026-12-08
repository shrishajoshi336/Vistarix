import { Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { HOME_COPY } from "@/content/about";
import {
  getServiceWhatsAppHref,
  getWhatsAppHref,
  isWhatsAppEnabled,
  SITE_CONFIG,
} from "@/lib/site-config";

interface ContactBandProps {
  serviceTitle?: string;
  heading?: string;
  subcopy?: string;
}

export function ContactBand({
  serviceTitle,
  heading = HOME_COPY.closingLine,
  subcopy = `Call us on ${SITE_CONFIG.phone.display} or message us on WhatsApp to discuss your requirements and confirm a clear written scope.`,
}: ContactBandProps) {
  const whatsappHref = serviceTitle ? getServiceWhatsAppHref(serviceTitle) : getWhatsAppHref();

  return (
    <section aria-labelledby="contact-band-heading" className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] bg-ink px-6 py-14 text-ivory shadow-lg sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(216,177,90,0.16),transparent_55%)]"
            />
            <div className="relative z-10 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-label mb-3 inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-ivory/10 px-3.5 py-1 text-xs text-ivory-deep">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold-luminous" />
                  <span>Speak with Vistarix Consulting Services</span>
                </p>
                <h2
                  id="contact-band-heading"
                  className="font-display section-display-scale font-semibold text-ivory"
                >
                  {heading}
                </h2>
                <p className="measure mt-4 text-base leading-[1.65] text-ivory-deep">{subcopy}</p>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                <Button
                  href={SITE_CONFIG.phone.href}
                  variant="primary"
                  surface="ink"
                  data-analytics-event="phone_click"
                  data-analytics-location="contact_band"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phone.display}</span>
                </Button>
                {isWhatsAppEnabled() ? (
                  <Button
                    href={whatsappHref}
                    external
                    variant="secondary"
                    surface="ink"
                    data-analytics-event="whatsapp_click"
                    data-analytics-location="contact_band"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </Button>
                ) : null}
                <Button
                  href={SITE_CONFIG.email.href}
                  variant="secondary"
                  surface="ink"
                  data-analytics-event="email_click"
                  data-analytics-location="contact_band"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
