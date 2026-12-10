import { track } from "@vercel/analytics";

declare global {
  interface Window {
    plausible?: (eventName: string, options?: { props?: Record<string, string> }) => void;
    dataLayer?: unknown[];
    gtag?: (command: string, target: string, params?: Record<string, string>) => void;
  }
}

export type AnalyticsEventName = "phone_click" | "whatsapp_click" | "email_click";

export function trackEvent(eventName: AnalyticsEventName, props?: Record<string, string>): void {
  if (typeof window === "undefined") return;

  // Vercel Web Analytics custom events (cookie-free)
  track(eventName, props);

  // Google tag / GTM dataLayer event forwarding
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, props ?? {});
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...props });
  }

  // Optional Plausible Analytics when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is configured
  if (process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN && typeof window.plausible === "function") {
    window.plausible(eventName, props ? { props } : undefined);
  }
}
