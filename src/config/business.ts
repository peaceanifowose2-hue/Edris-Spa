/**
 * =============================================================================
 * EDRIS MOBILE MASSAGE — MASTER BUSINESS CONFIGURATION
 * =============================================================================
 * Edit this single file to update business details, contact details, hours,
 * service areas, Google Business Profile link, verified reviews, and social
 * media links across the entire website and the AI Receptionist.
 *
 * IMPORTANT: Never place private API keys or secrets in this file.
 *            This file is imported by both server and client components.
 */

export interface Testimonial {
  id: string;
  /** Genuine reviewer name or initials supplied by the customer/platform. */
  author: string;
  /** Rating out of 5 (e.g. 5). */
  rating: number;
  /** Exact genuine review text — never add fabricated quotes. */
  quote: string;
  /** Optional platform source, e.g. "Google Review". */
  source?: string;
  /** Optional display date, e.g. "January 2026". */
  date?: string;
}

export interface SocialLink {
  platform: "Instagram" | "Facebook" | "TikTok" | "X" | "LinkedIn";
  /** Leave as empty string ("") until the official profile URL is added. */
  url: string;
  /** Optional display handle, e.g. "@edrismobilemassage". */
  handle?: string;
}

export const businessConfig = {
  // Core Identity (Verified)
  name: "Edris Mobile Massage",
  shortName: "Edris",
  category: "Mobile Massage Therapy",
  tagline: "Your comfort. Your location. Your relaxation.",
  shortDescription:
    "Mobile massage therapy delivered directly to your preferred location in Accra, Ghana. Arrange comfort, privacy, and personalised care around your schedule.",

  // Official Contact Details (Verified — ends in 28)
  phoneDisplay: "+233 57 051 5128",
  phoneE164: "+233570515128",
  phoneHref: "tel:+233570515128",
  whatsappDisplay: "+233 57 051 5128",
  whatsappNumber: "233570515128",
  whatsappUrl: "https://wa.me/233570515128",

  /** Optional email address — add when confirmed by the owner. */
  email: "",

  // Location & Map (Verified base location only)
  location: {
    area: "Gab Moro",
    city: "Accra",
    country: "Ghana",
    countryCode: "GH",
    fullAddress: "Gab Moro, Accra, Ghana",
    /**
     * Editable Google Maps query / embed URL.
     * Replace `embedUrl` with your exact Google Maps Share -> Embed HTML `src`
     * once your pinned location is verified.
     */
    mapQuery: "Gab Moro, Accra, Ghana",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Gab+Moro,+Accra,+Ghana&output=embed",
    mapExternalUrl:
      "https://www.google.com/maps/search/?api=1&query=Gab+Moro,+Accra,+Ghana",
    /**
     * Optional confirmed additional coverage areas.
     * Keep empty until the owner approves specific locations.
     */
    additionalServiceAreas: [] as string[],
    coverageNote:
      "Based at Gab Moro, Accra, Ghana. Contact us via WhatsApp or phone to confirm mobile service availability for your specific location.",
  },

  // Operating Availability (Verified)
  hours: {
    summary: "24 hours daily",
    qualification: "Subject to appointment confirmation",
    fullText: "24 hours daily, subject to appointment confirmation",
    note: "All sessions are arranged by direct appointment confirmation with Edris Mobile Massage.",
  },

  // Google Reviews & Editable Testimonials (Verified rating only)
  reviews: {
    googleRating: 5.0,
    maxRating: 5,
    reviewCount: 1,
    ratingSummary: "5.0/5 from 1 review",
    /**
     * Paste the official Google Business Profile / Google Reviews URL below
     * when ready. Leave empty ("") if not yet linked.
     */
    googleBusinessProfileUrl: "",
    /**
     * Add ONLY genuine, verified customer reviews here.
     * Example:
     * {
     *   id: "review-1",
     *   author: "Customer Name",
     *   rating: 5,
     *   quote: "Exact genuine review text here.",
     *   source: "Google Review",
     *   date: "Month Year",
     * }
     */
    testimonials: [] as Testimonial[],
  },

  // Editable Social Media Links
  // Paste full https:// URLs when the official accounts are ready.
  socialLinks: [
    { platform: "Instagram", url: "", handle: "" },
    { platform: "Facebook", url: "", handle: "" },
    { platform: "TikTok", url: "", handle: "" },
  ] as SocialLink[],

  // Editable SEO & Site Metadata
  seo: {
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
      "https://edris-mobile-massage.vercel.app",
    title: "Edris Mobile Massage | Mobile Massage Services in Accra, Ghana",
    description:
      "Looking for convenient mobile massage services in Accra? Contact Edris Mobile Massage to enquire about available massage treatments and appointments.",
    keywords: [
      "Mobile Massage in Accra",
      "Massage Therapist in Accra",
      "Home Massage Service in Accra",
      "Professional Massage Services in Ghana",
      "Massage at Home in Accra",
      "Edris Mobile Massage",
      "Gab Moro Accra massage",
    ],
  },

  // Legal & Copyright
  copyright: "© 2026 Edris Mobile Massage. All Rights Reserved.",
  lastUpdated: "December 2026",
} as const;

export const navigationLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
] as const;
