import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactBand } from "@/components/sections/ContactBand";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { LedgerIndex } from "@/components/sections/LedgerIndex";
import { MobileActionBar } from "@/components/sections/MobileActionBar";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { HOME_FAQS } from "@/content/faqs";
import { SERVICES } from "@/content/services";
import { getServiceWhatsAppHref, SITE_CONFIG } from "@/lib/site-config";

describe("FaqAccordion", () => {
  it("expands the first item by default and toggles on click", () => {
    render(<FaqAccordion items={HOME_FAQS} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(HOME_FAQS.length);
    expect(buttons[0]).toHaveAttribute("aria-expanded", "true");
    expect(buttons[1]).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(buttons[1]!);
    expect(buttons[1]).toHaveAttribute("aria-expanded", "true");
    expect(buttons[0]).toHaveAttribute("aria-expanded", "false");
  });
});

describe("LedgerIndex", () => {
  it("renders all eight services and exposes direct phone and WhatsApp links in inclusions", () => {
    render(<LedgerIndex services={SERVICES} />);
    for (const service of SERVICES) {
      expect(screen.getByText(service.title)).toBeInTheDocument();
    }

    const toggles = screen.getAllByRole("button", { name: /view inclusions/i });
    expect(toggles).toHaveLength(8);

    fireEvent.click(toggles[0]!);
    expect(screen.getByText("Bank Reconciliation Statements (BRS)")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: `Call ${SITE_CONFIG.phone.display}` })).toHaveAttribute(
      "href",
      SITE_CONFIG.phone.href
    );
    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute(
      "href",
      getServiceWhatsAppHref(SERVICES[0]!.title)
    );
  });
});

describe("Direct Phone & WhatsApp Contact Surfaces", () => {
  it("renders ContactBand, MobileActionBar, and FloatingWhatsApp without consultation form CTAs", () => {
    render(
      <>
        <ContactBand serviceTitle="GST Services" />
        <MobileActionBar />
        <FloatingWhatsApp />
      </>
    );

    expect(screen.queryByRole("link", { name: /request a consultation/i })).not.toBeInTheDocument();

    const phoneLinks = screen.getAllByRole("link", { name: new RegExp("\\+91 81235 12929") });
    expect(phoneLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of phoneLinks) {
      expect(link).toHaveAttribute("href", SITE_CONFIG.phone.href);
    }

    const serviceWaLink = screen
      .getAllByRole("link", { name: /whatsapp/i })
      .find((el) => el.getAttribute("href")?.includes("GST%20Services"));
    expect(serviceWaLink).toBeDefined();
  });
});
