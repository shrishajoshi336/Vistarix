import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/forms/ContactForm";

describe("ContactForm", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("preselects the service when initialService is provided", () => {
    render(<ContactForm initialService="professional-tax" />);
    const select = screen.getByLabelText(/service required/i) as HTMLSelectElement;
    expect(select.value).toBe("professional-tax");
  });

  it("shows accessible validation errors when submitted empty", async () => {
    render(<ContactForm />);
    fireEvent.click(screen.getByRole("button", { name: /send consultation request/i }));

    expect(await screen.findByText(/please enter your full name/i)).toBeInTheDocument();
    expect(screen.getByText(/please confirm consent to our privacy policy/i)).toBeInTheDocument();
  });

  it("submits valid data and displays next-steps confirmation", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ id: "enq-123", status: "new" }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<ContactForm initialService="gst-services" />);
    fireEvent.change(screen.getByLabelText(/^name/i), { target: { value: "Karthik Hegde" } });
    fireEvent.change(screen.getByLabelText(/^phone/i), { target: { value: "+91 81235 12929" } });
    fireEvent.change(screen.getByLabelText(/^email/i), {
      target: { value: "karthik@example.in" },
    });
    fireEvent.change(screen.getByLabelText(/^message/i), {
      target: { value: "Looking for monthly GST reconciliation and bookkeeping support." },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: /send consultation request/i }));

    await waitFor(() => {
      expect(screen.getByText(/your enquiry has been recorded/i)).toBeInTheDocument();
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("preserves entered text and offers phone fallback when request fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({
          error: { code: "SERVER_ERROR", message: "Service temporarily unavailable." },
        }),
      })
    );

    render(<ContactForm />);
    const messageInput = screen.getByLabelText(/^message/i) as HTMLTextAreaElement;
    fireEvent.change(screen.getByLabelText(/^name/i), { target: { value: "Meera Nair" } });
    fireEvent.change(screen.getByLabelText(/^phone/i), { target: { value: "8123512929" } });
    fireEvent.change(screen.getByLabelText(/^email/i), {
      target: { value: "meera@example.in" },
    });
    fireEvent.change(messageInput, {
      target: { value: "Need help with quarterly TDS return preparation." },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: /send consultation request/i }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(/service temporarily unavailable/i);
    });
    expect(messageInput.value).toBe("Need help with quarterly TDS return preparation.");
    expect(screen.getByRole("link", { name: /call \+91 81235 12929/i })).toBeInTheDocument();
  });
});
