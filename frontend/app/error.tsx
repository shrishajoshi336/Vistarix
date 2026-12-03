"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { SITE_CONFIG } from "@/lib/site-config";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log minimal error digest without leaking sensitive data
    console.error("Application error boundary:", error.digest ?? error.message);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col justify-between bg-ivory px-5 py-12 sm:px-8">
      <div className="mx-auto w-full max-w-[1200px]">
        <Logo variant="lockup" tone="light-surface" href="/" />
      </div>

      <main className="mx-auto my-12 w-full max-w-[1200px]">
        <div className="max-w-[68ch] border border-rule bg-ivory-raised p-8 sm:p-12">
          <p className="font-label text-xs uppercase text-ink-soft">500 · Unexpected Error</p>
          <h1 className="font-display mt-3 text-[clamp(1.85rem,1.5rem+1.6vw,2.75rem)] leading-[1.12] font-medium text-ink">
            Something went wrong while loading this page.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Please try reloading the view. If the issue persists, you can contact {SITE_CONFIG.name}{" "}
            directly at{" "}
            <a href={SITE_CONFIG.phone.href} className="border-b border-brass text-ink">
              {SITE_CONFIG.phone.display}
            </a>
            .
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={reset} variant="primary">
              Try again
            </Button>
            <Button href="/" variant="secondary">
              Go to home
            </Button>
            <Button href="/contact" variant="link">
              Contact office
            </Button>
          </div>
        </div>
      </main>

      <div className="mx-auto w-full max-w-[1200px] border-t border-rule pt-6 text-xs text-ink-soft">
        {SITE_CONFIG.name} · {SITE_CONFIG.address.city}
      </div>
    </div>
  );
}
