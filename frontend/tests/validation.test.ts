import { describe, expect, it } from "vitest";
import { enquirySchema, isValidIndianPhone, resolveInitialService } from "@/lib/validation";

describe("isValidIndianPhone", () => {
  it("accepts standard Indian mobile and landline numbers", () => {
    expect(isValidIndianPhone("+91 81235 12929")).toBe(true);
    expect(isValidIndianPhone("8123512929")).toBe(true);
    expect(isValidIndianPhone("080-26612345")).toBe(true);
    expect(isValidIndianPhone("+91 80 2661 2345")).toBe(true);
  });

  it("rejects short, invalid, or non-numeric numbers", () => {
    expect(isValidIndianPhone("12345")).toBe(false);
    expect(isValidIndianPhone("5123456789")).toBe(false);
    expect(isValidIndianPhone("abc8123512929")).toBe(false);
  });
});

describe("enquirySchema", () => {
  it("validates a complete valid enquiry payload", () => {
    const parsed = enquirySchema.safeParse({
      name: "Ananya Rao",
      company: "Kaveri Traders",
      phone: "+91 81235 12929",
      email: "ananya@kaveri.example",
      service: "gst-services",
      message: "We need monthly GSTR-1 and GSTR-3B filing support in Bengaluru.",
      consent: true,
      website: "",
    });
    expect(parsed.success).toBe(true);
  });

  it("requires consent and minimum message length", () => {
    const parsed = enquirySchema.safeParse({
      name: "A",
      phone: "123",
      email: "not-an-email",
      service: "unknown-slug",
      message: "Short",
      consent: false,
    });
    expect(parsed.success).toBe(false);
  });
});

describe("resolveInitialService", () => {
  it("returns valid service slugs and falls back to not-sure", () => {
    expect(resolveInitialService("tds-services")).toBe("tds-services");
    expect(resolveInitialService("invalid-slug")).toBe("not-sure");
    expect(resolveInitialService(undefined)).toBe("not-sure");
  });
});
