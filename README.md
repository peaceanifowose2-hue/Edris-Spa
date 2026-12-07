# Edris Mobile Massage — Official Website

Premium, production-ready website for **Edris Mobile Massage**, a mobile massage therapy service based at **Gab Moro, Accra, Ghana**, featuring instant WhatsApp booking enquiries and a secure, server-side **AI Receptionist** powered by Google’s Gemini API (`@google/genai`).

- **Live Website (Vercel):** `https://edris-mobile-massage.vercel.app`
- **GitHub Repository:** `https://github.com/peaceanifowose2-hue/Edris-Spa`
- **Official Phone & WhatsApp:** `+233 57 051 5128` (`https://wa.me/233570515128`)
- **Location:** Gab Moro, Accra, Ghana
- **Availability:** 24 hours daily, subject to appointment confirmation

---

## Features

- **Luxury Wellness Design System:** Deep forest green (`#132A21`), champagne gold (`#C6A46C`), ivory (`#FCFBF7`), warm cream (`#F6F1E7`), beige accents (`#EBE2D3`), and dark charcoal typography (`Cormorant Garamond` + `Plus Jakarta Sans`).
- **Complete Landing Architecture:** Sticky responsive header with mobile slide-out drawer, full-bleed Hero section, About section, editable Massage Services grid (clearly labelling proposed unconfirmed categories), 4-step How It Works band, Why Choose Us highlights, Location & Editable Map section with area-availability WhatsApp enquiry, verified Google Rating (`5.0/5 from 1 review`) with editable genuine testimonials container, and comprehensive Footer with Privacy Policy & Terms pages.
- **WhatsApp Booking & Direct Call Integration:** Validated interactive booking form that generates a clean, formatted WhatsApp message prefilled for `+233 57 051 5128`, with a copyable preview fallback and explicit disclosure that submitting an enquiry does **not** automatically confirm an appointment. Direct `tel:+233570515128` links throughout.
- **Gemini-Powered AI Receptionist (`/api/chat`):**
  - Floating branded chat launcher at the bottom-right corner of every page.
  - Responsive chat dialog with welcome message, starter prompt chips, timestamps, animated typing indicator, session history (`sessionStorage`), minimise, reset, and close controls.
  - Strict server-side `GEMINI_API_KEY` handling (never exposed to browser JS or `NEXT_PUBLIC_` variables).
  - Centralized model configuration (`src/lib/gemini-config.ts`, defaulting to `gemini-3.5-flash` via `@google/genai`).
  - Dynamic knowledge base (`src/config/ai-knowledge.ts`) synchronized with `business.ts` and `services.ts`, enforcing strict truthfulness rules (never fabricates prices, durations, credentials, medical advice, or confirmed bookings).
  - Request payload validation, body-size limits (`24 KB`), timeout protection (`25s`), and sliding-window per-IP rate limiting.
  - Graceful fallback when `GEMINI_API_KEY` is missing: the site works normally and the chat presents a helpful message with a prefilled WhatsApp button (`https://wa.me/233570515128`).
- **Admin-Friendly Configuration:** Update services, prices, durations, hours, social links, map URL, and genuine reviews from `src/config/business.ts` and `src/config/services.ts` without modifying React components.
- **SEO Ready:** Metadata, Open Graph & Twitter tags, semantic HTML, verified-only `LocalBusiness` / `HealthAndBeautyBusiness` JSON-LD structured data, dynamic `/sitemap.xml`, and `/robots.txt`.

---

## Technology Stack

- **Framework:** Next.js 15 (App Router) + React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **AI SDK:** Official Google GenAI SDK (`@google/genai`)
- **Hosting:** Vercel
- **Source Control:** GitHub

---

## Project Structure

```text
├── public/
│   └── images/                  # Optimised photography assets
├── src/
│   ├── app/
│   │   ├── api/chat/route.ts    # Secure server-side Gemini API endpoint
│   │   ├── privacy-policy/      # Privacy Policy page
│   │   ├── terms/               # Terms and Conditions page
│   │   ├── globals.css          # Theme tokens & smooth animations
│   │   ├── icon.svg             # Branded favicon
│   │   ├── layout.tsx           # Fonts, SEO metadata, JSON-LD, AI widget
│   │   ├── not-found.tsx        # Custom 404 page
│   │   ├── page.tsx             # Main landing page
│   │   ├── robots.ts            # robots.txt generator
│   │   └── sitemap.ts           # sitemap.xml generator
│   ├── components/              # Reusable section & UI components
│   ├── config/
│   │   ├── ai-knowledge.ts      # AI knowledge base & strict prompt rules
│   │   ├── business.ts          # Core business details, hours, reviews, socials
│   │   └── services.ts          # Editable massage services, prices, durations
│   └── lib/
│       ├── gemini-config.ts     # Single server-side Gemini model config
│       ├── rate-limit.ts        # Sliding-window IP rate limiter
│       └── whatsapp.ts          # WhatsApp URL & booking message builders
├── .env.example                 # Safe environment variable template
├── next.config.ts               # Image optimisation & security headers
└── package.json
```

