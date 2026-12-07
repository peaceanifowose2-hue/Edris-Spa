import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  CalendarClock,
  Check,
  Home,
  Lock,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { businessConfig } from "@/config/business";

const aboutHighlights = [
  {
    icon: Home,
    title: "Convenience",
    description:
      "Skip city traffic and travel time—arrange your session directly at a location that suits you.",
  },
  {
    icon: Sparkles,
    title: "Comfort",
    description:
      "Unwind in familiar surroundings and continue resting peacefully once your session concludes.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Appointment Arrangements",
    description:
      "Available 24 hours daily, subject to direct appointment confirmation with our team.",
  },
  {
    icon: UserCheck,
    title: "Personalised Customer Experience",
    description:
      "Share your preferences before your visit so your enquiry and appointment feel tailored to you.",
  },
  {
    icon: Lock,
    title: "Privacy",
    description:
      "A calm, discreet one-to-one wellness experience designed around respect for your personal space.",
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-ivory py-20 sm:py-28 lg:py-32"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Framed Editorial Image */}
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            {/* Subtle decorative hairline frame offset */}
            <div
              className="pointer-events-none absolute -top-4 -left-4 hidden h-full w-full rounded-2xl border border-gold/45 sm:block"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-beige shadow-[0_24px_60px_rgba(19,42,33,0.12)]">
              <Image
                src="/images/about-massage.jpg"
                alt="Massage therapist providing a tranquil warm-oil shoulder massage inside a private candlelit room"
                fill
                quality={85}
                sizes="(max-width: 1024px) 92vw, 42vw"
                className="object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-forest/45 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute right-5 bottom-5 left-5 rounded-xl border border-ivory/25 bg-forest/75 px-5 py-4 text-ivory backdrop-blur-md">
                <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-gold-light uppercase">
                  Mobile Massage Therapy
                </p>
                <p className="mt-1 font-display text-lg leading-snug italic">
                  {businessConfig.tagline}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Editorial Content */}
        <Reveal delayMs={100} className="lg:col-span-7">
          <p className="text-[0.74rem] font-semibold tracking-[0.24em] text-gold-deep uppercase">
            About {businessConfig.name}
          </p>
          <h2
            id="about-heading"
            className="mt-4 font-display text-4xl leading-[1.12] font-normal text-forest sm:text-5xl lg:text-[3.35rem]"
          >
            Relaxation Delivered to Your Doorstep
          </h2>

          <div className="mt-6 h-px w-16 bg-gold" aria-hidden="true" />

          <p className="mt-6 text-base leading-[1.8] text-charcoal-muted sm:text-[1.03rem]">
            {businessConfig.name} brings thoughtful mobile massage therapy
            directly to clients who value calm, privacy, and ease. Based at{" "}
            <strong className="font-medium text-charcoal">
              {businessConfig.location.fullAddress}
            </strong>
            , we make it simple to arrange a relaxing massage at your preferred
            location—without navigating busy roads or waiting in reception
            rooms.
          </p>
          <p className="mt-4 text-base leading-[1.8] text-charcoal-muted sm:text-[1.03rem]">
            Whether you prefer a quiet morning reset, an afternoon pause, or an
            unhurried evening wind-down, every appointment is coordinated
            directly with our team to confirm timing, location details, and the
            experience you are looking for.
          </p>

          {/* 5 Highlight Pillars */}
          <ul className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {aboutHighlights.map((item, idx) => {
              const Icon = item.icon;
              const isLastOdd = idx === aboutHighlights.length - 1;
              return (
                <li
                  key={item.title}
                  className={`flex items-start gap-3.5 rounded-xl border border-sand/75 bg-cream/75 p-4 transition-colors duration-300 hover:border-gold/70 hover:bg-cream ${
                    isLastOdd ? "sm:col-span-2" : ""
                  }`}
                >
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest text-gold-light">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[0.86rem] leading-relaxed text-charcoal-muted">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="#services"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-ivory uppercase transition-colors hover:bg-forest-light"
            >
              <span>Explore Services</span>
            </Link>
            <a
              href={businessConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-sand bg-ivory px-6 py-3.5 text-xs font-semibold tracking-[0.06em] text-forest transition-colors hover:border-forest/40 hover:bg-cream"
            >
              <Check className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
              <span>Enquire: {businessConfig.phoneDisplay}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
