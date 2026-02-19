# Testing Guide — PixArt Lamps

## Quick Start

```bash
# Install dependencies
npm install

# Run unit tests
npm run test

# Run E2E tests (starts dev server automatically)
npm run test:e2e

# Run everything (lint + typecheck + unit + build + e2e)
npm run ci
```

## Test Stack

| Layer | Tool | Config |
|---|---|---|
| Unit / Integration | Vitest + jsdom | `vitest.config.ts` |
| E2E | Playwright (Chromium, WebKit, Mobile) | `playwright.config.ts` |
| Assertions (unit) | `@testing-library/jest-dom` | `tests/setup.ts` |
| Accessibility (E2E) | `@axe-core/playwright` | available in E2E specs |

## Available Scripts

| Script | Description |
|---|---|
| `npm run test` | Run unit tests once |
| `npm run test:watch` | Run unit tests in watch mode |
| `npm run test:e2e` | Run all E2E tests (auto-starts dev server) |
| `npm run test:e2e:ui` | Open Playwright interactive UI |
| `npm run typecheck` | TypeScript type-check (`tsc --noEmit`) |
| `npm run lint` | ESLint via Next.js |
| `npm run ci` | Full pipeline: lint, typecheck, unit, build, e2e |

## Test Structure

```
tests/
├── setup.ts                    # Vitest setup (jest-dom matchers)
├── unit/
│   ├── quiz-mapping.test.ts    # Quiz recommendation algorithm
│   ├── validation.test.ts      # Lead form validation rules
│   ├── utils.test.ts           # formatPrice, track, cn utilities
│   └── products-data.test.ts   # Data integrity checks
└── e2e/
    ├── smoke.spec.ts           # Page load, sections, product/bundle rendering
    ├── navigation.spec.ts      # Anchor link scroll behavior
    ├── theme.spec.ts           # Light/dark toggle, persistence, system preference
    ├── mobile-sticky.spec.ts   # Sticky CTA bar on mobile viewport
    ├── quiz.spec.ts            # Full quiz flow, validation, form submission
    ├── reduced-motion.spec.ts  # Canvas animation respects prefers-reduced-motion
    └── faq.spec.ts             # FAQ accordion, comparison table responsiveness
```

## Data-testid Selectors

All interactive elements have stable `data-testid` attributes for resilient test selectors:

| Selector | Component | Purpose |
|---|---|---|
| `theme-toggle` | ThemeToggle | Light/dark switch button |
| `candle-background` | CandleBackground | Canvas element |
| `candle-toggle` | CandleBackground | Animation on/off button |
| `sticky-cta` | StickyCTA | Mobile bottom bar container |
| `sticky-cta-buy` | StickyCTA | "Купить хит" link |
| `sticky-cta-quiz` | StickyCTA | "Подобрать" link |
| `quiz-container` | Quiz | Section wrapper |
| `quiz-start` | Quiz | "Начать подбор" button |
| `quiz-options` | Quiz | Options grid per step |
| `quiz-option-{value}` | Quiz | Individual option button |
| `quiz-next` | Quiz | "Далее" / "Показать результат" |
| `quiz-back` | Quiz | "Назад" button |
| `quiz-get-offer` | Quiz | "Получить предложение" (result state) |
| `quiz-lead-form` | Quiz | Lead capture form container |
| `lead-form-name` | Quiz | Name input |
| `lead-form-phone` | Quiz | Phone input |
| `lead-form-email` | Quiz | Email input |
| `lead-form-submit` | Quiz | Form submit button |
| `quiz-success` | Quiz | Success confirmation |
| `product-list` | ProductGrid | Products grid container |
| `product-card-{id}` | ProductGrid | Individual product card |
| `bundles-list` | Bundles | Bundles grid container |
| `bundle-card-{id}` | Bundles | Individual bundle card |
| `footer` | Footer | Footer element |

Section anchors use HTML `id` attributes: `#hero`, `#usp`, `#products`, `#bundles`, `#quiz`, `#reviews`, `#comparison`, `#faq`, `#cta`, `#footer`.

## Viewing Reports

After E2E tests run, Playwright generates an HTML report:

```bash
npx playwright show-report
```

On CI, reports are uploaded as artifacts when tests fail.

## Updating Tests When Copy Changes

Tests intentionally avoid brittle text assertions. Instead of matching exact Russian copy strings, they use:

- **`data-testid` selectors** for finding elements
- **Structural assertions** (element count, visibility, attribute values)
- **Behavioral assertions** (disabled state, scroll position, class presence)

The few text assertions that exist (e.g., "Введите имя" validation messages) match the validation module in `src/lib/validation.ts`, not the copy file. If you change validation messages, update both.

## E2E Tips

- **`waitForLoadState("networkidle")`** does NOT work with Next.js dev server (HMR WebSocket keeps connections alive). All tests use `domcontentloaded` instead.
- **SectionReveal animations** make off-screen elements invisible. Tests use `scrollIntoViewIfNeeded()` + `waitForTimeout()` to ensure elements animate in before interaction.
- **Playwright projects**: `chromium` (desktop), `webkit` (desktop Safari), `mobile` (iPhone 12 via WebKit). The `mobile` project requires WebKit browser installed.

## CI Pipeline

The GitHub Actions workflow (`.github/workflows/ci.yml`) runs:

1. **lint-typecheck-unit** — lint, typecheck, unit tests
2. **build** — production build (depends on step 1)
3. **e2e** — Playwright tests per browser project, with artifact upload on failure (depends on step 2)
