import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { LedgerIndex } from "@/components/sections/LedgerIndex";
import { HOME_FAQS } from "@/content/faqs";
import { SERVICES } from "@/content/services";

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
  it("renders all eight services and expands inclusions in place", () => {
    render(<LedgerIndex services={SERVICES} />);
    for (const service of SERVICES) {
      expect(screen.getByText(service.title)).toBeInTheDocument();
    }

    const toggles = screen.getAllByRole("button", { name: /view inclusions/i });
    expect(toggles).toHaveLength(8);

    fireEvent.click(toggles[0]!);
    expect(screen.getByText("Bank Reconciliation Statements (BRS)")).toBeInTheDocument();
  });
});
