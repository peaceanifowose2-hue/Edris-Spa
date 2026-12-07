import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { ArrowLeft, Phone } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { businessConfig } from "@/config/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy explaining how ${businessConfig.name} handles website enquiries, WhatsApp booking details, and AI Receptionist messages.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header solid />
      <main id="main-content" className="min-h-screen bg-ivory pt-28 pb-20 sm:pt-36 sm:pb-28">
        <article className="mx-auto max-w-3xl px-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-gold-deep uppercase transition-colors hover:text-forest"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <h1 className="mt-6 font-display text-4xl font-normal text-forest sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-xs tracking-[0.06em] text-charcoal-muted uppercase">
            {businessConfig.name} · Last updated: {businessConfig.lastUpdated}
          </p>
          <div className="mt-6 h-px w-20 bg-gold" aria-hidden="true" />

          <div className="mt-10 space-y-8 text-[0.95rem] leading-[1.82] text-charcoal-muted">
            <section>
              <h2 className="font-display text-2xl font-medium text-forest">
                1. Overview
              </h2>
              <p className="mt-3">
                {businessConfig.name} (“we”, “us”, or “our”), based at{" "}
                {businessConfig.location.fullAddress}, respects your privacy.
                This Privacy Policy describes how information you choose to
                share through our website is handled when you enquire about
                mobile massage services.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-medium text-forest">
                2. Booking Enquiry Form &amp; WhatsApp
              </h2>
              <p className="mt-3">
                When you complete the booking enquiry form on this website
                (such as your name, phone number, preferred service, preferred
                date and time, location, and optional message), those details
                are formatted directly in your browser into a prefilled WhatsApp
                message addressed to our official WhatsApp number (
                {businessConfig.whatsappDisplay}). We do not store your booking
                form submission in a website database. Once you send your
                message in WhatsApp, your communication is also governed by
                WhatsApp’s privacy policy and terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-medium text-forest">
                3. AI Receptionist
              </h2>
              <p className="mt-3">
                Our website includes an optional AI Receptionist powered by
                Google’s Gemini API. Messages you submit in the chat window are
                sent securely to our server-side API route and forwarded to the
                Gemini API to generate helpful responses about{" "}
                {businessConfig.name}. Active chat messages are kept temporarily
                in your browser’s session storage (<code>sessionStorage</code>)
                for your convenience during the current visit and are cleared
                when you close your browser tab or reset the chat. Please avoid
                sharing sensitive medical records, payment card details, or
                government ID numbers inside the chat window.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-medium text-forest">
                4. Embedded Maps &amp; Third-Party Services
              </h2>
              <p className="mt-3">
                Our location section includes an embedded Google Map for{" "}
                {businessConfig.location.fullAddress}. Interacting with the map
                or clicking external links (such as WhatsApp or Google Maps) may
                allow those third-party providers to collect standard technical
                request data in accordance with their respective privacy
                policies.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-medium text-forest">
                5. How We Use Information You Share Directly
              </h2>
              <p className="mt-3">
                Information shared with us via WhatsApp or phone is used strictly
                to respond to enquiries, confirm service availability and
                pricing, coordinate appointments at your preferred location, and
                provide customer support. We do not sell your personal
                information to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-medium text-forest">
                6. Security &amp; Abuse Prevention
              </h2>
              <p className="mt-3">
                To keep our AI Receptionist reliable and protect against
                automated abuse, our server endpoint applies temporary
                in-memory rate limiting using standard request metadata (such as
                client IP address). This transient data is not used for
                marketing or cross-site tracking.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-medium text-forest">
                7. Contact Us
              </h2>
              <p className="mt-3">
                If you have questions about this Privacy Policy or wish to
                request updates or deletion of messages you shared directly with
                us, please contact {businessConfig.name}:
              </p>
              <div className="mt-4 rounded-2xl border border-sand bg-cream p-5 text-sm text-charcoal">
                <p className="font-semibold text-forest">
                  {businessConfig.name}
                </p>
                <p className="mt-1">{businessConfig.location.fullAddress}</p>
                <p className="mt-2 flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-gold-deep" />
                  <a
                    href={businessConfig.phoneHref}
                    className="font-medium text-forest underline underline-offset-2"
                  >
                    {businessConfig.phoneDisplay}
                  </a>
                </p>
                <p className="mt-1">
                  WhatsApp:{" "}
                  <a
                    href={businessConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-forest underline underline-offset-2"
                  >
                    {businessConfig.whatsappUrl}
                  </a>
                </p>
              </div>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
