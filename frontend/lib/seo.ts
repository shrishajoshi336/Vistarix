import type { Metadata } from "next";
import { SERVICES, type ServiceFaq, type ServiceItem } from "@/content/services";
import type { PublicPostDetail } from "@/lib/api-server";
import { getSiteUrl, getWhatsAppHref, isWhatsAppEnabled, SITE_CONFIG } from "@/lib/site-config";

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
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: input.type ?? "website",
      locale: SITE_CONFIG.locale.replace("-", "_"),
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
  const areaServed = [
    { "@type": "City", name: SITE_CONFIG.address.city },
    { "@type": "State", name: SITE_CONFIG.address.state },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: SITE_CONFIG.name,
        alternateName: SITE_CONFIG.wordmark,
        inLanguage: SITE_CONFIG.language,
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: SITE_CONFIG.name,
        alternateName: SITE_CONFIG.shortName,
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}${SITE_CONFIG.brandAssets.lockupSrc}`,
        },
        email: SITE_CONFIG.email.address,
        telephone: SITE_CONFIG.phone.display,
        address,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: SITE_CONFIG.phone.display,
            email: SITE_CONFIG.email.address,
            contactType: "customer service",
            areaServed: "IN",
            ...(isWhatsAppEnabled() ? { url: getWhatsAppHref() } : {}),
          },
        ],
      },
      {
        "@type": "AccountingService",
        "@id": `${siteUrl}/#accounting-service`,
        name: SITE_CONFIG.name,
        description:
          "Vistarix Consulting Services provides accounting, bookkeeping, GST, TDS, MIS reporting, payroll, ITR, Professional Tax and business registration support in Hanumanthanagar, Banashankari, Bengaluru.",
        url: siteUrl,
        image: `${siteUrl}${SITE_CONFIG.brandAssets.lockupSrc}`,
        telephone: SITE_CONFIG.phone.display,
        email: SITE_CONFIG.email.address,
        address,
        areaServed,
        knowsAbout: SERVICES.map((service) => service.title),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Accounting, Tax & Business Compliance Services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.shortDescription,
              url: `${siteUrl}/services/${service.slug}`,
            },
          })),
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
    areaServed: [
      { "@type": "City", name: SITE_CONFIG.address.city },
      { "@type": "State", name: SITE_CONFIG.address.state },
    ],
  };
}

export function buildBlogPostingJsonLd(post: PublicPostDetail) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: `${siteUrl}/blog/${post.slug}`,
    inLanguage: SITE_CONFIG.language,
    articleSection: post.category,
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