---

## Local Development Setup

### 1. Clone and install dependencies

```bash
git clone https://github.com/peaceanifowose2-hue/Edris-Spa.git
cd Edris-Spa
npm install
```

### 2. Configure local environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Add your Google Gemini API key inside `.env.local` (never commit `.env.local` to Git):

```env
GEMINI_API_KEY=your_real_gemini_api_key_here
GEMINI_MODEL=gemini-3.5-flash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> Note: The website also runs cleanly **without** `GEMINI_API_KEY`. In that state, every page, form, and WhatsApp link functions normally, and the AI Receptionist gracefully directs visitors to WhatsApp (`+233 57 051 5128`).

### 3. Run the development server

```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

### 4. Production build & checks

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## Environment Variables & Google Gemini API Setup

| Variable | Required | Scope | Description |
| --- | --- | --- | --- |
| `GEMINI_API_KEY` | Yes (for live AI replies) | Server-only (`Production`, `Preview`, `Development`) | API key created in [Google AI Studio](https://aistudio.google.com/apikey). **Never** use `NEXT_PUBLIC_GEMINI_API_KEY`. |
| `GEMINI_MODEL` | Optional | Server-only | Overrides the default Gemini model (`gemini-3.5-flash`) configured in `src/lib/gemini-config.ts`. |
| `NEXT_PUBLIC_SITE_URL` | Optional | Public | Canonical site URL used in Open Graph tags, JSON-LD, sitemap, and `robots.txt` (defaults to `https://edris-mobile-massage.vercel.app`). |

### How to Add `GEMINI_API_KEY` in Vercel and Redeploy

1. Get your API key from **Google AI Studio**: `https://aistudio.google.com/apikey`.
2. Open your **Vercel Dashboard** → select the **edris-mobile-massage** project.
3. Navigate to **Settings → Environment Variables**.
4. Click **Add New**:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** *(paste your Gemini API key)*
   - **Environments:** Check **Production** (and optionally **Preview** and **Development**).
   - **Type:** Keep encrypted / sensitive (do **not** mark public).
5. Click **Save**.
6. **Trigger a Redeploy** so the serverless API route picks up the new variable:
   - Go to **Deployments** tab → open the `⋯` menu on the latest **Production** deployment → click **Redeploy** (keep cache disabled if you want a fresh build).
7. Verify the AI status endpoint: visit `https://edris-mobile-massage.vercel.app/api/chat` in your browser — confirm `"configured": true`, then send a test message inside the floating **AI Receptionist** chat bubble.

### Changing the Gemini Model

You can update the model either by:
- Setting the `GEMINI_MODEL` environment variable in Vercel (recommended), **or**
- Updating the single default string in `src/lib/gemini-config.ts`.

---

## WhatsApp Integration Details

All WhatsApp links route strictly to the verified official number **`+233 57 051 5128`** (`https://wa.me/233570515128`) through reusable builders in `src/lib/whatsapp.ts`:

- **Hero & General Enquiry CTAs:** Prefilled general greeting for Accra mobile massage enquiries.
- **Service Card “Book Now” Buttons:** Prefilled message identifying the exact selected massage category (and noting whether it is a proposed category awaiting confirmation).
- **Area Availability Checker:** Prefilled message asking whether mobile visits cover the visitor’s entered location.
- **Interactive Booking Form:** Validates required fields, builds a structured bullet-point enquiry summary (name, phone, service, readable date, 12-hour time, location, notes), opens WhatsApp, and renders an in-page copyable preview in case a browser blocks popups.
- **AI Receptionist Handoff:** Automatically surfaces a **Continue on WhatsApp** button whenever the assistant generates a booking enquiry summary or encounters an unavailable state.

---

## How to Update Business Details, Services & Prices

### Updating Core Business Details (`src/config/business.ts`)

Edit `src/config/business.ts` to change:
- Phone / WhatsApp number (currently `+233 57 051 5128`)
- Email address (optional)
- Location address, Google Maps embed URL (`mapEmbedUrl`), and `additionalServiceAreas`
- Operating hours
- Verified Google rating / review count and `googleBusinessProfileUrl`
- Genuine written customer `testimonials` (leave empty or add only authentic client reviews)
- Official `socialLinks` (Instagram, Facebook, TikTok — links appear in the footer automatically once populated with `https://...` URLs)

### Updating Massage Services, Prices & Durations (`src/config/services.ts`)

Each service object looks like:

```ts
{
  id: "swedish-massage",
  slug: "swedish-massage",
  name: "Swedish Massage",
  image: "/images/service-swedish.jpg",
  imageAlt: "...",
  description: "...",
  duration: "60 minutes",   // Change from null once confirmed
  price: "GHS 450",         // Change from null once confirmed
  verified: true,           // Change from false to remove "Proposed Category" badge
}
```

Both the **website cards** and the **AI Receptionist knowledge base** update automatically from these two files—just commit, push, and redeploy on Vercel.

---

## How to Replace Website Images

Replace any file inside `public/images/` keeping the same filename (or update its path in `src/config/services.ts` / components):

| File | Used In | Recommended Aspect Ratio |
| --- | --- | --- |
| `public/images/hero-massage.jpg` | Hero background | 16:9 wide landscape |
| `public/images/about-massage.jpg` | About section | 4:5 vertical portrait |
| `public/images/service-swedish.jpg` | Swedish Massage card | 4:3 landscape |
| `public/images/service-deep-tissue.jpg` | Deep Tissue card | 4:3 landscape |
| `public/images/service-aromatherapy.jpg` | Aromatherapy card | 4:3 landscape |
| `public/images/service-hot-stone.jpg` | Hot Stone card | 4:3 landscape |
| `public/images/service-relaxation.jpg` | Relaxation card | 4:3 landscape |
| `public/images/service-couples.jpg` | Couples Massage card | 4:3 landscape |

Next.js `<Image>` automatically serves optimised WebP/AVIF variants sized per viewport.

---

## Vercel Deployment Instructions

1. Push the repository to GitHub (`https://github.com/peaceanifowose2-hue/Edris-Spa`).
2. Import the repository into Vercel as project **`edris-mobile-massage`**.
3. Framework preset: **Next.js** (Install: `npm ci`, Build: `npm run build`).
4. Set production branch to **`main`** (merge any active session PR into `main` to trigger automatic deployments on push).
5. Add `GEMINI_API_KEY` under **Settings → Environment Variables** and redeploy.

---

## Troubleshooting

- **AI Receptionist says “temporarily unavailable”:** Confirm `GEMINI_API_KEY` is saved in Vercel **Settings → Environment Variables** for the active environment (`Production`) and that you **redeployed** *after* adding it. Check `/api/chat` (`GET`) to confirm `"configured": true`.
- **AI Receptionist shows "temporarily unavailable" / "temporary issue":** Open `https://edris-mobile-massage.vercel.app/api/chat?diagnose=1` to run a tiny live test. It reports which model works and a redacted upstream reason (e.g. `OVERLOADED`, `INVALID_API_KEY`, `MODEL_NOT_FOUND`, `QUOTA_EXCEEDED`) without ever revealing the key. The route automatically falls back through `fallbackModels` in `src/lib/gemini-config.ts` when a model is overloaded or unavailable.
- **Gemini API returns an upstream error (401/403/404):** Verify your key is active in Google AI Studio with the Generative Language API enabled, and check that `GEMINI_MODEL` refers to a current supported model (default: `gemini-3.5-flash`).
- **WhatsApp didn’t open automatically after submitting the form:** Some mobile/desktop browsers block `window.open` popups. Use the green **Open in WhatsApp** button or **Copy Message** button shown directly inside the confirmation card.
- **Rate limit reached (`429`):** `/api/chat` limits each IP to 12 requests/minute and 60 requests/hour to prevent abuse. Wait for the countdown shown in the message or reach out via WhatsApp.
- **Google Map shows the wrong pin:** Replace `location.mapEmbedUrl` in `src/config/business.ts` with the exact embed URL copied from Google Maps (**Share → Embed a map**).

---

© 2026 Edris Mobile Massage. All Rights Reserved.
