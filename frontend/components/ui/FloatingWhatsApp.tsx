"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppHref, isWhatsAppEnabled } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export function FloatingWhatsApp() {
  if (!isWhatsAppEnabled()) {
    return null;
  }

  return (
    <a
      href={getWhatsAppHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Vistarix Consulting Services on WhatsApp"
      onClick={() => trackEvent("whatsapp_click", { location: "floating_desktop" })}
      className="fixed right-6 bottom-6 z-40 hidden min-h-[44px] items-center gap-2.5 rounded-[2px] border border-rule bg-ivory-raised px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink hover:bg-ivory-deep lg:inline-flex"
    >
      <MessageCircle className="h-4 w-4 text-ink" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
