import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactBand } from "@/components/sections/ContactBand";
import { DeliverablePreview } from "@/components/sections/DeliverablePreview";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { LedgerIndex } from "@/components/sections/LedgerIndex";
import { MobileActionBar } from "@/components/sections/MobileActionBar";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { FinancialScopeCard } from "@/components/ui/FinancialScopeCard";
import { filterPrivateRoutes } from "@/components/ui/VercelAnalytics";
import { HOME_FAQS } from "@/content/faqs";
import { SERVICES } from "@/content/services";
import { trackEvent } from "@/lib/analytics";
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

describe("DeliverablePreview", () => {
  it("switches deliverable cycles via accessible tabs", () => {
    render(<DeliverablePreview />);
    const gstTab = screen.getByRole("tab", { name: /gst & itc cycle/i });
    expect(gstTab).toHaveAttribute("aria-selected", "false");

    fireEvent.click(gstTab);
    expect(gstTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getAllByText(/GSTR-1 draft & summary/i).length).toBeGreaterThanOrEqual(1);
  });
});

describe("FinancialScopeCard", () => {
  it("switches entity stage tabs and updates matching guide link", () => {
    render(<FinancialScopeCard />);
    const propTab = screen.getByRole("tab", { name: /proprietorship/i });
    fireEvent.click(propTab);
    expect(propTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("link", { name: /view proprietorship guide/i })).toHaveAttribute(
      "href",
      "/who-we-serve#proprietorship-businesses"
    );
  });
});

describe("VercelAnalytics", () => {
  it("excludes private admin/styleguide routes and forwards contact click events", () => {
    expect(
      filterPrivateRoutes({ type: "pageview", url: "https://vistarix.in/admin/login" })
    ).toBeNull();
    expect(
      filterPrivateRoutes({ type: "pageview", url: "https://vistarix.in/_styleguide" })
    ).toBeNull();
    expect(
      filterPrivateRoutes({ type: "pageview", url: "https://vistarix.in/services/gst-services" })
    ).toEqual({ type: "pageview", url: "https://vistarix.in/services/gst-services" });

    const calls: Array<[string, unknown?]> = [];
    const gtagCalls: Array<unknown[]> = [];
    window.va = (event, properties) => {
      calls.push([event, properties]);
    };
    window.gtag = (...args) => {
      gtagCalls.push(args);
    };
    trackEvent("whatsapp_click", { location: "header" });
    expect(calls).toEqual([
      ["event", { name: "whatsapp_click", data: { location: "header" }, options: undefined }],
    ]);
    expect(gtagCalls).toEqual([["event", "whatsapp_click", { location: "header" }]]);
    delete window.va;
    delete window.gtag;
  });
});
