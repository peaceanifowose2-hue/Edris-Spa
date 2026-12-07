"use client";

import React, { useState } from "react";
import { Compass, ExternalLink, MapPin, Navigation } from "lucide-react";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { businessConfig } from "@/config/business";
import { buildAreaEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export function ServiceAreasSection() {
  const [customerArea, setCustomerArea] = useState("");

  const handleAreaEnquiry = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = buildWhatsAppUrl(buildAreaEnquiryMessage(customerArea));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const additionalAreas = businessConfig.location.additionalServiceAreas;

  return (
    <section
      id="service-areas"
      className="border-t border-sand/60 bg-cream py-20 sm:py-28 lg:py-32"
      aria-labelledby="service-areas-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Location Information & Area Enquiry */}
          <Reveal className="lg:col-span-5">
            <p className="text-[0.74rem] font-semibold tracking-[0.24em] text-gold-deep uppercase">
              Location &amp; Coverage
            </p>
            <h2
              id="service-areas-heading"
              className="mt-4 font-display text-4xl leading-[1.12] font-normal text-forest sm:text-5xl"
            >
              Bringing Relaxation Closer to You
            </h2>
            <div className="mt-6 h-px w-16 bg-gold" aria-hidden="true" />

            <p className="mt-6 text-base leading-[1.8] text-charcoal-muted">
              {businessConfig.location.coverageNote}
            </p>

            {/* Verified Business Base Card */}
            <div className="mt-7 rounded-2xl border border-sand bg-ivory p-6 shadow-xs">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-gold-light">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-gold-deep uppercase">
                    Supplied Business Location
                  </p>
                  <p className="mt-1 font-display text-2xl font-medium text-forest">
                    {businessConfig.location.fullAddress}
                  </p>
                  <p className="mt-1 text-xs text-charcoal-muted">
                    {businessConfig.hours.fullText}
                  </p>
                </div>
              </div>

              {additionalAreas.length > 0 && (
                <div className="mt-5 border-t border-sand/70 pt-4">
                  <p className="text-[0.7rem] font-semibold tracking-[0.15em] text-charcoal-muted uppercase">
                    Additional Confirmed Areas
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {additionalAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-sand bg-cream px-3 py-1 text-xs font-medium text-forest"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Availability Enquiry */}
            <form
              onSubmit={handleAreaEnquiry}
              className="mt-7 rounded-2xl border border-gold/45 bg-ivory/90 p-5 shadow-xs"
            >
              <label
                htmlFor="area-enquiry-input"
                className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-forest uppercase"
              >
                <Compass className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                <span>Check Availability in Your Area</span>
              </label>
              <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
                Enter your location or landmark in Accra to send a quick
                WhatsApp message confirming whether mobile visits cover your
                area.
              </p>
              <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="area-enquiry-input"
                  type="text"
                  value={customerArea}
                  onChange={(e) => setCustomerArea(e.target.value)}
                  placeholder="Enter your area in Accra..."
                  maxLength={120}
                  className="flex-1 rounded-full border border-sand bg-cream px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal-muted/65 focus:border-forest focus:bg-ivory focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-ivory uppercase transition-colors hover:bg-forest-light"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-gold-light" />
                  <span>Enquire</span>
                </button>
              </div>
            </form>
          </Reveal>

          {/* Editable Embedded Map Frame */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-sand bg-ivory p-2.5 shadow-[0_20px_54px_rgba(19,42,33,0.08)]">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-beige">
                <iframe
                  title={`Map showing ${businessConfig.location.fullAddress}`}
                  src={businessConfig.location.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale-[20%] contrast-[0.98]"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-col items-start justify-between gap-3 px-3 pt-4 pb-2 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5 text-xs text-charcoal-muted">
                  <Navigation
                    className="h-3.5 w-3.5 shrink-0 text-gold-deep"
                    aria-hidden="true"
                  />
                  <span>
                    Showing{" "}
                    <strong className="font-medium text-forest">
                      {businessConfig.location.fullAddress}
                    </strong>{" "}
                    · Mobile service by appointment
                  </span>
                </div>
                <a
                  href={businessConfig.location.mapExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-forest transition-colors hover:text-gold-deep"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
