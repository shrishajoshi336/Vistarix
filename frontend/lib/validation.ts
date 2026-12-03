import { z } from "zod";
import { SERVICES } from "@/content/services";

// Avoid Runtime Function()/eval CSP probe in Zod v4 under strict Content-Security-Policy
z.config({ jitless: true });

export const VALID_SERVICE_SLUGS: readonly string[] = [...SERVICES.map((s) => s.slug), "not-sure"];

export const SERVICE_SELECT_OPTIONS: ReadonlyArray<{ value: string; label: string }> = [
  ...SERVICES.map((s) => ({
    value: s.slug,
    label: `${s.number} · ${s.title}`,
  })),
  { value: "not-sure", label: "Not sure yet — help me choose" },
];

/**
 * Validates Indian mobile numbers (10 digits starting 6-9, optional +91/91/0)
 * and Indian STD landlines (e.g. 080-26612345 or +91 80 26612345).
 */
export function isValidIndianPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  if (!/^\+?\d+$/.test(cleaned)) {
    return false;
  }

  let digits = cleaned.startsWith("+") ? cleaned.slice(1) : cleaned;
  let hasCountryOrTrunkPrefix = false;

  if (digits.startsWith("91") && digits.length >= 12) {
    digits = digits.slice(2);
    hasCountryOrTrunkPrefix = true;
  } else if (digits.startsWith("0") && digits.length >= 11) {
    digits = digits.slice(1);
    hasCountryOrTrunkPrefix = true;
  }

  // Mobile: 10 digits starting 6-9
  if (/^[6-9]\d{9}$/.test(digits)) {
    return true;
  }

  // Landline with STD trunk/country prefix: 10 digits after removing 0 or +91
  if (hasCountryOrTrunkPrefix && /^[1-9]\d{9}$/.test(digits)) {
    return true;
  }

  return false;
}

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  company: z
    .string()
    .trim()
    .max(160, "Company name must be 160 characters or fewer.")
    .optional()
    .or(z.literal("")),
  phone: z.string().trim().min(1, "Please enter your phone number.").refine(isValidIndianPhone, {
    message: "Please enter a valid 10-digit Indian mobile or STD landline number.",
  }),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long."),
  service: z.string().refine((val) => VALID_SERVICE_SLUGS.includes(val), {
    message: "Please select the service you are enquiring about.",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief message (at least 10 characters).")
    .max(1500, "Message must be 1500 characters or fewer."),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm consent to our privacy policy before submitting.",
  }),
  website: z.string().max(200).optional(),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export function resolveInitialService(rawService?: string | null): string {
  if (!rawService) return "not-sure";
  return VALID_SERVICE_SLUGS.includes(rawService) ? rawService : "not-sure";
}
