const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://brcstar.in";

export function generateOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BRC STAR OPC Private Limited",
    alternateName: "BRC STAR Digital Partner",
    url: baseUrl,
    description:
      "Website/App Development, Digital Partner and Digital Solution provider for businesses, startups, and enterprises across India.",
    email: "contact@brcstar.in",
    telephone: "+919924100759",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Surat",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    sameAs: [],
  };
}

export function generateServiceJsonLd(service: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: service.url,
    provider: {
      "@type": "Organization",
      name: "BRC STAR OPC Private Limited",
      url: baseUrl,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}

export function generateArticleJsonLd(article: {
  title: string;
  description: string;
  url: string;
  image?: string | null;
  publishedAt?: Date | null;
  modifiedAt?: Date | null;
  authorName?: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: article.url,
    image: article.image
      ? article.image.startsWith("http")
        ? article.image
        : `${baseUrl}${article.image}`
      : `${baseUrl}/images/og-default.png`,
    datePublished: article.publishedAt?.toISOString(),
    dateModified: article.modifiedAt?.toISOString(),
    author: {
      "@type": "Person",
      name: article.authorName || "BRC STAR",
    },
    publisher: {
      "@type": "Organization",
      name: "BRC STAR OPC Private Limited",
      url: baseUrl,
    },
  };
}

export function generateBreadcrumbJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${baseUrl}${item.url}`,
    })),
  };
}

export function generateFaqJsonLd(
  faqs: { question: string; answer: string }[]
) {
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
