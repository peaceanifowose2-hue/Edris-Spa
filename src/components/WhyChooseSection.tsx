import React from "react";
import {
  CalendarCheck,
  Heart,
  MapPin,
  MessageSquareHeart,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { businessConfig } from "@/config/business";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const benefits = [
  {
    icon: MapPin,
    title: "Convenient Mobile Massage",
    description:
      "Enjoy the ease of arranging a massage visit at your preferred location without spending time commuting or waiting.",
  },
  {
    icon: CalendarCheck,
    title: "Flexible Appointment Arrangements",
    description:
      "Enquire around your schedule—we operate 24 hours daily, subject to direct appointment confirmation.",
  },
  {
    icon: Heart,
    title: "Personalised Customer Experience",
    description:
      "Share your desired style, comfort preferences, and timing ahead of time so your session is arranged thoughtfully.",
  },
  {
    icon: ShieldCheck,
    title: "Comfort and Privacy",
    description:
      "Relax in a calm, discreet environment of your choosing where your comfort and personal space always come first.",
  },
  {
    icon: MessageSquareHeart,
    title: "Easy WhatsApp Booking",
    description:
      "Skip complicated portals—send your enquiry in seconds on WhatsApp and receive direct, personal communication.",
  },
] as const;

export function WhyChooseSection() {
  const whatsappHref = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <section
      className="bg-ivory py-20 sm:py-28 lg:py-32"
      aria-labelledby="why-choose-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left Sticky Editorial Column */}
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="text-[0.74rem] font-semibold tracking-[0.24em] text-gold-deep uppercase">
              The Edris Standard
            </p>
            <h2
              id="why-choose-heading"
              className="mt-4 font-display text-4xl leading-[1.12] font-normal text-forest sm:text-5xl"
            >
              Why Choose Edris Mobile Massage?
            </h2>
            <div className="mt-6 h-px w-16 bg-gold" aria-hidden="true" />
            <p className="mt-6 text-base leading-[1.8] text-charcoal-muted">
              Every detail of our booking and mobile service experience is built
              around unhurried hospitality, clear communication, and respect for
              your time and privacy.
            </p>

            <blockquote className="mt-8 border-l-2 border-gold pl-5 font-display text-2xl leading-snug text-forest italic">
              “{businessConfig.tagline}”
            </blockquote>

            <div className="mt-9">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-xs font-semibold tracking-[0.1em] text-ivory uppercase transition-all duration-300 hover:bg-forest-light"
              >
                <WhatsAppIcon className="h-4 w-4 text-gold-light" />
                <span>Start a WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Right Stacked Refined Benefit Rows */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-sand/85 border-y border-sand/85">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Reveal key={benefit.title} delayMs={index * 65}>
                  <div className="group flex flex-col gap-4 py-7 transition-colors sm:flex-row sm:items-start sm:gap-6 sm:py-8">
                    <div className="flex items-center gap-4">
                      <span className="font-display text-lg font-medium text-gold-deep">
                        0{index + 1}
                      </span>
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-sand bg-cream text-forest transition-colors duration-300 group-hover:border-gold group-hover:bg-forest group-hover:text-gold-light">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-medium text-forest sm:text-[1.65rem]">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-[0.94rem] leading-[1.75] text-charcoal-muted">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
