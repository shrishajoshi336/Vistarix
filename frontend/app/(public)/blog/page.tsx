import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ContactBand } from "@/components/sections/ContactBand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { HeroChoreography, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublishedPosts } from "@/lib/api-server";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { getWhatsAppHref, isWhatsAppEnabled, SITE_CONFIG } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog & Finance Notes",
  description:
    "Practical notes on bookkeeping, GST, TDS, payroll, and compliance from Vistarix Consulting Services in Bengaluru.",
  path: "/blog",
  eyebrow: "BLOG · VCS",
});

const DEFAULT_CATEGORIES = [
  "Accounting",
  "GST",
  "TDS",
  "Income Tax",
  "Payroll",
  "MIS",
  "Registrations",
];

function formatDate(iso: string | null): string {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string }>;
}) {
  const params = await searchParams;
  const page = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);
  const activeCategory = params.category?.trim() || "";

  const postsResult = await getPublishedPosts({
    page,
    limit: 9,
    category: activeCategory || undefined,
  });

  const categories = Array.from(
    new Set([...DEFAULT_CATEGORIES, ...postsResult.items.map((p) => p.category)])
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <section className="mx-auto max-w-[1240px] px-4 pt-6 pb-16 sm:px-8 sm:pb-24">
        <div className="mb-4">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
        </div>

        <HeroChoreography>
          <div
            data-gsap="hero-title"
            className="relative mb-8 flex flex-col justify-between gap-6 overflow-hidden rounded-[24px] bg-ink px-6 py-8 text-ivory shadow-lg sm:px-10 sm:py-10 lg:flex-row lg:items-end"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(216,177,90,0.2),transparent_50%)]"
            />
            <div className="relative z-10">
              <SectionHeading
                as="h1"
                tone="ink"
                immediate
                title="Practical notes on finance & compliance"
                description="Brief articles, procedural checklists, and timely notes prepared by Vistarix Consulting Services."
              />
            </div>
            <Link
              href="/blog/rss.xml"
              className="font-label relative z-10 inline-flex min-h-[44px] shrink-0 items-center rounded-full border border-ivory/25 bg-ivory/15 px-4 text-xs text-ivory transition-colors hover:bg-ivory/25"
            >
              RSS feed
            </Link>
          </div>

          {/* Category Filter Bar */}
          <nav
            data-gsap="hero-copy"
            aria-label="Filter articles by category"
            className="mb-10 border-y border-rule py-3"
          >
            <ul className="flex flex-wrap gap-2">
              <li>
                <Link
                  href="/blog"
                  aria-current={!activeCategory ? "page" : undefined}
                  className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-sm font-medium transition-colors ${
                    !activeCategory
                      ? "border-ink bg-ink text-ivory-raised"
                      : "border-border-control bg-ivory-raised text-ink hover:border-ink"
                  }`}
                >
                  All topics
                </Link>
              </li>
              {categories.map((cat) => {
                const isSelected = activeCategory.toLowerCase() === cat.toLowerCase();
                return (
                  <li key={cat}>
                    <Link
                      href={`/blog?category=${encodeURIComponent(cat)}`}
                      aria-current={isSelected ? "page" : undefined}
                      className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-sm font-medium transition-colors ${
                        isSelected
                          ? "border-ink bg-ink text-ivory-raised"
                          : "border-border-control bg-ivory-raised text-ink hover:border-ink"
                      }`}
                    >
                      {cat}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </HeroChoreography>

        {postsResult.items.length === 0 ? (
          <Reveal className="card-elevated rounded-2xl border border-rule bg-ivory-raised p-8 sm:p-12">
            <p className="font-label text-xs text-ink-soft">No articles published yet</p>
            <h2 className="font-display mt-3 text-2xl font-medium text-ink sm:text-3xl">
              {activeCategory
                ? `No published notes under “${activeCategory}” yet.`
                : "New notes and compliance updates will appear here soon."}
            </h2>
            <p className="measure mt-3 text-base leading-relaxed text-ink-soft">
              In the meantime, explore our eight evergreen consulting services or contact our
              Bengaluru team by phone or WhatsApp with your accounting, GST, TDS, or payroll
              questions.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {activeCategory ? (
                <Button href="/blog" variant="secondary">
                  View all topics
                </Button>
              ) : null}
              <Button href="/services" variant="primary">
                Explore our services
              </Button>
              <Button
                href={SITE_CONFIG.phone.href}
                variant="secondary"
                data-analytics-event="phone_click"
                data-analytics-location="blog_empty"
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
                  data-analytics-location="blog_empty"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </Button>
              ) : null}
            </div>
          </Reveal>
        ) : (
          <>
            <div className="divide-y divide-rule border-y border-rule">
              {postsResult.items.map((post) => (
                <article
                  key={post.id}
                  className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-center"
                >
                  {post.cover_image ? (
                    <div className="lg:col-span-3">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="block overflow-hidden border border-rule bg-ivory-deep"
                      >
                        <Image
                          src={post.cover_image.url}
                          alt={post.cover_image.alt}
                          width={640}
                          height={426}
                          unoptimized={post.cover_image.url.startsWith("/api/")}
                          className="aspect-[3/2] w-full object-cover"
                        />
                      </Link>
                    </div>
                  ) : null}

                  <div className={post.cover_image ? "lg:col-span-9" : "lg:col-span-12"}>
                    <div className="font-label flex flex-wrap items-center gap-4 text-xs text-ink-soft">
                      <span>{post.category}</span>
                      {post.published_at ? (
                        <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
                      ) : null}
                      <span>{post.reading_time_minutes} min read</span>
                    </div>

                    <h2 className="font-display mt-2 text-2xl font-medium text-ink sm:text-[1.75rem]">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="border-b border-transparent transition-colors hover:border-brass"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="measure mt-2.5 text-[0.98rem] leading-[1.65] text-ink-soft">
                      {post.excerpt}
                    </p>

                    <div className="mt-4">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex min-h-[44px] items-center border-b-[1.5px] border-brass text-sm font-medium text-ink hover:text-ink-soft"
                      >
                        Read article
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {postsResult.pages > 1 ? (
              <nav aria-label="Blog pagination" className="mt-10 flex items-center justify-between">
                <p className="font-figure text-xs text-ink-soft">
                  Page {postsResult.page} of {postsResult.pages}
                </p>
                <div className="flex gap-3">
                  {postsResult.page > 1 ? (
                    <Button
                      href={`/blog?page=${postsResult.page - 1}${
                        activeCategory ? `&category=${encodeURIComponent(activeCategory)}` : ""
                      }`}
                      variant="secondary"
                    >
                      Previous
                    </Button>
                  ) : null}
                  {postsResult.page < postsResult.pages ? (
                    <Button
                      href={`/blog?page=${postsResult.page + 1}${
                        activeCategory ? `&category=${encodeURIComponent(activeCategory)}` : ""
                      }`}
                      variant="secondary"
                    >
                      Next
                    </Button>
                  ) : null}
                </div>
              </nav>
            ) : null}
          </>
        )}
      </section>

      <ContactBand />
    </>
  );
}
