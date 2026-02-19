# PixArt Lamps — Retro Desk Lamp Landing Page

High-converting one-page landing site for retro-style desk lamps ("настольные светильники"). Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Note:** If your project path is very long (common with Cyrillic directory names on Windows), the build may fail due to Windows path length limits. To build, either:
> - Move the project to a shorter path (e.g., `C:\projects\pixart`)
> - Or use `subst X: "your\long\path"` to map a drive letter

## Project Structure

```
src/
├── app/
│   ├── globals.css     # Design tokens, theme variables, paper texture
│   ├── layout.tsx      # Root layout with fonts
│   └── page.tsx        # Main page composing all sections
├── components/
│   ├── CandleBackground.tsx  # Canvas-based floating candles
│   ├── ThemeProvider.tsx      # Light/dark theme context
│   ├── ThemeToggle.tsx        # Lamp switch toggle
│   ├── Navbar.tsx             # Fixed navigation
│   ├── Hero.tsx               # Hero with CTAs
│   ├── USP.tsx                # Unique selling propositions
│   ├── ProductGrid.tsx        # Product cards
│   ├── Bundles.tsx            # Bundle/offer cards
│   ├── Quiz.tsx               # Multi-step quiz + lead form
│   ├── Reviews.tsx            # Customer reviews
│   ├── Comparison.tsx         # vs. table
│   ├── FAQ.tsx                # Accordion
│   ├── CTAForm.tsx            # Final lead capture
│   ├── StickyCTA.tsx          # Mobile sticky bottom bar
│   ├── SectionReveal.tsx      # Scroll-triggered animations
│   └── Footer.tsx             # Footer with contacts
├── data/
│   ├── products.ts      # Product catalog & bundles (edit here)
│   ├── copy.ts          # All text/copy in Russian (edit here)
│   └── quiz-mapping.ts  # Quiz recommendation logic
├── hooks/
│   └── use-reduced-motion.ts
└── lib/
    └── utils.ts         # cn(), track(), formatPrice()
```

## Where to Edit Content

### Products & Bundles
Edit `src/data/products.ts`. Each product has:
- `name`, `price`, `oldPrice`, `description`, `features`, `tags`
- `image` — path to SVG/PNG in `/public/`
- `badge` — `"bestseller"`, `"new"`, or `"sale"`

### All Copy (text)
Edit `src/data/copy.ts`. Sections: hero, USP, products, bundles, quiz, reviews, comparison, FAQ, footer, etc.

### Quiz Logic
Edit `src/data/quiz-mapping.ts`. The `getQuizRecommendation()` function scores products by matching quiz answers against tags, features, price range, and USB-C support.

### Images
Replace SVG files in `public/placeholder-lamp-*.svg` with your product photos. Use Next.js `<Image>` for optimization.

## Theme System

- **Light mode:** Warm paper background, sepia/teal/orange accents
- **Dark mode:** Night room vibe with lamp glow effects
- Toggle uses a "lamp pull-chain" metaphor
- Theme persists via `localStorage`, defaults to system preference
- CSS variables in `globals.css` define all color tokens

## Candle Background

Canvas-based floating candle animation with:
- Parallax scroll effect
- Theme-aware glow (stronger in dark mode)
- Reduced motion support (auto-disabled if OS prefers reduced motion)
- Manual toggle button in bottom-left corner

## Analytics

Stub function `track(eventName, payload)` in `src/lib/utils.ts`. Replace with your analytics provider (e.g., Amplitude, Mixpanel, PostHog). Events are logged to console in development.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4** (with CSS variables)
- **Framer Motion** (animations)
- **Lucide React** (icons)
- **next/font** (Playfair Display + Inter)

## Build

```bash
npm run build
npm run start
```

## License

Private project. All rights reserved.
