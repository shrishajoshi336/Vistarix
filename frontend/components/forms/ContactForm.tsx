"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import Script from "next/script";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { RedPenMark } from "@/components/ui/RedPenMark";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppHref, isWhatsAppEnabled, SITE_CONFIG } from "@/lib/site-config";
import {
  type EnquiryFormValues,
  enquirySchema,
  resolveInitialService,
  SERVICE_SELECT_OPTIONS,
} from "@/lib/validation";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

interface ContactFormProps {
  initialService?: string;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting"; slowWake: boolean }
  | { status: "success"; referenceId?: string }
  | { status: "error"; message: string };

export function ContactForm({ initialService }: ContactFormProps) {
  const formId = useId();
  const statusRef = useRef<HTMLDivElement>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const [turnstileWidgetId, setTurnstileWidgetId] = useState<string | null>(null);

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";
  const [turnstileToken, setTurnstileToken] = useState<string>(
    turnstileSiteKey ? "" : "dev-bypass"
  );
  const [turnstileReady, setTurnstileReady] = useState(!turnstileSiteKey);
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [messageLength, setMessageLength] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      email: "",
      service: resolveInitialService(initialService),
      message: "",
      consent: false,
      website: "",
    },
  });

  const renderTurnstileWidget = useCallback(() => {
    if (!turnstileSiteKey || !turnstileContainerRef.current || !window.turnstile) {
      return;
    }
    if (turnstileWidgetId !== null) {
      return;
    }
    const id = window.turnstile.render(turnstileContainerRef.current, {
      sitekey: turnstileSiteKey,
      theme: "light",
      callback: (token: string) => setTurnstileToken(token),
      "expired-callback": () => setTurnstileToken(""),
      "error-callback": () => setTurnstileToken(""),
    });
    setTurnstileWidgetId(id);
    setTurnstileReady(true);
  }, [turnstileSiteKey, turnstileWidgetId]);

  useEffect(() => {
    if (turnstileSiteKey && window.turnstile) {
      renderTurnstileWidget();
    }
  }, [turnstileSiteKey, renderTurnstileWidget]);

  useEffect(() => {
    return () => {
      if (turnstileWidgetId && window.turnstile) {
        window.turnstile.remove(turnstileWidgetId);
      }
    };
  }, [turnstileWidgetId]);

  useEffect(() => {
    if (submitState.status === "success" || submitState.status === "error") {
      statusRef.current?.focus();
    }
  }, [submitState.status]);

  const onInvalid = () => {
    const fieldOrder: Array<keyof EnquiryFormValues> = [
      "name",
      "company",
      "phone",
      "email",
      "service",
      "message",
      "consent",
    ];
    for (const key of fieldOrder) {
      if (errors[key]) {
        setFocus(key);
        break;
      }
    }
  };

  const onSubmit = async (values: EnquiryFormValues) => {
    if (turnstileSiteKey && !turnstileToken) {
      setSubmitState({
        status: "error",
        message: "Please complete the verification check above before submitting your enquiry.",
      });
      return;
    }

    setSubmitState({ status: "submitting", slowWake: false });
    const slowTimer = window.setTimeout(() => {
      setSubmitState((prev) =>
        prev.status === "submitting" ? { status: "submitting", slowWake: true } : prev
      );
    }, 4000);

    try {
      const response = await fetch("/api/v1/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(35000),
        body: JSON.stringify({
          name: values.name,
          company: values.company || undefined,
          phone: values.phone,
          email: values.email,
          service: values.service,
          message: values.message,
          consent: values.consent,
          website: values.website || "",
          turnstile_token: turnstileSiteKey ? turnstileToken : "dev-bypass",
        }),
      });

      if (!response.ok) {
        let serverMessage =
          "We could not submit your enquiry right now. Please try again or reach us directly by phone or WhatsApp.";
        try {
          const payload = (await response.json()) as {
            error?: { message?: string };
          };
          if (payload.error?.message) {
            serverMessage = payload.error.message;
          }
        } catch {
          // Ignore malformed JSON from proxy
        }
        setSubmitState({ status: "error", message: serverMessage });
        if (turnstileSiteKey && window.turnstile && turnstileWidgetId) {
          window.turnstile.reset(turnstileWidgetId);
          setTurnstileToken("");
        }
        return;
      }

      const data = (await response.json()) as { id?: string };
      trackEvent("enquiry_submitted", { service: values.service });
      setSubmitState({ status: "success", referenceId: data.id });
      reset({
        name: "",
        company: "",
        phone: "",
        email: "",
        service: values.service,
        message: "",
        consent: false,
        website: "",
      });
      setMessageLength(0);
      if (turnstileSiteKey && window.turnstile && turnstileWidgetId) {
        window.turnstile.reset(turnstileWidgetId);
        setTurnstileToken("");
      }
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Connection timed out or failed while sending your enquiry. Your message has been kept below—please retry or contact us directly.",
      });
    } finally {
      window.clearTimeout(slowTimer);
    }
  };

  const inputBase =
    "mt-1.5 block w-full rounded-[2px] border border-rule bg-ivory px-3.5 py-2.5 text-[1rem] text-ink placeholder:text-ink-soft/70 focus:border-ink focus:outline-none";

  return (
    <div className="border border-rule bg-ivory-raised p-6 sm:p-8">
      {turnstileSiteKey ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={renderTurnstileWidget}
        />
      ) : null}

      <div className="mb-6 border-b border-rule pb-4">
        <p className="font-label text-xs uppercase text-ink-soft">Consultation Enquiry Form</p>
        <h2 className="font-display mt-2 text-2xl font-medium text-ink">Request a consultation</h2>
        <p className="mt-1.5 text-sm text-ink-soft">
          Fields marked with <span aria-hidden="true">*</span>
          <span className="sr-only">an asterisk</span> are required.
        </p>
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="focus:outline-none">
        {submitState.status === "success" ? (
          <div role="status" className="mb-6 border border-ink bg-ivory p-5">
            <div className="flex items-center gap-2.5">
              <RedPenMark variant="tick" immediate />
              <p className="font-display text-lg font-medium text-ink">
                Thank you — your enquiry has been recorded.
              </p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              What happens next: our team in Bengaluru will review your requirements and contact you
              via phone or email during office hours ({SITE_CONFIG.officeHours.hoursOnly}) to
              confirm the next steps and written scope.
            </p>
            {submitState.referenceId ? (
              <p className="font-label mt-3 text-xs text-ink-soft">
                Reference ID: {submitState.referenceId}
              </p>
            ) : null}
          </div>
        ) : null}

        {submitState.status === "error" ? (
          <div
            role="alert"
            className="mb-6 border border-rule border-l-4 border-l-red-pen bg-ivory p-5"
          >
            <p className="text-sm font-semibold text-ink">Error: {submitState.message}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                href={SITE_CONFIG.phone.href}
                variant="secondary"
                className="text-xs"
                onClick={() => trackEvent("phone_click", { location: "form_fallback" })}
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call {SITE_CONFIG.phone.display}</span>
              </Button>
              {isWhatsAppEnabled() ? (
                <Button
                  href={getWhatsAppHref()}
                  external
                  variant="secondary"
                  className="text-xs"
                  onClick={() => trackEvent("whatsapp_click", { location: "form_fallback" })}
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </Button>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>

      <form noValidate onSubmit={handleSubmit(onSubmit, onInvalid)} className="space-y-5">
        {/* Honeypot field: hidden from human visitors */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor={`${formId}-website`}>Website (leave blank)</label>
          <input
            id={`${formId}-website`}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${formId}-name`} className="block text-sm font-medium text-ink">
              Name <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${formId}-name`}
              type="text"
              autoComplete="name"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${formId}-name-error` : undefined}
              className={`${inputBase} ${errors.name ? "border-l-4 border-l-red-pen" : ""}`}
              {...register("name")}
            />
            {errors.name ? (
              <p id={`${formId}-name-error`} className="mt-1.5 text-xs font-medium text-ink">
                Error: {errors.name.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={`${formId}-company`} className="block text-sm font-medium text-ink">
              Company name <span className="text-xs font-normal text-ink-soft">(optional)</span>
            </label>
            <input
              id={`${formId}-company`}
              type="text"
              autoComplete="organization"
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? `${formId}-company-error` : undefined}
              className={inputBase}
              {...register("company")}
            />
            {errors.company ? (
              <p id={`${formId}-company-error`} className="mt-1.5 text-xs font-medium text-ink">
                Error: {errors.company.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${formId}-phone`} className="block text-sm font-medium text-ink">
              Phone <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${formId}-phone`}
              type="tel"
              autoComplete="tel"
              placeholder="+91 98XXX XXXXX"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
              className={`${inputBase} ${errors.phone ? "border-l-4 border-l-red-pen" : ""}`}
              {...register("phone")}
            />
            {errors.phone ? (
              <p id={`${formId}-phone-error`} className="mt-1.5 text-xs font-medium text-ink">
                Error: {errors.phone.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={`${formId}-email`} className="block text-sm font-medium text-ink">
              Email <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${formId}-email`}
              type="email"
              autoComplete="email"
              placeholder="name@company.in"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${formId}-email-error` : undefined}
              className={`${inputBase} ${errors.email ? "border-l-4 border-l-red-pen" : ""}`}
              {...register("email")}
            />
            {errors.email ? (
              <p id={`${formId}-email-error`} className="mt-1.5 text-xs font-medium text-ink">
                Error: {errors.email.message}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor={`${formId}-service`} className="block text-sm font-medium text-ink">
            Service required <span aria-hidden="true">*</span>
          </label>
          <select
            id={`${formId}-service`}
            required
            aria-required="true"
            defaultValue={resolveInitialService(initialService)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? `${formId}-service-error` : undefined}
            className={`${inputBase} ${errors.service ? "border-l-4 border-l-red-pen" : ""}`}
            {...register("service")}
          >
            {SERVICE_SELECT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p id={`${formId}-service-error`} className="mt-1.5 text-xs font-medium text-ink">
              Error: {errors.service.message}
            </p>
          ) : null}
        </div>

        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor={`${formId}-message`} className="block text-sm font-medium text-ink">
              Message <span aria-hidden="true">*</span>
            </label>
            <span className="font-label text-[0.7rem] text-ink-soft">{messageLength}/1500</span>
          </div>
          <textarea
            id={`${formId}-message`}
            rows={4}
            required
            aria-required="true"
            placeholder="Briefly describe your business type and what support you are looking for."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${formId}-message-error` : undefined}
            className={`${inputBase} resize-y ${errors.message ? "border-l-4 border-l-red-pen" : ""}`}
            {...register("message", {
              onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) =>
                setMessageLength(event.target.value.length),
            })}
          />
          {errors.message ? (
            <p id={`${formId}-message-error`} className="mt-1.5 text-xs font-medium text-ink">
              Error: {errors.message.message}
            </p>
          ) : null}
        </div>

        <div className="border-t border-rule pt-4">
          <div className="flex items-start gap-3">
            <input
              id={`${formId}-consent`}
              type="checkbox"
              aria-required="true"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? `${formId}-consent-error` : undefined}
              className="mt-1 h-5 w-5 shrink-0 rounded-[2px] border border-ink accent-ink cursor-pointer"
              {...register("consent")}
            />
            <label htmlFor={`${formId}-consent`} className="text-sm leading-relaxed text-ink-soft">
              I consent to {SITE_CONFIG.name} collecting and processing these details to respond to
              my consultation enquiry, in accordance with the{" "}
              <Link
                href="/privacy-policy"
                className="border-b border-brass font-medium text-ink hover:text-ink-soft"
              >
                Privacy Policy
              </Link>
              . <span aria-hidden="true">*</span>
            </label>
          </div>
          {errors.consent ? (
            <p id={`${formId}-consent-error`} className="mt-1.5 text-xs font-medium text-ink">
              Error: {errors.consent.message}
            </p>
          ) : null}
        </div>

        {turnstileSiteKey ? (
          <div>
            <div ref={turnstileContainerRef} />
            {!turnstileReady ? (
              <p className="font-label mt-1 text-xs text-ink-soft">Loading verification check…</p>
            ) : null}
          </div>
        ) : (
          <p className="font-label text-[0.7rem] text-ink-soft">
            Verification: test-mode bot protection active.
          </p>
        )}

        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            disabled={submitState.status === "submitting"}
            className="w-full justify-center sm:w-auto"
          >
            {submitState.status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending enquiry…</span>
              </>
            ) : (
              <span>Send consultation request</span>
            )}
          </Button>
          {submitState.status === "submitting" && submitState.slowWake ? (
            <p role="status" className="mt-3 text-xs text-ink-soft">
              Still sending — our backend service may take a few extra seconds to respond on a cold
              start. Please wait.
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}
