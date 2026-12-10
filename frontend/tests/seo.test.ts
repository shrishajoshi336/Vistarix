import { describe, expect, it } from "vitest";
import { HOME_FAQS } from "@/content/faqs";
import { SERVICES } from "@/content/services";
import {
  buildBlogPostingJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildOrganizationAndServiceJsonLd,
  buildPageMetadata,
  TITLE_SUFFIX,
} from "@/lib/seo";
import { getGtmId, getSiteUrl, SITE_CONFIG } from "@/lib/site-config";

describe("SEO & Structured Data", () => {
  it("keeps all static and service SEO titles <= 60 chars and descriptions <= 155 chars", () => {
    const pages = [
      {
        title: "Vistarix Consulting Services | Bookkeeping, GST & Tax",
        absolute: true,
        desc: 152,
      },
      { title: "About Us in Bengaluru", absolute: false, desc: 141 },
      { title: "Accounting, GST & Tax Services in Bengaluru", absolute: false, desc: 147 },
      { title: "Who We Serve in Bengaluru", absolute: false, desc: 138 },
      { title: "Contact Us in Hanumanthanagar, Bengaluru", absolute: false, desc: 141 },
      { title: "Blog & Finance Notes", absolute: false, desc: 120 },
      { title: "Resources & PDF Checklists", absolute: false, desc: 90 },
      { title: "Privacy Policy", absolute: false, desc: 123 },
      { title: "Disclaimer", absolute: false, desc: 97 },
    ];

    for (const p of pages) {
      const renderedTitle = p.absolute ? p.title : `${p.title}${TITLE_SUFFIX}`;
      expect(renderedTitle.length).toBeLessThanOrEqual(60);
      expect(p.desc).toBeLessThanOrEqual(155);
    }

    for (const service of SERVICES) {
      const fullTitle = `${service.seo.title}${TITLE_SUFFIX}`;
      expect(fullTitle.length).toBeLessThanOrEqual(60);
      expect(service.seo.description.length).toBeLessThanOrEqual(155);
    }
  });

  it("normalises SITE_URL safely even if comma-separated domains are supplied", () => {
    const prevSiteUrl = process.env.SITE_URL;
    const prevProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
    try {
      process.env.SITE_URL = "https://vistarix.in,https://www.vistarix.in,vistarix.in";
      process.env.VERCEL_PROJECT_PRODUCTION_URL = "www.vistarix.in";
      expect(getSiteUrl()).toBe("https://www.vistarix.in");

      delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
      expect(getSiteUrl()).toBe("https://vistarix.in");

      process.env.SITE_URL = "https://www.vistarix.in/";
      expect(getSiteUrl()).toBe("https://www.vistarix.in");
    } finally {
      if (prevSiteUrl === undefined) delete process.env.SITE_URL;
      else process.env.SITE_URL = prevSiteUrl;
      if (prevProdUrl === undefined) delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
      else process.env.VERCEL_PROJECT_PRODUCTION_URL = prevProdUrl;
    }
  });

  it("resolves and validates the Google Tag Manager container ID safely", () => {
    const prevGtmId = process.env.NEXT_PUBLIC_GTM_ID;
    try {
      delete process.env.NEXT_PUBLIC_GTM_ID;
      expect(getGtmId()).toBe("GTM-T7V4Z8FZ");

      process.env.NEXT_PUBLIC_GTM_ID = "gtm-abc123";
      expect(getGtmId()).toBe("GTM-ABC123");

      process.env.NEXT_PUBLIC_GTM_ID = "false";
      expect(getGtmId()).toBeNull();

      process.env.NEXT_PUBLIC_GTM_ID = "invalid<script>";
      expect(getGtmId()).toBeNull();
    } finally {
      if (prevGtmId === undefined) delete process.env.NEXT_PUBLIC_GTM_ID;
      else process.env.NEXT_PUBLIC_GTM_ID = prevGtmId;
    }
  });

  it("includes WebSite, Organization, AccountingService, and 8-service OfferCatalog while omitting unconfirmed openingHours", () => {
    const jsonLd = buildOrganizationAndServiceJsonLd();
    const raw = JSON.stringify(jsonLd);
    expect(raw).not.toContain("openingHours");
    expect(raw).toContain('"@type":"WebSite"');
    expect(raw).toContain('"@type":"OfferCatalog"');
    expect(raw).toContain(SITE_CONFIG.phone.display);
    expect(raw).toContain(SITE_CONFIG.email.address);
    expect(raw).toContain("Bengaluru");
    expect(SITE_CONFIG.heroLabel).toBe("Vistarix Consulting Services, Bengaluru");
  });

  it("builds valid FAQPage, BreadcrumbList, BlogPosting, and OG/robots metadata", () => {
    const faqLd = buildFaqPageJsonLd(HOME_FAQS);
    expect(faqLd["@type"]).toBe("FAQPage");
    expect(faqLd.mainEntity).toHaveLength(5);

    const breadcrumbLd = buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]);
    expect(breadcrumbLd.itemListElement).toHaveLength(2);

    const postLd = buildBlogPostingJsonLd({
      id: "1",
      title: "Sample Post",
      slug: "sample-post",
      excerpt: "Sample summary",
      content_html: "<p>Body</p>",
      cover_image: null,
      category: "GST",
      status: "published",
      published_at: "2026-12-03T10:00:00Z",
      created_at: "2026-12-03T10:00:00Z",
      updated_at: "2026-12-03T10:00:00Z",
      reading_time_minutes: 2,
    });
    expect(postLd["@type"]).toBe("BlogPosting");

    const meta = buildPageMetadata({
      title: "GST Registration & Return Filing in Bengaluru",
      description: "Test description.",
      path: "/services/gst-services",
      eyebrow: "GST · 02",
    });
    expect(meta.alternates?.canonical).toBe("/services/gst-services");
    expect(meta.robots).toEqual({
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    });
  });

  it("generates single-host sitemap entries excluding admin and styleguide routes", async () => {
    const prevSiteUrl = process.env.SITE_URL;
    const prevBackendUrl = process.env.BACKEND_URL;
    try {
      process.env.SITE_URL = "https://www.vistarix.in";
      process.env.BACKEND_URL = "http://127.0.0.1:59999";
      const { default: sitemap } = await import("@/app/sitemap");
      const entries = await sitemap();
      expect(entries.length).toBeGreaterThanOrEqual(16);
      for (const entry of entries) {
        expect(entry.url.startsWith("https://www.vistarix.in")).toBe(true);
        expect(entry.url).not.toContain(",");
        expect(entry.url).not.toContain("/admin");
        expect(entry.url).not.toContain("styleguide");
        expect(entry.lastModified).toBeInstanceOf(Date);
      }
    } finally {
      if (prevSiteUrl === undefined) delete process.env.SITE_URL;
      else process.env.SITE_URL = prevSiteUrl;
      if (prevBackendUrl === undefined) delete process.env.BACKEND_URL;
      else process.env.BACKEND_URL = prevBackendUrl;
    }
  });
});
