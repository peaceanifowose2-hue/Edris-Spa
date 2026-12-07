"use client";

import Image from "next/image";
import React from "react";
import { CalendarPlus, Clock, Info, Tag } from "lucide-react";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  hasOnlyProposedServices,
  servicesConfig,
  UNAVAILABLE_DURATION_LABEL,
  UNAVAILABLE_PRICE_LABEL,
  type MassageService,
} from "@/config/services";
import { buildServiceEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export const SELECT_SERVICE_EVENT = "edris:select-service";

export function ServicesSection() {
  const handleSelectForForm = (service: MassageService) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent(SELECT_SERVICE_EVENT, {
          detail: { serviceName: service.name },
        })
      );
      const target = document.getElementById("booking-form");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <section
      id="services"
      className="relative border-t border-sand/60 bg-cream py-20 sm:py-28 lg:py-32"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[0.74rem] font-semibold tracking-[0.24em] text-gold-deep uppercase">
            Wellness Menu
          </p>
          <h2
            id="services-heading"
            className="mt-4 font-display text-4xl leading-[1.12] font-normal text-forest sm:text-5xl lg:text-[3.4rem]"
          >
            Explore Our Massage Services
          </h2>
          <div className="gold-rule mx-auto mt-6 max-w-[120px]" aria-hidden="true" />
          <p className="mt-6 text-base leading-[1.8] text-charcoal-muted sm:text-[1.03rem]">
            Browse the massage categories below and message us directly on
            WhatsApp to confirm current availability, session duration, and
            pricing for your preferred location.
          </p>

          {/* Transparent disclosure for proposed (unconfirmed) categories */}
          {hasOnlyProposedServices && (
            <div className="mx-auto mt-7 inline-flex max-w-2xl items-start gap-3 rounded-2xl border border-gold/45 bg-ivory/90 px-5 py-3.5 text-left shadow-xs">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-charcoal-muted sm:text-[0.8rem]">
                <strong className="font-semibold text-forest">
                  Note on Proposed Categories:
                </strong>{" "}
                The massage treatments listed below are proposed categories
                pending final confirmation by the business owner. Please contact
                us directly to confirm currently available services, durations,
                and rates.
              </p>
            </div>
          )}
        </Reveal>

        {/* Service Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {servicesConfig.map((service, index) => {
            const whatsappHref = buildWhatsAppUrl(
              buildServiceEnquiryMessage(service.name, service.verified)
            );
            const displayPrice = service.price ?? UNAVAILABLE_PRICE_LABEL;
            const displayDuration =
              service.duration ?? UNAVAILABLE_DURATION_LABEL;

            return (
              <Reveal key={service.id} delayMs={(index % 3) * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand/85 bg-ivory shadow-[0_12px_36px_rgba(19,42,33,0.045)] transition-all duration-500 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_22px_52px_rgba(19,42,33,0.095)]">
                  {/* Card Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-beige">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      quality={82}
                      sizes="(max-width: 768px) 94vw, (max-width: 1024px) 46vw, 31vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-forest/35 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    {!service.verified && (
                      <span className="absolute top-4 left-4 rounded-full border border-ivory/35 bg-forest/78 px-3 py-1 text-[0.65rem] font-medium tracking-[0.14em] text-gold-light uppercase backdrop-blur-xs">
                        Proposed Category
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-display text-[1.75rem] leading-tight font-medium text-forest">
                      {service.name}
                    </h3>
                    <p className="mt-3 flex-1 text-[0.9rem] leading-[1.72] text-charcoal-muted">
                      {service.description}
                    </p>

                    {/* Duration & Price Details */}
                    <div className="mt-6 space-y-2.5 border-t border-sand/75 pt-4 text-[0.82rem]">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-charcoal-muted">
                          <Clock
                            className="h-3.5 w-3.5 text-gold-deep"
                            aria-hidden="true"
                          />
                          <span>Duration</span>
                        </span>
                        <span className="text-right font-medium text-charcoal">
                          {displayDuration}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-charcoal-muted">
                          <Tag
                            className="h-3.5 w-3.5 text-gold-deep"
                            aria-hidden="true"
                          />
                          <span>Price</span>
                        </span>
                        <span
                          className={`text-right font-semibold ${
                            service.price ? "text-forest" : "text-gold-deep"
                          }`}
                        >
                          {displayPrice}
                        </span>
                      </div>
                    </div>

                    {/* Booking Actions */}
                    <div className="mt-6 flex flex-col gap-2.5">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-[0.76rem] font-semibold tracking-[0.1em] text-ivory uppercase transition-all duration-300 hover:bg-forest-light"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5 text-gold-light" />
                        <span>Book Now</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleSelectForForm(service)}
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-sand px-4 py-2 text-[0.74rem] font-medium text-charcoal-muted transition-colors hover:border-forest/35 hover:bg-cream hover:text-forest"
                      >
                        <CalendarPlus className="h-3.5 w-3.5 text-gold-deep" />
                        <span>Add to Enquiry Form</span>
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
