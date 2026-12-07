import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/plus-jakarta-sans/latin-400.css";
import "@fontsource/plus-jakarta-sans/latin-500.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import { AIReceptionist } from "@/components/AIReceptionist";
import { businessConfig } from "@/config/business";
import "./globals.css";

const siteUrl = businessConfig.seo.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: businessConfig.seo.title,
    template: `%s | ${businessConfig.name}`,
  },
  description: businessConfig.seo.description,
  keywords: [...businessConfig.seo.keywords],
  authors: [{ name: businessConfig.name }],
  creator: businessConfig.name,
  publisher: businessConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: siteUrl,
    siteName: businessConfig.name,
    title: businessConfig.seo.title,
    description: businessConfig.seo.description,
    images: [
      {
        url: "/images/hero-massage.jpg",
        width: 1408,
        height: 768,
        alt: "Serene luxury mobile massage sanctuary setup by Edris Mobile Massage in Accra, Ghana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: businessConfig.seo.title,
    description: businessConfig.seo.description,
    images: ["/images/hero-massage.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#132A21",
  width: "device-width",
  initialScale: 1,
};

function buildLocalBusinessJsonLd() {
  const verifiedSameAs = [
    ...businessConfig.socialLinks
      .map((s) => s.url.trim())
      .filter((url) => url.startsWith("https://")),
    ...(businessConfig.reviews.googleBusinessProfileUrl
      .trim()
      .startsWith("https://")
      ? [businessConfig.reviews.googleBusinessProfileUrl.trim()]
      : []),
  ];

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HealthAndBeautyBusiness"],
    name: businessConfig.name,
    description: `${businessConfig.category} based in ${businessConfig.location.fullAddress}. ${businessConfig.hours.fullText}.`,
    url: siteUrl,
    image: `${siteUrl}/images/hero-massage.jpg`,
    telephone: businessConfig.phoneE164,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessConfig.location.area,
      addressLocality: businessConfig.location.city,
      addressCountry: businessConfig.location.countryCode,
    },
    areaServed: {
      "@type": "City",
      name: businessConfig.location.city,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: businessConfig.reviews.googleRating.toFixed(1),
      bestRating: String(businessConfig.reviews.maxRating),
      worstRating: "1",
      reviewCount: String(businessConfig.reviews.reviewCount),
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: businessConfig.phoneE164,
      contactType: "reservations",
      availableLanguage: ["English"],
      url: businessConfig.whatsappUrl,
    },
  };

  if (verifiedSameAs.length > 0) {
    jsonLd.sameAs = verifiedSameAs;
  }

  return jsonLd;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = buildLocalBusinessJsonLd();

  return (
    <html lang="en">
      <body className="min-h-screen bg-cream text-charcoal antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ivory focus:shadow-lg"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        {children}

        {/* Floating AI Receptionist visible across all pages */}
        <AIReceptionist />
      </body>
    </html>
  );
}
