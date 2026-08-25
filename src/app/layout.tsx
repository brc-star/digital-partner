import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
      (process.env.NODE_ENV === "production"
        ? "https://partner.brcstar.in"
        : "http://localhost:3000")
  ),
  title: {
    default: "BRC STAR \u2013 Digital Partner | Enterprise Web & App Development",
    template: "%s | BRC STAR Digital Partner",
  },
  description:
    "BRC STAR Digital Partner delivers enterprise-grade web development, mobile applications, AI-powered platforms, and digital growth solutions as part of the BRC STAR Group ecosystem.",
  keywords: [
    "website development",
    "app development",
    "digital partner",
    "digital solution",
    "enterprise solutions",
    "BRC STAR",
    "web development India",
    "React",
    "Next.js",
  ],
  authors: [{ name: "BRC STAR" }],
  creator: "BRC STAR",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "BRC STAR",
    title: "BRC STAR \u2013 Digital Partner | Enterprise Web & App Development",
    description:
      "BRC STAR Digital Partner delivers enterprise-grade web development, mobile applications, AI-powered platforms, and digital growth solutions as part of the BRC STAR Group ecosystem.",
    images: [{ url: "/images/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BRC STAR \u2013 Digital Partner",
    description:
      "BRC STAR Digital Partner delivers enterprise-grade web development, mobile applications, AI-powered platforms, and digital growth solutions as part of the BRC STAR Group ecosystem.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1628" },
  ],
  width: "device-width",
  initialScale: 1,
};

// JSON-LD Organization structured data
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BRC STAR OPC Private Limited",
  alternateName: "BRC STAR Digital Partner",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://brcstar.in",
  description:
    "BRC STAR Digital Partner \u2014 Enterprise-grade web development, mobile applications, and digital solutions. A business division of BRC STAR Group.",
  email: "contact@brcstar.in",
  telephone: "+919924100759",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surat",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-brand-900 focus:text-white focus:rounded-md focus:outline-none">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
