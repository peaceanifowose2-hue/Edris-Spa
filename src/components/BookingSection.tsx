"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Edit3,
  MapPin,
  Phone,
  ShieldAlert,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SELECT_SERVICE_EVENT } from "./ServicesSection";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { businessConfig } from "@/config/business";
import { servicesConfig } from "@/config/services";
import {
  buildBookingEnquiryMessage,
  buildGeneralEnquiryMessage,
  buildWhatsAppUrl,
  type BookingEnquiryPayload,
} from "@/lib/whatsapp";

type FormErrors = Partial<Record<keyof BookingEnquiryPayload, string>>;

const GENERAL_SERVICE_OPTION = "General Enquiry / Not Sure Yet";

const initialFormState: BookingEnquiryPayload = {
  name: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  location: "",
  message: "",
};

function getTodayIsoLocal(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function BookingSection() {
  const [form, setForm] = useState<BookingEnquiryPayload>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [minDate, setMinDate] = useState<string>("");
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMinDate(getTodayIsoLocal());
  }, []);

  // Listen for "Add to Enquiry Form" selections from Service Cards
  useEffect(() => {
    const onSelectService = (event: Event) => {
      const custom = event as CustomEvent<{ serviceName?: string }>;
      const serviceName = custom.detail?.serviceName;
      if (serviceName) {
        setForm((prev) => ({ ...prev, service: serviceName }));
        setErrors((prev) => ({ ...prev, service: undefined }));
        setGeneratedMessage(null);
        setGeneratedUrl(null);
      }
    };

    window.addEventListener(SELECT_SERVICE_EVENT, onSelectService);
    return () =>
      window.removeEventListener(SELECT_SERVICE_EVENT, onSelectService);
  }, []);

  const updateField = (field: keyof BookingEnquiryPayload, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }

    const digitsOnly = form.phone.replace(/\D/g, "");
    if (!form.phone.trim()) {
      next.phone = "Please enter your phone or WhatsApp number.";
    } else if (digitsOnly.length < 9 || digitsOnly.length > 15) {
      next.phone = "Please enter a valid phone number (9–15 digits).";
    }

    if (!form.service.trim()) {
      next.service = "Please choose a preferred service or general enquiry.";
    }

    if (!form.date.trim()) {
      next.date = "Please choose your preferred date.";
    } else if (minDate && form.date < minDate) {
      next.date = "Please select today or a future date.";
    }

    if (!form.time.trim()) {
      next.time = "Please choose your preferred time.";
    }

    if (!form.location.trim() || form.location.trim().length < 3) {
      next.location =
        "Please enter your location or neighbourhood in Accra.";
    }

    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const messageText = buildBookingEnquiryMessage(form);
    const whatsappHref = buildWhatsAppUrl(messageText);

    setGeneratedMessage(messageText);
    setGeneratedUrl(whatsappHref);
    setCopied(false);

    // Open WhatsApp directly with prefilled booking enquiry
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  const handleCopyMessage = async () => {
    if (!generatedMessage) return;
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const directWhatsAppHref = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <section
      id="contact"
      className="relative border-t border-sand/60 bg-ivory py-20 sm:py-28 lg:py-32"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[0.74rem] font-semibold tracking-[0.24em] text-gold-deep uppercase">
            Reservations &amp; Enquiries
          </p>
          <h2
            id="contact-heading"
            className="mt-4 font-display text-4xl leading-[1.12] font-normal text-forest sm:text-5xl lg:text-[3.4rem]"
          >
            Book Your Mobile Massage
          </h2>
          <div className="gold-rule mx-auto mt-6 max-w-[120px]" aria-hidden="true" />
          <p className="mt-6 text-base leading-[1.8] text-charcoal-muted">
            Complete the enquiry form below to generate a prefilled WhatsApp
            booking message, or contact us directly by phone or WhatsApp.
          </p>
        </Reveal>

        {/* Split Layout: Contact Details + Booking Form */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Concierge Card */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-forest p-8 text-ivory shadow-[0_24px_60px_rgba(19,42,33,0.16)] sm:p-10">
              <div>
                <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-light uppercase">
                  Direct Contact
                </p>
                <h3 className="mt-3 font-display text-3xl font-normal text-ivory sm:text-[2.1rem]">
                  Speak With {businessConfig.name}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-ivory/78">
                  Prefer a quick message or phone call? Reach our official line
                  directly to discuss available massage options, pricing, and
                  preferred visit times.
                </p>

                <div className="mt-8 space-y-5 border-t border-ivory/15 pt-7">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-forest-soft text-gold-light">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-gold-light uppercase">
                        Official Phone Number
                      </p>
                      <a
                        href={businessConfig.phoneHref}
                        className="mt-1 inline-block text-base font-semibold text-ivory transition-colors hover:text-gold-light"
                      >
                        {businessConfig.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-forest-soft text-gold-light">
                      <WhatsAppIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-gold-light uppercase">
                        Official WhatsApp
                      </p>
                      <a
                        href={directWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-base font-semibold text-ivory transition-colors hover:text-gold-light"
                      >
                        {businessConfig.whatsappDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-forest-soft text-gold-light">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-gold-light uppercase">
                        Location
                      </p>
                      <p className="mt-1 text-sm text-ivory/90">
                        {businessConfig.location.fullAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-forest-soft text-gold-light">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-gold-light uppercase">
                        Operating Availability
                      </p>
                      <p className="mt-1 text-sm text-ivory/90">
                        {businessConfig.hours.fullText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-9 space-y-3 border-t border-ivory/15 pt-7">
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gold px-6 py-3.5 text-xs font-semibold tracking-[0.1em] text-forest uppercase transition-colors hover:bg-gold-light"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={businessConfig.phoneHref}
                  className="flex w-full items-center justify-center gap-2.5 rounded-full border border-ivory/30 bg-forest-soft px-6 py-3.5 text-xs font-semibold tracking-[0.1em] text-ivory uppercase transition-colors hover:border-gold-light hover:bg-forest-light"
                >
                  <Phone className="h-3.5 w-3.5 text-gold-light" />
                  <span>Call {businessConfig.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Interactive Booking Form */}
          <Reveal delayMs={90} className="lg:col-span-7">
            <div
              id="booking-form"
              className="scroll-mt-24 rounded-3xl border border-sand bg-cream p-7 shadow-[0_16px_46px_rgba(19,42,33,0.055)] sm:p-10"
            >
              {generatedMessage && generatedUrl ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3.5 rounded-2xl border border-forest/20 bg-ivory p-5">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-medium text-forest">
                        Your WhatsApp Enquiry Is Ready
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-charcoal-muted">
                        We prepared your booking message for{" "}
                        <strong className="font-semibold text-charcoal">
                          {businessConfig.whatsappDisplay}
                        </strong>
                        . If WhatsApp did not open automatically, click the
                        button below to send it. Remember, your appointment is
                        only confirmed after our team replies directly.
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold tracking-[0.12em] text-forest uppercase">
                      Generated WhatsApp Message
                    </p>
                    <pre className="mt-2.5 max-h-72 overflow-auto rounded-2xl border border-sand bg-ivory p-5 font-sans text-sm leading-relaxed whitespace-pre-wrap text-charcoal">
                      {generatedMessage}
                    </pre>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a
                      href={generatedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-xs font-semibold tracking-[0.1em] text-ivory uppercase transition-colors hover:bg-forest-light"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-gold-light" />
                      <span>Open in WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-sand bg-ivory px-5 py-3.5 text-xs font-semibold tracking-[0.06em] text-forest transition-colors hover:border-forest/40"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-forest" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-gold-deep" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGeneratedMessage(null);
                        setGeneratedUrl(null);
                      }}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-transparent px-4 py-3.5 text-xs font-medium text-charcoal-muted transition-colors hover:text-forest"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>Edit Details</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-forest sm:text-[1.8rem]">
                      Send a Booking Enquiry
                    </h3>
                    <p className="mt-1 text-xs text-charcoal-muted sm:text-[0.84rem]">
                      Fields marked with <span className="text-red-700">*</span>{" "}
                      are required. Your details open directly inside WhatsApp.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Customer Name */}
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="mb-1.5 block text-xs font-semibold tracking-[0.06em] text-forest uppercase"
                      >
                        Customer Name <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "booking-name-error" : undefined
                        }
                        className={`w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/55 transition-colors focus:outline-none ${
                          errors.name
                            ? "border-red-600 focus:border-red-700"
                            : "border-sand focus:border-forest"
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="booking-name-error"
                          className="mt-1.5 flex items-center gap-1 text-xs text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="mb-1.5 block text-xs font-semibold tracking-[0.06em] text-forest uppercase"
                      >
                        Phone Number <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        placeholder="e.g. +233 XX XXX XXXX"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "booking-phone-error" : undefined
                        }
                        className={`w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/55 transition-colors focus:outline-none ${
                          errors.phone
                            ? "border-red-600 focus:border-red-700"
                            : "border-sand focus:border-forest"
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="booking-phone-error"
                          className="mt-1.5 flex items-center gap-1 text-xs text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Preferred Service */}
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="mb-1.5 block text-xs font-semibold tracking-[0.06em] text-forest uppercase"
                    >
                      Preferred Service <span className="text-red-700">*</span>
                    </label>
                    <select
                      id="booking-service"
                      name="service"
                      required
                      value={form.service}
                      onChange={(e) => updateField("service", e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={
                        errors.service ? "booking-service-error" : undefined
                      }
                      className={`w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-charcoal transition-colors focus:outline-none ${
                        errors.service
                          ? "border-red-600 focus:border-red-700"
                          : "border-sand focus:border-forest"
                      }`}
                    >
                      <option value="">Select a massage category...</option>
                      {servicesConfig.map((service) => (
                        <option key={service.id} value={service.name}>
                          {service.name}
                          {!service.verified ? " (Proposed category)" : ""}
                        </option>
                      ))}
                      <option value={GENERAL_SERVICE_OPTION}>
                        {GENERAL_SERVICE_OPTION}
                      </option>
                    </select>
                    {errors.service && (
                      <p
                        id="booking-service-error"
                        className="mt-1.5 flex items-center gap-1 text-xs text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  {/* Preferred Date & Time */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="mb-1.5 block text-xs font-semibold tracking-[0.06em] text-forest uppercase"
                      >
                        Preferred Date <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="booking-date"
                        name="date"
                        type="date"
                        required
                        min={minDate || undefined}
                        value={form.date}
                        onChange={(e) => updateField("date", e.target.value)}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={
                          errors.date ? "booking-date-error" : undefined
                        }
                        className={`w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-charcoal transition-colors focus:outline-none ${
                          errors.date
                            ? "border-red-600 focus:border-red-700"
                            : "border-sand focus:border-forest"
                        }`}
                      />
                      {errors.date && (
                        <p
                          id="booking-date-error"
                          className="mt-1.5 flex items-center gap-1 text-xs text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="mb-1.5 block text-xs font-semibold tracking-[0.06em] text-forest uppercase"
                      >
                        Preferred Time <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="booking-time"
                        name="time"
                        type="time"
                        required
                        value={form.time}
                        onChange={(e) => updateField("time", e.target.value)}
                        aria-invalid={Boolean(errors.time)}
                        aria-describedby={
                          errors.time ? "booking-time-error" : undefined
                        }
                        className={`w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-charcoal transition-colors focus:outline-none ${
                          errors.time
                            ? "border-red-600 focus:border-red-700"
                            : "border-sand focus:border-forest"
                        }`}
                      />
                      {errors.time && (
                        <p
                          id="booking-time-error"
                          className="mt-1.5 flex items-center gap-1 text-xs text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.time}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Customer Location */}
                  <div>
                    <label
                      htmlFor="booking-location"
                      className="mb-1.5 block text-xs font-semibold tracking-[0.06em] text-forest uppercase"
                    >
                      Your Location <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="booking-location"
                      name="location"
                      type="text"
                      required
                      value={form.location}
                      onChange={(e) => updateField("location", e.target.value)}
                      placeholder="Area, street, residence, or hotel in Accra"
                      maxLength={200}
                      aria-invalid={Boolean(errors.location)}
                      aria-describedby={
                        errors.location ? "booking-location-error" : undefined
                      }
                      className={`w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/55 transition-colors focus:outline-none ${
                        errors.location
                          ? "border-red-600 focus:border-red-700"
                          : "border-sand focus:border-forest"
                      }`}
                    />
                    {errors.location && (
                      <p
                        id="booking-location-error"
                        className="mt-1.5 flex items-center gap-1 text-xs text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.location}</span>
                      </p>
                    )}
                  </div>

                  {/* Additional Message */}
                  <div>
                    <label
                      htmlFor="booking-message"
                      className="mb-1.5 block text-xs font-semibold tracking-[0.06em] text-forest uppercase"
                    >
                      Additional Message{" "}
                      <span className="font-normal text-charcoal-muted normal-case">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows={3}
                      maxLength={600}
                      value={form.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      placeholder="Any questions about pricing, duration, pressure preference, or access instructions..."
                      className="w-full resize-y rounded-xl border border-sand bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/55 transition-colors focus:border-forest focus:outline-none"
                    />
                  </div>

                  {/* Non-Automatic Confirmation Notice */}
                  <div className="flex items-start gap-2.5 rounded-xl border border-gold/45 bg-ivory/90 px-4 py-3 text-xs leading-relaxed text-charcoal-muted">
                    <ShieldAlert
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                      aria-hidden="true"
                    />
                    <p>
                      Submitting a booking request opens WhatsApp with your
                      enquiry prefilled and{" "}
                      <strong className="font-semibold text-forest">
                        does not automatically confirm an appointment
                      </strong>
                      . {businessConfig.name} will confirm availability, pricing,
                      and timing directly with you.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-4 text-xs font-semibold tracking-[0.12em] text-ivory uppercase shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-light"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-gold-light" />
                    <span>Send Enquiry via WhatsApp</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
