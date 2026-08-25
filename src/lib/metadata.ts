import type { Metadata } from "next";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://brcstar.in";

interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

export function generatePageMetadata({
  title,
  description,
  path = "",
  image = "/images/og-default.png",
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const url = `${baseUrl}${path}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: "BRC STAR Digital Partner",
      images: [
        {
          url: image.startsWith("http") ? image : `${baseUrl}${image}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.startsWith("http") ? image : `${baseUrl}${image}`],
    },
    alternates: {
      canonical: url,
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}

export function generateArticleMetadata({
  title,
  description,
  slug,
  image,
  publishedAt,
  authorName,
  tags,
}: {
  title: string;
  description: string;
  slug: string;
  image?: string | null;
  publishedAt?: Date | null;
  authorName?: string | null;
  tags?: string[];
}): Metadata {
  const url = `${baseUrl}/blog/${slug}`;
  const ogImage = image || "/images/og-default.png";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: "BRC STAR Digital Partner",
      type: "article",
      publishedTime: publishedAt?.toISOString(),
      authors: authorName ? [authorName] : undefined,
      tags,
      images: [
        {
          url: ogImage.startsWith("http") ? ogImage : `${baseUrl}${ogImage}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical: url,
    },
  };
}
