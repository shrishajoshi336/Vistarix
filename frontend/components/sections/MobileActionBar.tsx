import { MessageCircle, Phone } from "lucide-react";
import { getWhatsAppHref, isWhatsAppEnabled, SITE_CONFIG } from "@/lib/site-config";

export function MobileActionBar() {
  const whatsappEnabled = isWhatsAppEnabled();

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed right-0 bottom-0 left-0 z-40 border-t-2 border-t-brass bg-ivory-raised/95 px-3 py-2 shadow-[0_-8px_24px_-8px_rgba(14,27,51,0.14)] backdrop-blur-md lg:hidden"
    >
      <div className={`grid gap-2 ${whatsappEnabled ? "grid-cols-2" : "grid-cols-1"}`}>
        <a
          href={SITE_CONFIG.phone.href}
          data-analytics-event="phone_click"
          data-analytics-location="mobile_bar"
          className="flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg border border-border-control bg-ivory-raised px-2.5 text-[0.8125rem] font-medium whitespace-nowrap text-ink transition-colors active:scale-[0.985] hover:bg-ivory-deep"
        >
          <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span>{SITE_CONFIG.phone.display}</span>
        </a>

        {whatsappEnabled ? (
          <a
            href={getWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-event="whatsapp_click"
            data-analytics-location="mobile_bar"
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-ink px-3 text-sm font-medium text-ivory-raised transition-colors active:scale-[0.985] hover:bg-ink/90"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        ) : null}
      </div>
    </div>
  );
}
