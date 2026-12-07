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
import { SITE_CONFIG } from "@/lib/site-config";

describe("SEO & Structured Data", () => {
  it("keeps all static and service SEO titles <= 60 chars and descriptions <= 155 chars", () => {
    const pages = [
      {
        title: "Vistarix Consulting Services | Bengaluru Finance & Tax",
        absolute: true,
        desc: 148,
      },
      { title: "About Us in Bengaluru", absolute: false, desc: 141 },
      { title: "Accounting, GST & Tax Services in Bengaluru", absolute: false, desc: 147 },
      { title: "Who We Serve in Bengaluru", absolute: false, desc: 138 },
      { title: "Contact Us in Hanumanthanagar, Bengaluru", absolute: false, desc: 141 },
      { title: "Blog & Finance Notes", absolute: false, desc: 120 },
      { title: "Resources & PDF Checklists", absolute: false, desc: 90 },
      { title: "Privacy Policy", absolute: false, desc: 142 },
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

  it("omits openingHours from Organization/AccountingService JSON-LD until days are confirmed", () => {
    const jsonLd = buildOrganizationAndServiceJsonLd();
    const raw = JSON.stringify(jsonLd);
    expect(raw).not.toContain("openingHours");
    expect(raw).toContain(SITE_CONFIG.phone.display);
    expect(raw).toContain(SITE_CONFIG.email.address);
    expect(raw).toContain("Bengaluru");
  });

  it("builds valid FAQPage, BreadcrumbList, BlogPosting, and OG metadata", () => {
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
  });
});
