/**
 * Юридические и контактные данные (замените на реальные перед публикацией).
 */

export const legal = {
  companyName: "PixArt Lamps",
  operatorName: "ИП Иванов И.И.",
  inn: "123456789012",
  ogrn: "123456789012345",
  address: "Москва, ул. Примерная, д. 1",
  phone: "+7 (999) 123-45-67",
  email: "hello@pixart-lamps.ru",
  /** График работы (текст для футера и страниц) */
  workingHours: "Пн–Пт: 9:00–20:00, Сб–Вс: 10:00–18:00 (МСК)",
  /** Гарантия на товар */
  warranty: "2 года на корпус и электрику",
  /** Срок возврата */
  returnDays: 14,
  /** Сайт (для canonical и JSON-LD) */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://pixart-lamps.ru",
} as const;
