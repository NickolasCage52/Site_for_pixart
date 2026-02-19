# Click Map — PixArt Lamps

Every interactive element on the site and what it does.

## Navbar

| Element | Action | Result |
|---|---|---|
| Logo (PixArt Lamps) | `track("logo_click")` | Scrolls to top |
| Nav links (Преимущества, Каталог, etc.) | `track("nav_click")` | Smooth scroll to section |
| "Подобрать светильник" (desktop CTA) | `track("nav_cta_click")` | Scroll to `#quiz` |
| Burger menu (mobile) | Toggle mobile menu | Opens/closes mobile nav |
| Mobile nav links | Close menu + scroll | Smooth scroll to section |

## Hero

| Element | Action | Result |
|---|---|---|
| "Выбрать светильник" (primary CTA) | `track("hero_cta_primary")` | Scroll to `#products` |
| "Пройти подбор за 30 сек" (secondary) | `track("hero_cta_secondary")` | Scroll to `#quiz` |
| Trust badges (Гарантия, Доставка, etc.) | `openDialog("delivery")` | Opens Delivery/Terms dialog |

## Theme Toggle

| Element | Action | Result |
|---|---|---|
| Lamp switch toggle | `toggleTheme()` | Switches light/dark, persists to localStorage |

## Product Grid

| Element | Action | Result |
|---|---|---|
| "Подробнее" (product card) | `openDialog("product-details", { product })` | Opens Product Details dialog |
| "Купить" (product card) | `openDialog("quick-buy", { product })` | Opens Quick Buy dialog |

## Bundles

| Element | Action | Result |
|---|---|---|
| "Заказать комплект" | `openDialog("quick-buy", { bundle })` | Opens Quick Buy dialog for bundle |

## Quiz

| Element | Action | Result |
|---|---|---|
| "Начать подбор" | Start quiz | Shows step 1 |
| Option buttons | Select answer | Highlights selected, enables Next |
| "Далее" / "Показать результат" | Next step or show result | Advances quiz |
| "Назад" | Previous step | Goes back |
| "Получить предложение" | Show lead form | Opens lead capture form |
| Lead form submit | Validate + mock submit | Shows success state |
| "политикой конфиденциальности" link | `openDialog("policy")` | Opens Privacy Policy dialog |

## Reviews

| Element | Action | Result |
|---|---|---|
| Trust badges | `openDialog("delivery")` | Opens Delivery/Terms dialog |

## FAQ

| Element | Action | Result |
|---|---|---|
| Question rows | Toggle accordion | Expand/collapse answer |

## CTA Form

| Element | Action | Result |
|---|---|---|
| "Оставить заявку" submit | Validate + mock submit | Shows success state |
| "политикой конфиденциальности" link | `openDialog("policy")` | Opens Privacy Policy dialog |

## Sticky CTA (mobile)

| Element | Action | Result |
|---|---|---|
| "Купить хит" | `openDialog("quick-buy", { product: featured })` | Opens Quick Buy for bestseller |
| "Подобрать" | Scroll to `#quiz` | Smooth scroll to quiz section |

## Footer

| Element | Action | Result |
|---|---|---|
| Phone number | `tel:` link | Opens dialer |
| Email | `mailto:` link | Opens email client |
| Nav links | Scroll | Smooth scroll to section |
| "Подобрать светильник" | Scroll | Smooth scroll to `#quiz` |
| "Политика конфиденциальности" | `openDialog("policy", { tab: "policy" })` | Opens Privacy Policy dialog |
| "Публичная оферта" | `openDialog("policy", { tab: "oferta" })` | Opens Public Offer dialog |

## Dialogs

| Dialog | Trigger | Contents |
|---|---|---|
| Quick Buy | Product/Bundle buy buttons, Sticky CTA | Product info + phone input → mock order confirmation |
| Product Details | "Подробнее" button | Full product info + features + Buy CTA |
| Privacy Policy | Footer link, form links | Policy text |
| Public Offer | Footer link | Offer text |
| Delivery & Terms | Trust badges | Delivery, warranty, return info |

All dialogs: close via X button, Esc key, or overlay click. Body scroll locked while open.

## Toast Notifications

Toasts appear top-right after successful Quick Buy order confirmation.

## Analytics

All interactions call `track(eventName, payload)` — a console stub in `lib/utils.ts`.
