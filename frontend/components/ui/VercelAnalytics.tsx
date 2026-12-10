"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

export function filterPrivateRoutes(event: BeforeSendEvent): BeforeSendEvent | null {
  if (event.url.includes("/admin") || event.url.includes("/_styleguide")) {
    return null;
  }
  return event;
}

export function VercelAnalytics() {
  return <Analytics beforeSend={filterPrivateRoutes} />;
}
