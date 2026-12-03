import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/sections/Footer";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Header } from "@/components/sections/Header";
import { LedgerIndex } from "@/components/sections/LedgerIndex";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { DoubleUnderline } from "@/components/ui/DoubleUnderline";
import { Logo } from "@/components/ui/Logo";
import { RedPenMark } from "@/components/ui/RedPenMark";
import { HairlineRule } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOW_WE_WORK_STEPS } from "@/content/about";
import { HOME_FAQS } from "@/content/faqs";
import { SERVICES } from "@/content/services";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ledger & Red Pen Styleguide",
  robots: { index: false, follow: false },
};

const SWATCHES = [
  { name: "Ivory (Background)", token: "--ivory", hex: "#FAF6EA", bg: "bg-ivory text-ink" },
  {
    name: "Ivory Raised (Cards/Inputs)",
    token: "--ivory-raised",
    hex: "#FFFCF2",
    bg: "bg-ivory-raised text-ink",
  },
  {
    name: "Ivory Deep (Alt Sections)",
    token: "--ivory-deep",
    hex: "#EFE8D6",
    bg: "bg-ivory-deep text-ink",
  },
  { name: "Rule (Hairlines)", token: "--rule", hex: "#D9D0BB", bg: "bg-rule text-ink" },
  { name: "Ink (Text/Buttons/Dark)", token: "--ink", hex: "#0F1C36", bg: "bg-ink text-ivory" },
  {
    name: "Ink Soft (Secondary)",
    token: "--ink-soft",
    hex: "#4B5568",
    bg: "bg-ink-soft text-ivory",
  },
  { name: "Brass (Lines Only)", token: "--brass", hex: "#B08A3E", bg: "bg-brass text-ivory" },
  { name: "Red Pen (Marks Only)", token: "--red-pen", hex: "#B5412C", bg: "bg-red-pen text-ivory" },
];

export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_STYLEGUIDE !== "true") {
    notFound();
  }

  return (
    <div className="min-h-screen bg-ivory">
      <Header />
      <main className="mx-auto max-w-[1200px] space-y-16 px-5 py-12 sm:px-8">
        <div>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Styleguide" }]} />
          <SectionHeading
            as="h1"
            immediate
            eyebrow="DESIGN SYSTEM · NON-PRODUCTION"
            title={
              <>
                Ledger &amp; <DoubleUnderline immediate>Red Pen</DoubleUnderline>
              </>
            }
            description="Reference sheet for Vistarix Consulting Services colour tokens, Fraunces / Instrument Sans / IBM Plex Mono typography, signature ledger marks, and interactive primitives."
          />
        </div>

        <section aria-labelledby="sg-colours">
          <h2 id="sg-colours" className="font-display mb-6 text-2xl font-medium">
            01. Colour Tokens
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SWATCHES.map((swatch) => (
              <div key={swatch.token} className="border border-rule bg-ivory-raised p-4">
                <div className={`h-16 border border-rule ${swatch.bg}`} />
                <p className="mt-3 text-sm font-medium text-ink">{swatch.name}</p>
                <p className="font-label mt-1 text-xs text-ink-soft">
                  {swatch.token} · {swatch.hex}
                </p>
              </div>
            ))}
          </div>
        </section>

        <HairlineRule />

        <section aria-labelledby="sg-marks" className="space-y-6">
          <h2 id="sg-marks" className="font-display text-2xl font-medium">
            02. Signature Marks &amp; Buttons
          </h2>
          <div className="flex flex-wrap items-center gap-8 border border-rule bg-ivory-raised p-6">
            <div className="flex items-center gap-2">
              <RedPenMark variant="dash" immediate />
              <span className="font-label text-xs uppercase text-ink-soft">Red-pen dash</span>
            </div>
            <div className="flex items-center gap-2">
              <RedPenMark variant="tick" immediate />
              <span className="font-label text-xs uppercase text-ink-soft">Red-pen tick</span>
            </div>
            <div className="flex items-center gap-2">
              <RedPenMark variant="circle" immediate />
              <span className="font-label text-xs uppercase text-ink-soft">Red-pen circle</span>
            </div>
            <div className="flex items-center gap-2">
              <RedPenMark variant="underline" immediate />
              <span className="font-label text-xs uppercase text-ink-soft">Red-pen underline</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary">Primary Action</Button>
            <Button variant="secondary">Secondary Outline</Button>
            <Button variant="link" href="/services">
              Double-rule link
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-rule bg-ivory-raised p-6">
              <p className="font-label mb-3 text-xs uppercase text-ink-soft">
                Light surface lockup
              </p>
              <Logo variant="lockup" tone="light-surface" />
            </div>
            <div className="bg-ink p-6">
              <p className="font-label mb-3 text-xs uppercase text-ivory-deep">
                Dark surface wordmark
              </p>
              <Logo variant="wordmark" tone="dark-surface" />
            </div>
          </div>
        </section>

        <HairlineRule />

        <section aria-labelledby="sg-ledger">
          <h2 id="sg-ledger" className="font-display mb-6 text-2xl font-medium">
            03. Ledger Index (Services 01–02 Sample)
          </h2>
          <LedgerIndex
            services={SERVICES.slice(0, 2)}
            defaultExpandedSlug="accounting-bookkeeping"
          />
        </section>

        <section aria-labelledby="sg-steps">
          <h2 id="sg-steps" className="font-display mb-6 text-2xl font-medium">
            04. Process Steps
          </h2>
          <ProcessSteps steps={HOW_WE_WORK_STEPS} />
        </section>

        <section aria-labelledby="sg-faqs">
          <h2 id="sg-faqs" className="font-display mb-6 text-2xl font-medium">
            05. Accessible Accordion
          </h2>
          <FaqAccordion items={HOME_FAQS.slice(0, 2)} />
        </section>
      </main>
      <Footer hasDocuments={false} />
    </div>
  );
}
