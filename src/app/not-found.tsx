import Link from "next/link";
import React from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { businessConfig } from "@/config/business";

export default function NotFound() {
  return (
    <>
      <Header solid />
      <main
        id="main-content"
        className="flex min-h-[75vh] items-center justify-center bg-cream px-5 pt-28 pb-20 text-center"
      >
        <div className="max-w-lg">
          <p className="text-xs font-semibold tracking-[0.24em] text-gold-deep uppercase">
            Page Not Found
          </p>
          <h1 className="mt-4 font-display text-5xl font-normal text-forest sm:text-6xl">
            Let Us Guide You Back
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-base">
            The page you requested could not be found. Return to our homepage or
            message {businessConfig.name} directly on WhatsApp.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="rounded-full bg-forest px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-ivory uppercase transition-colors hover:bg-forest-light"
            >
              Return Home
            </Link>
            <a
              href={businessConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-sand bg-ivory px-7 py-3.5 text-xs font-semibold tracking-[0.1em] text-forest uppercase transition-colors hover:border-forest"
            >
              WhatsApp {businessConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
