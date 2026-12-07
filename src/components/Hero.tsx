import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowRight, Clock, MapPin, Phone, Star } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { businessConfig } from "@/config/business";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export function Hero() {
  const whatsappHref = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-forest pt-24 text-ivory lg:min-h-screen"
    >
      {/* Full-bleed atmospheric background photograph */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-massage.jpg"
          alt="Private mobile massage table draped in ivory organic linen and a deep forest green throw inside a sunlit villa in Accra, Ghana"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Layered editorial dark vignette preserving golden light on the right */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0d1f18]/92 via-[#132a21]/72 to-[#132a21]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0d1f18]/88 via-transparent to-[#0d1f18]/48"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="max-w-2xl">
          <div className="hero-stagger-1 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-gold/40 bg-forest/55 px-4 py-1.5 backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            <span className="text-[0.72rem] font-medium tracking-[0.2em] text-gold-light uppercase">
              {businessConfig.location.fullAddress}
            </span>
          </div>

          <h1 className="hero-stagger-2 mt-7 font-display text-[2.85rem] leading-[1.06] font-normal tracking-[-0.01em] text-ivory sm:text-6xl lg:text-[4.55rem]">
            Relax. Rejuvenate.{" "}
            <span className="block italic text-gold-light">
              We’ll Come to You.
            </span>
          </h1>

          <p className="hero-stagger-3 mt-6 max-w-xl text-base leading-relaxed text-ivory/88 sm:text-[1.08rem] sm:leading-[1.75]">
            Experience professional mobile massage services in Accra. Enjoy
            comfort, relaxation and personalised care wherever you feel most
            comfortable.
          </p>

          <p className="hero-stagger-3 mt-4 font-display text-lg tracking-[0.04em] text-gold-light italic sm:text-xl">
            {businessConfig.tagline}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="hero-stagger-4 mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link
              href="#contact"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-4 text-[0.8rem] font-semibold tracking-[0.12em] text-forest uppercase shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
            >
              <span>Book Your Massage</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ivory/40 bg-forest/45 px-7 py-4 text-[0.8rem] font-semibold tracking-[0.08em] text-ivory uppercase backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-light hover:bg-forest/75"
            >
              <WhatsAppIcon className="h-4 w-4 text-gold-light" />
              <span>Chat With Us on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Verified Fact Strip */}
      <div className="relative z-10 border-t border-ivory/15 bg-[#0d1f18]/65 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-ivory/12 px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x lg:px-10">
          <div className="flex items-center gap-3 py-4 lg:pr-6">
            <Clock className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <div className="text-xs leading-snug">
              <p className="font-semibold tracking-[0.05em] text-ivory uppercase">
                {businessConfig.hours.summary}
              </p>
              <p className="text-ivory/72">By appointment confirmation</p>
            </div>
          </div>

          <div className="flex items-center gap-3 py-4 lg:px-6">
            <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <div className="text-xs leading-snug">
              <p className="font-semibold tracking-[0.05em] text-ivory uppercase">
                {businessConfig.location.area}, {businessConfig.location.city}
              </p>
              <p className="text-ivory/72">Mobile visits arranged directly</p>
            </div>
          </div>

          <div className="flex items-center gap-3 py-4 lg:px-6">
            <Star
              className="h-4 w-4 shrink-0 fill-gold text-gold"
              aria-hidden="true"
            />
            <div className="text-xs leading-snug">
              <p className="font-semibold tracking-[0.05em] text-ivory uppercase">
                {businessConfig.reviews.googleRating.toFixed(1)}/
                {businessConfig.reviews.maxRating} Google Rating
              </p>
              <p className="text-ivory/72">
                Based on {businessConfig.reviews.reviewCount} verified review
              </p>
            </div>
          </div>

          <a
            href={businessConfig.phoneHref}
            className="group flex items-center gap-3 py-4 transition-colors hover:text-gold-light lg:pl-6"
          >
            <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <div className="text-xs leading-snug">
              <p className="font-semibold tracking-[0.05em] text-ivory uppercase group-hover:text-gold-light">
                {businessConfig.phoneDisplay}
              </p>
              <p className="text-ivory/72">Call or message on WhatsApp</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
