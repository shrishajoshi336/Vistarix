import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/sections/ContactBand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { Prose } from "@/components/ui/Prose";
import { getPublishedPostBySlug, getPublishedPosts } from "@/lib/api-server";
import { buildBlogPostingJsonLd, buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 300;

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

function formatDate(iso: string | null): string {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

function truncateAtWord(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const sliced = text.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(" ");
  return lastSpace > 20 ? sliced.slice(0, lastSpace) : sliced;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return buildPageMetadata({
    title: truncateAtWord(post.title, 49),
    description: truncateAtWord(post.excerpt, 155),
    path: `/blog/${post.slug}`,
    eyebrow: post.category,
    type: "article",
    publishedTime: post.published_at ?? undefined,
    modifiedTime: post.updated_at,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getPublishedPostBySlug(slug),
    getPublishedPosts({ page: 1, limit: 6 }),
  ]);
  if (!post) {
    notFound();
  }

  const related = allPosts.items.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd data={buildBlogPostingJsonLd(post)} />
      <article className="mx-auto max-w-[1200px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />

        <header className="max-w-[68ch] border-b border-rule pb-8">
          <div className="font-label flex flex-wrap items-center gap-4 text-xs text-ink-soft">
            <span>{post.category}</span>
            {post.published_at ? (
              <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
            ) : null}
            <span>{post.reading_time_minutes} min read</span>
          </div>

          <h1 className="font-display mt-4 text-[clamp(2rem,1.5rem+2.1vw,3.1rem)] leading-[1.1] font-medium text-ink">
            {post.title}
          </h1>

          {post.excerpt ? (
            <p className="mt-4 text-lg leading-[1.6] text-ink-soft">{post.excerpt}</p>
          ) : null}
        </header>

        {post.cover_image ? (
          <figure className="my-10 max-w-[780px]">
            <div className="overflow-hidden border border-rule bg-ivory-deep">
              <Image
                src={post.cover_image.url}
                alt={post.cover_image.alt}
                width={1200}
                height={800}
                priority
                unoptimized={post.cover_image.url.startsWith("/api/")}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs text-ink-soft">{post.cover_image.alt}</figcaption>
          </figure>
        ) : null}

        <div className="mt-8">
          <Prose html={post.content_html} />
        </div>

        <aside className="mt-12 max-w-[68ch] border-t border-rule pt-6 text-xs leading-relaxed text-ink-soft">
          Information in this article is general in nature and does not constitute legal, tax, or
          audit advice. Statutory thresholds, rates, and schedules should be verified for your
          specific facts during consultation.
        </aside>

        {related.length > 0 ? (
          <section
            aria-labelledby="related-posts-heading"
            className="mt-14 border-t border-rule pt-10"
          >
            <p id="related-posts-heading" className="font-label mb-6 text-xs text-ink-soft">
              More from the blog
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="block border border-rule bg-ivory-raised p-6 transition-colors hover:border-ink"
                >
                  <p className="font-label text-xs text-ink-soft">
                    {item.category} — {item.reading_time_minutes} min read
                  </p>
                  <h2 className="font-display mt-2 text-xl font-medium text-ink">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </article>

      <ContactBand />
    </>
  );
}
