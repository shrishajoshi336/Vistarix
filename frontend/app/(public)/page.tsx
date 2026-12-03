import Link from "next/link";
import { LedgerIndex } from "@/components/sections/LedgerIndex";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/content/services";
import { SITE_CONFIG } from "@/lib/site-config";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
      <SectionHeading
        as="h1"
        immediate
        eyebrow={SITE_CONFIG.heroLabel}
        title={SITE_CONFIG.secondaryLine}
        description={SITE_CONFIG.tagline}
      />
      <div className="mt-8">
        <Link href="/services" className="border-b border-brass text-sm font-medium text-ink">
          Explore our services
        </Link>
      </div>
      <div className="mt-12">
        <LedgerIndex services={SERVICES} />
      </div>
    </div>
  );
}
