import type { Metadata } from "next";
import { Download, MessageCircle, Phone } from "lucide-react";
import { ContactBand } from "@/components/sections/ContactBand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { DoubleUnderline } from "@/components/ui/DoubleUnderline";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublicDocuments } from "@/lib/api-server";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { getWhatsAppHref, isWhatsAppEnabled, SITE_CONFIG } from "@/lib/site-config";

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: "Resources & PDF Checklists",
  description:
    "Downloadable PDF checklists and guides from Vistarix Consulting Services in Bengaluru.",
  path: "/resources",
  eyebrow: "RESOURCES · PDF",
});

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export default async function ResourcesPage() {
  const documents = await getPublicDocuments();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ])}
      />
      <section className="mx-auto max-w-[1200px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Resources" }]} />

        <SectionHeading
          as="h1"
          immediate
          eyebrow="RESOURCES · PDF GUIDES"
          title={
            <>
              Downloadable <DoubleUnderline immediate>checklists &amp; guides</DoubleUnderline>
            </>
          }
          description="Reference PDFs and preparation checklists published by our team."
          className="mb-12"
        />

        {documents.length === 0 ? (
          <div className="border border-rule bg-ivory-raised p-8 sm:p-12">
            <p className="font-label text-xs uppercase text-ink-soft">No resources uploaded yet</p>
            <h2 className="font-display mt-3 text-2xl font-medium text-ink">
              Reference guides will appear here once published.
            </h2>
            <p className="measure mt-3 text-base leading-relaxed text-ink-soft">
              You can review typical document lists directly inside each of our eight service pages
              or call and message our team directly.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/services" variant="primary">
                Explore our services
              </Button>
              <Button
                href={SITE_CONFIG.phone.href}
                variant="secondary"
                data-analytics-event="phone_click"
                data-analytics-location="resources_empty"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {SITE_CONFIG.phone.display}</span>
              </Button>
              {isWhatsAppEnabled() ? (
                <Button
                  href={getWhatsAppHref()}
                  external
                  variant="secondary"
                  data-analytics-event="whatsapp_click"
                  data-analytics-location="resources_empty"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </Button>
              ) : null}
            </div>
          </div>
        ) : (
          <ul className="divide-y divide-rule border-y border-rule bg-ivory-raised">
            {documents.map((doc, idx) => (
              <li
                key={doc.id}
                className="grid grid-cols-1 items-center gap-4 px-5 py-6 sm:grid-cols-12 sm:px-6"
              >
                <div className="sm:col-span-8">
                  <p className="font-label text-xs uppercase text-ink-soft">
                    PDF · {String(idx + 1).padStart(2, "0")} · {formatFileSize(doc.file_size_bytes)}
                  </p>
                  <h2 className="font-display mt-1.5 text-xl font-medium text-ink sm:text-2xl">
                    {doc.title}
                  </h2>
                  {doc.description ? (
                    <p className="measure mt-2 text-sm leading-relaxed text-ink-soft">
                      {doc.description}
                    </p>
                  ) : null}
                </div>
                <div className="flex sm:col-span-4 sm:justify-end">
                  <a
                    href={doc.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-ink bg-ink px-4 py-2 text-sm font-medium text-ivory transition-colors hover:bg-ink-soft hover:border-ink-soft"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <ContactBand />
    </>
  );
}
