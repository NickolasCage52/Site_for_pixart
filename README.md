# PixArt Lamps — Retro Desk Lamp Landing Page

Одностраничный лендинг настольных светильников в ретро стиле для рынка РФ. Next.js 15, TypeScript, Tailwind CSS, Framer Motion. Готов к продакшену: SEO, согласие на cookies, формы заявок, юридические страницы.

## Quick Start

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

> **Путь к проекту:** при очень длинном пути (например, с кириллицей на Windows) сборка может падать. Перенесите проект в короткий путь (например, `C:\projects\pixart`) или используйте `subst X: "путь"`.

## Структура проекта

```
src/
├── app/
│   ├── api/lead/route.ts   # API приёма заявок (mock: логирует, возвращает success)
│   ├── layout.tsx          # Метаданные, OpenGraph, canonical
│   ├── page.tsx            # Главная (JSON-LD + ClientHome)
│   ├── sitemap.ts          # sitemap.xml
│   ├── robots.ts           # robots.txt
│   ├── privacy/            # Политика конфиденциальности
│   ├── cookies/            # Политика cookies
│   ├── offer/              # Публичная оферта
│   └── delivery-return/    # Доставка и возврат
├── components/
│   ├── consent/            # CookieBanner, CookiePreferencesDialog
│   ├── DeliveryPayment.tsx # Блок «Доставка и оплата»
│   └── ...                 # Hero, USP, Quiz, CTAForm, Footer и др.
├── data/
│   ├── legal.ts            # Реквизиты, контакты, URL (замените перед публикацией)
│   ├── copy.ts             # Весь текст лендинга (RU)
│   ├── products.ts         # Каталог и комплекты
│   └── quiz-mapping.ts      # Логика подбора по квизу
├── lib/
│   ├── consent/            # consent.ts, ConsentContext.tsx
│   ├── analytics/track.ts   # События с учётом согласия на cookies
│   ├── seo.ts              # JSON-LD (Organization, Product, FAQ, Breadcrumb)
│   └── validation.ts       # Валидация формы (телефон РФ, email)
└── ...
```

## Где менять контент

### Юридические данные и контакты
**Файл:** `src/data/legal.ts`

Замените перед публикацией: название, ИП/ОГРН/ИНН, адрес, телефон, email, `siteUrl`, график работы. Эти значения подставляются в футер, юридические страницы и JSON-LD.

### Тексты лендинга
**Файл:** `src/data/copy.ts`

Секции: hero, nav, usp, products, bundles, quiz, reviews, comparison, deliveryPayment, faq, finalCta, footer, trustBadges. Редактируйте строки на русском; тон — премиальный ретро без «инфоцыганского» стиля.

### Товары и комплекты
**Файл:** `src/data/products.ts`

Продукты: name, price, oldPrice, description, features, image, tags, badge. Комплекты: name, description, items, price, oldPrice, savings.

### Логика квиза
**Файл:** `src/data/quiz-mapping.ts`

Функция `getQuizRecommendation()` подбирает товар по ответам (стиль, яркость, место, бюджет, USB-C).

## Cookie consent

- При первом заходе показывается баннер: **Принять все** / **Настроить** / **Отказаться от необязательных**.
- Выбор сохраняется в `localStorage` и cookie с версией и датой; баннер больше не показывается.
- В футере ссылка **«Настройки cookies»** открывает модальное окно с категориями: Необходимые (всегда), Аналитика, Маркетинг.
- Скрипты аналитики/маркетинга должны подключаться только при соответствующем согласии. Реализация: `src/lib/analytics/track.ts` проверяет согласие перед отправкой событий; по умолчанию реальные трекеры не подключены.

## Аналитика (с учётом согласия)

- События отправляются через `track(eventName, payload)` из `@/lib/utils` (реэкспорт из `@/lib/analytics/track`).
- События уходят только если пользователь разрешил категорию «Аналитика» в настройках cookies.
- Чтобы подключить реальную аналитику (Яндекс.Метрика, GA и т.д.):
  1. В `src/lib/analytics/track.ts` в функции `send()` добавьте вызов вашего счётчика (например, `ym(ID, 'reachGoal', eventName)`).
  2. Загружайте скрипт счётчика только после проверки `isCategoryAllowed('analytics')` (например, в layout или в компоненте после согласия), чтобы не нарушать согласие пользователя.

## Формы заявок

- **Финальная форма (CTA)** и **форма после квиза**: имя, телефон (обязательно), email (необязательно), обязательный чекбокс «Согласен на обработку персональных данных» со ссылкой на политику, необязательный чекбокс рассылки.
- Валидация: российский телефон (+7 / 8 / 10 цифр), email. Отправка на `POST /api/lead`; ответ success/error обрабатывается на клиенте.
- **API:** `src/app/api/lead/route.ts` принимает JSON, проверяет обязательные поля и согласие, логирует заявку в консоль сервера (без внешнего хранилища) и возвращает `{ success: true }` или ошибку.

## SEO

- Метаданные в `src/app/layout.tsx`: title, description, keywords, canonical, OpenGraph (в т.ч. locale ru_RU), Twitter Card.
- Добавьте изображение для соцсетей: `public/og-image.jpg` (рекомендуемый размер 1200×630).
- JSON-LD на главной: Organization, Product (хит продаж), BreadcrumbList, FAQPage. Компонент `JsonLdHome` в `src/components/JsonLdHome.tsx`.
- Генерация `sitemap.xml` и `robots.txt`: `src/app/sitemap.ts`, `src/app/robots.ts`. В production задайте `NEXT_PUBLIC_SITE_URL` для корректного canonical и sitemap URL.

## Сборка и проверки

```bash
npm run build
npm run start
```

Для продакшена запускайте `npm run start` (API-маршрут `/api/lead` работает только в режиме сервера, не при статическом экспорте).

```bash
npm run lint
npm run typecheck
```

## RELEASE checklist (перед выкладкой)

- [ ] Подставить реальные данные в `src/data/legal.ts` (ИНН, ОГРН, адрес, телефон, email, siteUrl).
- [ ] Проверить тексты в `src/data/copy.ts` и при необходимости — в `src/app/privacy`, `cookies`, `offer`, `delivery-return` (даты обновления, контакты).
- [ ] Добавить `public/og-image.jpg` (1200×630) для превью в соцсетях.
- [ ] Установить `NEXT_PUBLIC_SITE_URL` в окружении продакшена.
- [ ] Подключить реальную аналитику в `src/lib/analytics/track.ts` с учётом согласия на cookies.
- [ ] Проверить: баннер cookies при первом заходе, сохранение выбора, форма заявки (обязательный чекбокс, валидация телефона), переходы на /privacy, /cookies, /offer, /delivery-return, ссылка «Настройки cookies» в футере.
- [ ] Убедиться, что `npm run build`, `npm run lint`, `npm run typecheck` проходят.

## Theme и оформление

- Светлая/тёмная тема, переключатель «цепочка лампы», переменные в `globals.css`.
- Фоновая анимация свечей (CandleBackground) с учётом reduced motion.

## Лицензия

Частный проект. Все права защищены.
