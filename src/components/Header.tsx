"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { businessConfig, navigationLinks } from "@/config/business";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface HeaderProps {
  /** Render the opaque light bar immediately (used on legal/sub-pages). */
  solid?: boolean;
}

export function Header({ solid = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(solid);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (solid) {
      setScrolled(true);
      return;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [solid]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isLightHeader = scrolled || mobileOpen;
  const whatsappHref = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isLightHeader
            ? "border-b border-sand/70 bg-ivory/95 py-3 shadow-[0_8px_30px_rgba(19,42,33,0.06)] backdrop-blur-md"
            : "border-b border-ivory/12 bg-forest/30 py-4 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link
            href="/#home"
            aria-label={`${businessConfig.name} — Home`}
            className="rounded-lg focus-visible:outline-offset-4"
            onClick={() => setMobileOpen(false)}
          >
            <BrandMark variant={isLightHeader ? "dark" : "light"} size="sm" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-8"
          >
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[0.84rem] font-medium tracking-[0.04em] transition-colors duration-200 ${
                  isLightHeader
                    ? "text-charcoal/85 hover:text-forest"
                    : "text-ivory/90 hover:text-gold-light"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={businessConfig.phoneHref}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium tracking-[0.03em] transition-colors ${
                isLightHeader
                  ? "text-forest hover:bg-beige/70"
                  : "text-ivory/90 hover:bg-ivory/10"
              }`}
              aria-label={`Call ${businessConfig.phoneDisplay}`}
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              <span>{businessConfig.phoneDisplay}</span>
            </a>
            <Link
              href="/#contact"
              className={`inline-flex items-center justify-center rounded-full px-6 py-2.5 text-[0.82rem] font-semibold tracking-[0.06em] uppercase transition-all duration-300 ${
                isLightHeader
                  ? "bg-forest text-ivory shadow-sm hover:bg-forest-light"
                  : "bg-gold text-forest shadow-sm hover:bg-gold-light"
              }`}
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/#contact"
              className={`rounded-full px-3.5 py-1.5 text-[0.72rem] font-semibold tracking-[0.06em] uppercase transition-colors sm:px-4 sm:py-2 ${
                isLightHeader
                  ? "bg-forest text-ivory hover:bg-forest-light"
                  : "bg-gold text-forest hover:bg-gold-light"
              }`}
            >
              Book Now
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                isLightHeader
                  ? "border-sand bg-cream text-forest hover:bg-beige"
                  : "border-ivory/25 bg-forest/40 text-ivory hover:bg-forest/70"
              }`}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-forest/55 backdrop-blur-xs transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Slide-Out Drawer */}
      <aside
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-y-0 right-0 z-50 flex w-[85vw] max-w-sm flex-col justify-between border-l border-sand bg-ivory px-6 py-6 shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-sand/70 pb-5">
            <BrandMark variant="dark" size="sm" showSubtitle />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand bg-cream text-forest transition-colors hover:bg-beige"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile links" className="mt-6 flex flex-col gap-1">
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl px-3.5 py-3.5 font-display text-2xl font-medium text-forest transition-colors hover:bg-cream"
              >
                <span>{item.label}</span>
                <span className="text-xs text-gold" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="space-y-3 border-t border-sand/70 pt-5">
          <Link
            href="/#contact"
            onClick={() => setMobileOpen(false)}
            className="flex w-full items-center justify-center rounded-full bg-forest px-6 py-3.5 text-xs font-semibold tracking-[0.12em] text-ivory uppercase transition-colors hover:bg-forest-light"
          >
            Book Your Massage
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-forest/20 bg-cream px-5 py-3 text-xs font-semibold tracking-[0.06em] text-forest transition-colors hover:bg-beige"
          >
            <WhatsAppIcon className="h-4 w-4 text-forest" />
            <span>Chat on WhatsApp</span>
          </a>
          <a
            href={businessConfig.phoneHref}
            className="flex w-full items-center justify-center gap-2 py-2 text-xs font-medium text-charcoal-muted transition-colors hover:text-forest"
          >
            <Phone className="h-3.5 w-3.5 text-gold-deep" />
            <span>Call {businessConfig.phoneDisplay}</span>
          </a>
          <p className="text-center text-[0.7rem] text-charcoal-muted">
            {businessConfig.location.fullAddress} · {businessConfig.hours.summary}
          </p>
        </div>
      </aside>
    </>
  );
}
