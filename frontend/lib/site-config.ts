export interface NavLink {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  name: "Vistarix Consulting Services",
  shortName: "VCS",
  wordmark: "VISTARIX",
  descriptor: "Accounting, Tax, Compliance & Finance Operations",
  heroLabel: "Vistarix Consulting Services, Bengaluru",
  tagline: "Your success, our commitment.",
  secondaryLine: "Simplifying finance. Strengthening businesses.",
  locale: "en-IN",
  language: "en-IN",
  address: {
    line1: "No. 500, 2nd Floor, 3rd Main",
    line2: "Banashankari 1st Stage, 1st Block, Hanumanthanagar",
    city: "Bengaluru",
    postalCode: "560050",
    state: "Karnataka",
    country: "India",
    full: "No. 500, 2nd Floor, 3rd Main, Banashankari 1st Stage, 1st Block, Hanumanthanagar, Bengaluru – 560050, Karnataka, India",
  },
  phone: {
    display: "+91 81235 12929",
    rawDigits: "918123512929",
    href: "tel:+918123512929",
  },
  email: {
    address: "vistarixcs@outlook.com",
    href: "mailto:vistarixcs@outlook.com",
  },
  whatsapp: {
    number: "918123512929",
    defaultMessage: "Hello Vistarix Consulting Services, I would like to discuss your services.",
  },
  officeHours: {
    hoursOnly: "9:30 AM – 7:30 PM",
    // Days of the week are intentionally omitted until confirmed by the business owner.
    daysConfirmed: false,
  },
  disclaimer:
    "Vistarix Consulting Services is a business and financial consulting service. Information on this website is general in nature and is not legal, tax or audit advice. The scope of every engagement is confirmed in writing.",
  brandAssets: {
    // Temporary transparent PNGs derived from supplied artwork until final master files are approved.
    lockupSrc: "/brand/logo-lockup.png",
    lockupAlt: "Vistarix Consulting Services",
    markSrc: "/brand/logo-mark.png",
    markAlt: "Vistarix emblem",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Who We Serve", href: "/who-we-serve" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  footerUtilityLinks: [
    { label: "Resources", href: "/resources" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Disclaimer", href: "/disclaimer" },
  ] satisfies NavLink[],
} as const;

export function getSiteUrl(): string {
  const configured = (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "").trim();
  const vercelProdHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const vercelProdUrl = vercelProdHost ? `https://${vercelProdHost}` : "";

  const rawCandidate =
    configured.includes(",") && vercelProdUrl
      ? vercelProdUrl
      : configured.split(",")[0]?.trim() || vercelProdUrl || "http://localhost:3000";

  const withScheme = /^https?:\/\//i.test(rawCandidate)
    ? rawCandidate
    : rawCandidate.startsWith("localhost") || rawCandidate.startsWith("127.")
      ? `http://${rawCandidate}`
      : `https://${rawCandidate}`;

  try {
    return new URL(withScheme).origin;
  } catch {
    return "http://localhost:3000";
  }
}

export function isWhatsAppEnabled(): boolean {
  return process.env.NEXT_PUBLIC_WHATSAPP_ENABLED !== "false";
}

export function getWhatsAppHref(customMessage?: string): string {
  const message = customMessage ?? SITE_CONFIG.whatsapp.defaultMessage;
  return `https://wa.me/${SITE_CONFIG.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function getServiceWhatsAppHref(serviceTitle: string): string {
  return getWhatsAppHref(
    `Hello Vistarix Consulting Services, I would like to discuss ${serviceTitle}.`
  );
}

export function getDirectionsHref(): string {
  const query = `${SITE_CONFIG.name}, ${SITE_CONFIG.address.full}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export const DEFAULT_GTM_ID = "GTM-T7V4Z8FZ";

export function getGtmId(): string | null {
  const configured = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  if (configured === "false" || configured === "none" || configured === "off") {
    return null;
  }
  const candidate = configured || DEFAULT_GTM_ID;
  return /^(?:G|GTM|GT|AW|DC)-[A-Z0-9]+$/i.test(candidate) ? candidate.toUpperCase() : null;
}
