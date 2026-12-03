import type { ReactNode } from "react";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { MobileActionBar } from "@/components/sections/MobileActionBar";
import { AnalyticsDelegate } from "@/components/ui/AnalyticsDelegate";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { hasPublishedDocuments } from "@/lib/api-server";

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const hasDocuments = await hasPublishedDocuments();

  return (
    <div className="flex min-h-screen flex-col pb-14 lg:pb-0">
      <AnalyticsDelegate />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer hasDocuments={hasDocuments} />
      <FloatingWhatsApp />
      <MobileActionBar />
    </div>
  );
}
