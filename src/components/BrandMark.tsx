import React from "react";

interface BrandMarkProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
  showSubtitle?: boolean;
}

export function BrandMark({
  variant = "dark",
  size = "md",
  showSubtitle = false,
}: BrandMarkProps) {
  const isLight = variant === "light";
  const boxSize = size === "sm" ? "h-9 w-9" : "h-10 w-10";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`${boxSize} relative inline-flex shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
          isLight
            ? "border-gold/65 bg-forest/55 text-ivory"
            : "border-gold/70 bg-forest text-ivory"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-5 w-5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.5 9.25H21.5M10.5 9.25V22.75M10.5 16H19M10.5 22.75H21.5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="21.5" cy="16" r="1.45" fill="#C6A46C" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.2rem] font-medium tracking-[0.02em] sm:text-[1.32rem] ${
            isLight ? "text-ivory" : "text-forest"
          }`}
        >
          Edris Mobile Massage
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 text-[0.65rem] font-medium tracking-[0.22em] uppercase ${
              isLight ? "text-gold-light/90" : "text-gold-deep"
            }`}
          >
            Accra, Ghana
          </span>
        )}
      </span>
    </span>
  );
}
