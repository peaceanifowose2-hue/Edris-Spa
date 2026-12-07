/**
 * =============================================================================
 * EDRIS MOBILE MASSAGE — MASSAGE SERVICES CONFIGURATION
 * =============================================================================
 * Edit this file to manage massage services, descriptions, durations, prices,
 * images, and approval status.
 *
 * IMPORTANT:
 * - Categories marked `verified: false` are PROPOSED categories displayed with
 *   a clear notice until approved by the business owner.
 * - Once the owner confirms a service, set `verified: true` and fill in the
 *   approved `price` (e.g. "GHS 450") and `duration` (e.g. "60 minutes").
 * - Leave `price: null` to display "Contact us for pricing".
 * - Leave `duration: null` so no unverified duration is ever invented.
 */

export interface MassageService {
  id: string;
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
  description: string;
  /** Set to a confirmed duration string (e.g. "60 minutes") or keep null. */
  duration: string | null;
  /** Set to a confirmed price string (e.g. "GHS 450") or keep null. */
  price: string | null;
  /**
   * Set to `true` once explicitly confirmed by the owner.
   * When `false`, the website and AI Receptionist clearly identify it as a
   * proposed category subject to availability confirmation.
   */
  verified: boolean;
}

export const UNAVAILABLE_PRICE_LABEL = "Contact us for pricing";
export const UNAVAILABLE_DURATION_LABEL = "Confirmed upon enquiry";

export const servicesConfig: MassageService[] = [
  {
    id: "swedish-massage",
    slug: "swedish-massage",
    name: "Swedish Massage",
    image: "/images/service-swedish.jpg",
    imageAlt:
      "Swedish mobile massage setup with gentle gliding shoulder work in a calm sunlit room",
    description:
      "A classic, gentle massage approach traditionally focused on smooth, flowing strokes to encourage everyday comfort and calm relaxation.",
    duration: null,
    price: null,
    verified: false,
  },
  {
    id: "deep-tissue-massage",
    slug: "deep-tissue-massage",
    name: "Deep Tissue Massage",
    image: "/images/service-deep-tissue.jpg",
    imageAlt:
      "Deep tissue massage session focusing on calm upper back and shoulder comfort",
    description:
      "A firmer, slower-paced massage style typically requested by clients who prefer more focused pressure on tense areas after demanding days.",
    duration: null,
    price: null,
    verified: false,
  },
  {
    id: "aromatherapy-massage",
    slug: "aromatherapy-massage",
    name: "Aromatherapy Massage",
    image: "/images/service-aromatherapy.jpg",
    imageAlt:
      "Botanical essential oil bottles, fresh eucalyptus, dried lavender, brass bowl, and beeswax candle on travertine stone",
    description:
      "A soothing massage pairing relaxing techniques with carefully chosen aromatic oils for a serene, sensory home experience.",
    duration: null,
    price: null,
    verified: false,
  },
  {
    id: "hot-stone-massage",
    slug: "hot-stone-massage",
    name: "Hot Stone Massage",
    image: "/images/service-hot-stone.jpg",
    imageAlt:
      "Warm smooth black basalt massage stones resting neatly on ivory linen beside a brass bowl and candlelight",
    description:
      "Smooth, gently warmed stones incorporated into a tranquil session designed to heighten comfort and unhurried rest.",
    duration: null,
    price: null,
    verified: false,
  },
  {
    id: "relaxation-massage",
    slug: "relaxation-massage",
    name: "Relaxation Massage",
    image: "/images/service-relaxation.jpg",
    imageAlt:
      "Client resting peacefully on warm cream organic linen surrounded by gentle candlelight and botanical greenery",
    description:
      "An unhurried, calming session centred entirely on stillness, privacy, and unwinding comfortably within your own space.",
    duration: null,
    price: null,
    verified: false,
  },
  {
    id: "couples-massage",
    slug: "couples-massage",
    name: "Couples Massage",
    image: "/images/service-couples.jpg",
    imageAlt:
      "Two matching portable luxury massage tables dressed in ivory and deep forest green linens with warm lanterns",
    description:
      "A shared at-home wellness arrangement allowing two guests to unwind side by side in comfort. Advance enquiry is recommended.",
    duration: null,
    price: null,
    verified: false,
  },
];

export const hasOnlyProposedServices = servicesConfig.every(
  (service) => !service.verified
);

export const confirmedServices = servicesConfig.filter(
  (service) => service.verified
);

export const proposedServices = servicesConfig.filter(
  (service) => !service.verified
);
