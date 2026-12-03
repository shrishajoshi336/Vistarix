"use client";

import { MessageCircle, Phone, Send } from "lucide-react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppHref, isWhatsAppEnabled, SITE_CONFIG } from "@/lib/site-config";

export function MobileActionBar() {
  const whatsappEnabled = isWhatsAppEnabled();

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-rule bg-ivory-raised lg:hidden"
    >
      <div
        className={`grid divide-x divide-rule ${whatsappEnabled ? "grid-cols-3" : "grid-cols-2"}`}
      >
        <a
          href={SITE_CONFIG.phone.href}
          onClick={() => trackEvent("phone_click", { location: "mobile_bar" })}
          className="flex min-h-[52px] items-center justify-center gap-2 px-3 text-sm font-medium text-ink transition-colors hover:bg-ivory-deep"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call</span>
        </a>

        {whatsappEnabled ? (
          <a
            href={getWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "mobile_bar" })}
            className="flex min-h-[52px] items-center justify-center gap-2 px-3 text-sm font-medium text-ink transition-colors hover:bg-ivory-deep"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        ) : null}

        <Link
          href="/contact"
          className="flex min-h-[52px] items-center justify-center gap-2 bg-ink px-3 text-sm font-medium text-ivory transition-colors hover:bg-ink-soft"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Enquire</span>
        </Link>
      </div>
    </div>
  );
}
