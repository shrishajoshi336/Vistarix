"use client";

import { useEffect } from "react";
import { type AnalyticsEventName, trackEvent } from "@/lib/analytics";

/**
 * Lightweight event-delegation listener so Footer, ContactBand, and MobileActionBar
 * stay pure Server Components without shipping client JS wrappers.
 */
export function AnalyticsDelegate() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const trigger = target.closest<HTMLElement>("[data-analytics-event]");
      if (!trigger) return;
      const eventName = trigger.dataset.analyticsEvent as AnalyticsEventName | undefined;
      const location = trigger.dataset.analyticsLocation;
      if (eventName) {
        trackEvent(eventName, location ? { location } : undefined);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
