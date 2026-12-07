import React from "react";
import {
  CheckCircle2,
  HeartHandshake,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { businessConfig } from "@/config/business";

const steps = [
  {
    number: "01",
    icon: Sparkles,
    title: "Choose Your Service",
    description:
      "Browse our massage categories and select the experience you would like to enquire about—or tell us what feels right for you.",
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "Contact Us",
    description:
      "Send your preferred date, time, and location through our quick booking form, WhatsApp, direct call, or our AI Receptionist.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Confirm Your Appointment",
    description:
      "Our team responds directly to confirm service availability, duration, pricing, and exact appointment details with you.",
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "Enjoy Your Experience",
    description:
      "Prepare your quiet space and unwind comfortably as your confirmed mobile massage session comes directly to you.",
  },
] as const;

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-forest py-20 text-ivory sm:py-28 lg:py-32"
      aria-labelledby="how-it-works-heading"
    >
      {/* Subtle ambient champagne radial wash */}
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-gold/[0.07] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 left-0 h-[360px] w-[360px] rounded-full bg-gold/[0.05] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[0.74rem] font-semibold tracking-[0.24em] text-gold-light uppercase">
            Simple Process
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-4 font-display text-4xl leading-[1.12] font-normal text-ivory sm:text-5xl lg:text-[3.4rem]"
          >
            Booking Your Massage Is Easy
          </h2>
          <div className="gold-rule mx-auto mt-6 max-w-[120px]" aria-hidden="true" />
          <p className="mt-6 text-base leading-[1.8] text-ivory/78 sm:text-[1.02rem]">
            From your initial message to settling in for rest, arranging your
            mobile visit takes just four clear steps.
          </p>
        </Reveal>

        {/* Four Connected Steps */}
        <ol className="relative mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Desktop hairline connector */}
          <div
            className="pointer-events-none absolute top-11 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-gold/15 via-gold/55 to-gold/15 lg:block"
            aria-hidden="true"
          />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delayMs={index * 90}>
                <li className="relative flex h-full flex-col rounded-2xl border border-ivory/12 bg-forest-soft/75 p-7 backdrop-blur-xs transition-all duration-300 hover:border-gold/45 hover:bg-forest-soft">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-forest text-gold-light shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-3xl font-normal tracking-[0.06em] text-gold/65">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[1.55rem] leading-snug font-medium text-ivory">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.9rem] leading-[1.72] text-ivory/78">
                    {step.description}
                  </p>
                </li>
              </Reveal>
            );
          })}
        </ol>

        {/* Direct Confirmation Clarification */}
        <Reveal delayMs={150} className="mt-12 text-center">
          <p className="mx-auto inline-flex max-w-2xl flex-wrap items-center justify-center gap-2 rounded-full border border-gold/35 bg-forest-soft/80 px-6 py-3 text-xs leading-relaxed text-ivory/88 sm:text-[0.82rem]">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            <span>
              Please note: All appointment confirmations, service details, and
              pricing are agreed directly with{" "}
              <strong className="font-semibold text-gold-light">
                {businessConfig.name}
              </strong>{" "}
              via WhatsApp or phone ({businessConfig.phoneDisplay}).
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
