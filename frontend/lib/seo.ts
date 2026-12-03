import type { Metadata } from "next";
import type { ServiceFaq, ServiceItem } from "@/content/services";
import type { PublicPostDetail } from "@/lib/api-server";
import { getSiteUrl, SITE_CONFIG } from "@/lib/site-config";

export const TITLE_SUFFIX = ` | ${SITE_CONFIG.wordmark.charAt(0)}${SITE_CONFIG.wordmark.slice(1).toLowerCase()}`;

export function buildOgImageUrl(title: string, eyebrow: string = SITE_CONFIG.shortName): string {
  const params = new URLSearchParams({
    title: title.slice(0, 90),
    eyebrow: eyebrow.slice(0, 48),
  });
  return `/api/og?${params.toString()}`;
}

export function buildPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  eyebrow?: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const ogTitle = input.title;
  const ogUrl = buildOgImageUrl(ogTitle, input.eyebrow);
  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: {
      canonical: input.path,
    },
    openGraph: {
      type: input.type ?? "website",
      locale: SITE_CONFIG.locale,
      siteName: SITE_CONFIG.name,
      title: input.absoluteTitle ? input.title : `${input.title}${TITLE_SUFFIX}`,
      description: input.description,
      url: input.path,
      publishedTime: input.publishedTime,
      modifiedTime: input.modifiedTime,
      images: [{ url: ogUrl, width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: input.absoluteTitle ? input.title : `${input.title}${TITLE_SUFFIX}`,
      description: input.description,
      images: [ogUrl],
    },
  };
}

export function buildOrganizationAndServiceJsonLd() {
  const siteUrl = getSiteUrl();
  const address = {
    "@type": "PostalAddress",
    streetAddress: `${SITE_CONFIG.address.line1}, ${SITE_CONFIG.address.line2}`,
    addressLocality: SITE_CONFIG.address.city,
    addressRegion: SITE_CONFIG.address.state,
    postalCode: SITE_CONFIG.address.postalCode,
    addressCountry: "IN",
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: SITE_CONFIG.name,
        alternateName: SITE_CONFIG.shortName,
        url: siteUrl,
        logo: `${siteUrl}${SITE_CONFIG.brandAssets.lockupSrc}`,
        email: SITE_CONFIG.email.address,
        telephone: SITE_CONFIG.phone.display,
        address,
      },
      {
        "@type": "AccountingService",
        "@id": `${siteUrl}/#accounting-service`,
        name: SITE_CONFIG.name,
        description: SITE_CONFIG.secondaryLine,
        url: siteUrl,
        image: `${siteUrl}${SITE_CONFIG.brandAssets.lockupSrc}`,
        telephone: SITE_CONFIG.phone.display,
        email: SITE_CONFIG.email.address,
        address,
        areaServed: {
          "@type": "City",
          name: SITE_CONFIG.address.city,
        },
        parentOrganization: {
          "@id": `${siteUrl}/#organization`,
        },
      },
    ],
  };
}

export function buildFaqPageJsonLd(faqs: readonly ServiceFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: ReadonlyArray<{ name: string; path?: string }>) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(item.path ? { item: `${siteUrl}${item.path}` } : {}),
    })),
  };
}

export function buildServiceJsonLd(service: ServiceItem) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seo.description,
    serviceType: service.title,
    url: `${siteUrl}/services/${service.slug}`,
    provider: {
      "@id": `${siteUrl}/#accounting-service`,
    },
    areaServed: {
      "@type": "City",
      name: SITE_CONFIG.address.city,
    },
  };
}

export function buildBlogPostingJsonLd(post: PublicPostDetail) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at ?? post.created_at,
    dateModified: post.updated_at,
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}${SITE_CONFIG.brandAssets.lockupSrc}`,
      },
    },
    ...(post.cover_image
      ? {
          image: post.cover_image.url.startsWith("http")
            ? post.cover_image.url
            : `${siteUrl}${post.cover_image.url}`,
        }
      : {}),
  };
}
