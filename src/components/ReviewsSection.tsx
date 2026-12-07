import React from "react";
import { ExternalLink, MessageSquarePlus, Quote, Star } from "lucide-react";
import { Reveal } from "./Reveal";
import { businessConfig } from "@/config/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

function StarRow({ rating, max = 5 }: { rating: number; max?: number }) {
  const filledCount = Math.round(rating);
  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`${rating.toFixed(1)} out of ${max} stars`}
    >
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < filledCount
              ? "fill-gold text-gold"
              : "fill-transparent text-sand"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const { googleRating, maxRating, reviewCount, googleBusinessProfileUrl, testimonials } =
    businessConfig.reviews;

  const hasGoogleProfileLink =
    googleBusinessProfileUrl.trim().startsWith("https://");

  const feedbackWhatsAppHref = buildWhatsAppUrl(
    `Hello ${businessConfig.name}, I would like to share feedback about my recent experience or request your Google review link.`
  );

  return (
    <section
      id="reviews"
      className="border-t border-sand/60 bg-beige/65 py-20 sm:py-28 lg:py-32"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[0.74rem] font-semibold tracking-[0.24em] text-gold-deep uppercase">
            Client Feedback
          </p>
          <h2
            id="reviews-heading"
            className="mt-4 font-display text-4xl leading-[1.12] font-normal text-forest sm:text-5xl lg:text-[3.35rem]"
          >
            Trusted Care, Rated on Google
          </h2>
          <div className="gold-rule mx-auto mt-6 max-w-[120px]" aria-hidden="true" />
        </Reveal>

        {/* Verified Google Rating Spotlight */}
        <Reveal delayMs={80} className="mx-auto mt-12 max-w-4xl">
          <div className="flex flex-col items-center justify-between gap-8 rounded-3xl border border-sand bg-ivory p-8 shadow-[0_18px_48px_rgba(19,42,33,0.06)] sm:p-11 md:flex-row">
            <div className="flex flex-col items-center text-center md:flex-row md:gap-7 md:text-left">
              <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border border-gold/60 bg-forest text-ivory shadow-sm">
                <span className="font-display text-4xl leading-none font-medium text-gold-light">
                  {googleRating.toFixed(1)}
                </span>
                <span className="mt-1 text-[0.62rem] font-medium tracking-[0.16em] text-ivory/75 uppercase">
                  out of {maxRating}
                </span>
              </div>
              <div className="mt-4 md:mt-0">
                <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-gold-deep uppercase">
                  Verified Google Rating
                </p>
                <div className="mt-2 flex items-center justify-center gap-2.5 md:justify-start">
                  <StarRow rating={googleRating} max={maxRating} />
                  <span className="text-sm font-semibold text-forest">
                    {googleRating.toFixed(1)}/{maxRating} stars
                  </span>
                </div>
                <p className="mt-2 text-sm text-charcoal-muted">
                  Based on{" "}
                  <strong className="font-semibold text-charcoal">
                    {reviewCount} {reviewCount === 1 ? "review" : "reviews"}
                  </strong>{" "}
                  on Google for {businessConfig.name}.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2.5 md:items-end">
              {hasGoogleProfileLink ? (
                <a
                  href={googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold tracking-[0.08em] text-ivory uppercase transition-colors hover:bg-forest-light"
                >
                  <span>View Google Profile</span>
                  <ExternalLink className="h-3.5 w-3.5 text-gold-light" />
                </a>
              ) : (
                <a
                  href={feedbackWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-cream px-6 py-3 text-xs font-semibold tracking-[0.06em] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
                >
                  <MessageSquarePlus className="h-3.5 w-3.5" />
                  <span>Share Your Experience</span>
                </a>
              )}
              <span className="text-[0.7rem] text-charcoal-muted">
                {hasGoogleProfileLink
                  ? "Official Google Business Profile"
                  : "Google Business link coming soon"}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Editable Genuine Testimonials Grid (zero fabricated quotes) */}
        {testimonials.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 70}>
                <figure className="flex h-full flex-col justify-between rounded-2xl border border-sand bg-ivory p-7 shadow-xs">
                  <div>
                    <div className="flex items-center justify-between">
                      <StarRow rating={item.rating} />
                      <Quote
                        className="h-5 w-5 text-gold/55"
                        aria-hidden="true"
                      />
                    </div>
                    <blockquote className="mt-5 text-[0.94rem] leading-[1.75] text-charcoal">
                      “{item.quote}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 border-t border-sand/70 pt-4 text-xs">
                    <span className="font-semibold text-forest">
                      {item.author}
                    </span>
                    {(item.source || item.date) && (
                      <span className="mt-0.5 block text-charcoal-muted">
                        {[item.source, item.date].filter(Boolean).join(" · ")}
                      </span>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delayMs={140} className="mx-auto mt-8 max-w-4xl">
            <div className="rounded-2xl border border-dashed border-sand bg-ivory/65 px-7 py-8 text-center">
              <Quote
                className="mx-auto h-6 w-6 text-gold/75"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-display text-2xl font-medium text-forest">
                Genuine Client Testimonials
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-charcoal-muted">
                We publish only authentic feedback from real clients. Written
                testimonials will appear here as verified customers share their
                experiences after booking with {businessConfig.name}.
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
