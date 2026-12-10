import { expect, test } from "@playwright/test";

// Minimal valid 1x1 PNG buffer for cover image upload E2E check
const SAMPLE_PNG_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

const SAMPLE_PDF_BYTES = Buffer.from(
  "%PDF-1.4\n1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj\n" +
    "2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj\n" +
    "3 0 obj<< /Type /Page /Parent 2 0 R >>endobj\n%%EOF\n"
);

test.describe("Vistarix End-to-End Verification", () => {
  test("responsive viewports have zero horizontal overflow and keyboard focus works", async ({
    page,
  }) => {
    const viewports = [
      { width: 360, height: 800 },
      { width: 768, height: 1024 },
      { width: 1024, height: 768 },
      { width: 1440, height: 900 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      await page.goto("/");
      await expect(
        page.getByRole("heading", { level: 1, name: /simplifying finance/i })
      ).toBeVisible();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow, `Horizontal overflow detected at ${vp.width}px`).toBe(false);
    }

    // Keyboard tab reaches skip link and interactive ledger controls
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: /skip to main content/i })).toBeFocused();
  });

  test("phone and WhatsApp direct contact CTAs work across public and contact pages without any consultation form", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Google tag GTM-T7V4Z8FZ is installed once inside <head> with dataLayer and gtag initialised
    await expect(
      page.locator('head script[src="https://www.googletagmanager.com/gtm.js?id=GTM-T7V4Z8FZ"]')
    ).toHaveCount(1);
    const hasGoogleTag = await page.evaluate(() => {
      const w = window as unknown as { gtag?: unknown; dataLayer?: unknown[] };
      return typeof w.gtag === "function" && Array.isArray(w.dataLayer) && w.dataLayer.length >= 1;
    });
    expect(hasGoogleTag).toBe(true);

    // Header & Hero expose phone number and WhatsApp directly; no consultation form CTA exists
    await expect(page.getByRole("link", { name: /request a consultation/i })).toHaveCount(0);
    await expect(
      page.locator("header").getByRole("link", { name: /\+91 81235 12929/ })
    ).toHaveAttribute("href", "tel:+918123512929");
    await expect(page.locator("header").getByRole("link", { name: /whatsapp/i })).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/918123512929/
    );

    // Service detail shares prefilled WhatsApp & call buttons
    await page.goto("/services/gst-services");
    await expect(page.getByRole("heading", { level: 1, name: "GST Services" })).toBeVisible();
    await expect(page.getByRole("link", { name: /whatsapp about this service/i })).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/918123512929.*GST%20Services/
    );

    // Contact page shows phone, WhatsApp, and office address directly without any web form
    await page.goto("/contact");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("main form")).toHaveCount(0);
    await expect(
      page.locator("main").getByRole("link", { name: /call \+91 81235 12929/i })
    ).toHaveAttribute("href", "tel:+918123512929");
    await expect(
      page.locator("main").getByRole("link", { name: /message on whatsapp/i })
    ).toHaveAttribute("href", /https:\/\/wa\.me\/918123512929/);

    // Mobile viewport exposes the floating WhatsApp action plus Call and WhatsApp inside the menu drawer
    await page.setViewportSize({ width: 360, height: 800 });
    const floatingWhatsApp = page.getByRole("link", {
      name: /message vistarix consulting services on whatsapp/i,
    });
    await expect(floatingWhatsApp).toBeVisible();
    await expect(floatingWhatsApp).toHaveAttribute("href", /https:\/\/wa\.me\/918123512929/);

    await page.getByRole("button", { name: /open navigation menu/i }).click();
    const mobileMenu = page.getByRole("dialog", { name: "Site navigation" });
    await expect(mobileMenu.getByRole("link", { name: /call \+91 81235 12929/i })).toHaveAttribute(
      "href",
      "tel:+918123512929"
    );
    await expect(mobileMenu.getByRole("link", { name: /message on whatsapp/i })).toHaveAttribute(
      "href",
      /https:\/\/wa\.me\/918123512929/
    );
    await expect(mobileMenu.getByRole("link", { name: /enquire|consultation/i })).toHaveCount(0);
  });

  test("admin login, create/publish/unpublish post, sitemap/RSS sync, and PDF upload/delete", async ({
    page,
    request,
  }) => {
    // 1. Logged out visit to /admin redirects to /admin/login with noindex
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);
    const robotsMeta = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robotsMeta).toContain("noindex");

    // Verify robots.txt blocks /admin
    const robotsTxt = await (await request.get("/robots.txt")).text();
    expect(robotsTxt).toContain("Disallow: /admin");

    // 2. Sign in
    await page.getByLabel(/email address/i).fill("e2e-admin@vistarix.example");
    await page.getByLabel(/password/i).fill("E2eStrongPassword#2026");
    await page.getByRole("button", { name: /sign in/i }).click();
    await expect(page).toHaveURL(/\/admin$/);

    // 3. Create post with cover image + alt text and publish
    await page.getByRole("link", { name: /write a new post/i }).click();
    await expect(page).toHaveURL(/\/admin\/posts\/new/);

    await page.getByLabel(/^title/i).fill("E2E Ledger Reconciliation Guide");
    await page.getByLabel(/category/i).fill("Accounting");

    const coverFileInput = page.locator('aside input[type="file"]');
    await coverFileInput.setInputFiles({
      name: "cover.png",
      mimeType: "image/png",
      buffer: Buffer.from(SAMPLE_PNG_BASE64, "base64"),
    });
    await expect(page.getByText(/cover image uploaded/i)).toBeVisible();
    await page.getByLabel(/cover image alt text/i).fill("Minimal ledger desk sample");

    const editorArea = page.locator(".ProseMirror");
    await editorArea.click();
    await editorArea.fill("Monthly bank reconciliation keeps cash records consistent.");

    await page.getByRole("button", { name: /^publish$/i }).click();
    await expect(page.getByText(/post published/i)).toBeVisible();

    // 4. Verify live on /blog, /blog/[slug], /sitemap.xml, and /blog/rss.xml
    await page.goto("/blog");
    await expect(page.getByRole("link", { name: "E2E Ledger Reconciliation Guide" })).toBeVisible();

    await page.getByRole("link", { name: "E2E Ledger Reconciliation Guide" }).click();
    await expect(
      page.getByRole("heading", { level: 1, name: "E2E Ledger Reconciliation Guide" })
    ).toBeVisible();

    const sitemapXml = await (await request.get("/sitemap.xml")).text();
    expect(sitemapXml).toContain("/blog/e2e-ledger-reconciliation-guide");

    const rssXml = await (await request.get("/blog/rss.xml")).text();
    expect(rssXml).toContain("E2E Ledger Reconciliation Guide");

    // 5. Unpublish and verify removed from /blog via live revalidation
    await page.goto("/admin/posts");
    await page
      .getByRole("button", { name: /^unpublish$/i })
      .first()
      .click();
    await expect(page.getByRole("button", { name: /^publish$/i }).first()).toBeVisible();
    await page.goto("/blog");
    await expect(page.getByRole("link", { name: "E2E Ledger Reconciliation Guide" })).toHaveCount(
      0
    );

    // 6. Upload PDF resource, check /resources & footer, then delete
    await page.goto("/admin/documents");
    await page.getByLabel(/^title/i).fill("E2E Checklist PDF");
    await page.getByLabel(/short description/i).fill("Test downloadable checklist.");
    await page.getByLabel(/pdf file/i).setInputFiles({
      name: "checklist.pdf",
      mimeType: "application/pdf",
      buffer: SAMPLE_PDF_BYTES,
    });
    await page.getByRole("button", { name: /upload pdf/i }).click();
    await expect(page.getByText(/pdf resource uploaded/i)).toBeVisible();

    await page.goto("/resources");
    await expect(page.getByRole("heading", { name: "E2E Checklist PDF" })).toBeVisible();
    await expect(page.locator("footer").getByRole("link", { name: "Resources" })).toBeVisible();

    await page.goto("/admin/documents");
    await page
      .getByRole("button", { name: /^delete$/i })
      .first()
      .click();
    await expect(page.getByText(/document deleted/i)).toBeVisible();
  });
});
