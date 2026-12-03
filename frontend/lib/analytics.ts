declare global {
  interface Window {
    plausible?: (eventName: string, options?: { props?: Record<string, string> }) => void;
  }
}

export type AnalyticsEventName =
  "enquiry_submitted" | "phone_click" | "whatsapp_click" | "email_click";

export function trackEvent(eventName: AnalyticsEventName, props?: Record<string, string>): void {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN) return;
  if (typeof window.plausible === "function") {
    window.plausible(eventName, props ? { props } : undefined);
  }
}
