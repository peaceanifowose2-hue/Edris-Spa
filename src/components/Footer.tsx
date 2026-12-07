import Link from "next/link";
import React from "react";
import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { businessConfig, navigationLinks } from "@/config/business";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const activeSocialLinks = businessConfig.socialLinks.filter((item) =>
    item.url.trim().startsWith("https://")
  );
  const whatsappHref = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <footer className="border-t border-gold/25 bg-forest text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/#home" aria-label={businessConfig.name}>
              <BrandMark variant="light" showSubtitle />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-[1.8] text-ivory/76">
              {businessConfig.shortDescription}
            </p>
            <p className="mt-4 font-display text-base text-gold-light italic">
              {businessConfig.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[0.72rem] font-semibold tracking-[0.22em] text-gold-light uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/80 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[0.72rem] font-semibold tracking-[0.22em] text-gold-light uppercase">
              Contact &amp; Hours
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-ivory/80">
              <li>
                <a
                  href={businessConfig.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-light"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>{businessConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-light"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-gold" />
                  <span>WhatsApp: {businessConfig.whatsappDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>{businessConfig.location.fullAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>{businessConfig.hours.fullText}</span>
              </li>
            </ul>
          </div>

          {/* Social & Legal Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[0.72rem] font-semibold tracking-[0.22em] text-gold-light uppercase">
              Connect
            </h3>
            {activeSocialLinks.length > 0 ? (
              <ul className="mt-5 space-y-2.5 text-sm">
                {activeSocialLinks.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-ivory/80 transition-colors hover:text-gold-light"
                    >
                      <span>{social.platform}</span>
                      <ExternalLink
                        className="h-3 w-3 opacity-70"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-5 space-y-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-forest-soft px-4 py-2 text-xs font-medium text-gold-light transition-colors hover:border-gold hover:bg-forest-light"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
                <p className="text-xs leading-relaxed text-ivory/58">
                  Additional social media links can be added in business
                  configuration.
                </p>
              </div>
            )}

            <h3 className="mt-8 text-[0.72rem] font-semibold tracking-[0.22em] text-gold-light uppercase">
              Legal
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-ivory/80 transition-colors hover:text-gold-light"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-ivory/80 transition-colors hover:text-gold-light"
                >
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar — extra bottom padding on mobile keeps copy clear of floating AI button */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/15 pt-7 pb-14 text-center text-xs text-ivory/65 sm:flex-row sm:pb-0 sm:text-left">
          <p>{businessConfig.copyright}</p>
          <p>
            Mobile Massage Therapy · {businessConfig.location.fullAddress}
          </p>
        </div>
      </div>
    </footer>
  );
}
