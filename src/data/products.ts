import { asset } from "@/lib/utils";

export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  description: string;
  features: string[];
  image: string;
  tags: string[];
  rating: number;
  reviewCount: number;
  badge?: "bestseller" | "new" | "sale";
}

export const products: Product[] = [
  {
    id: "lamp-edison-classic",
    name: "Edison Classic",
    price: 4990,
    oldPrice: 6490,
    description:
      "Классический светильник с лампой Эдисона в латунном корпусе. Тёплый янтарный свет создаёт уютную атмосферу.",
    features: ["Лампа Эдисона в комплекте", "Латунный корпус", "Диммер", "Высота 42 см"],
    image: asset("/placeholder-lamp-1.svg"),
    tags: ["ретро", "диммер", "латунь"],
    rating: 4.9,
    reviewCount: 127,
    badge: "bestseller",
  },
  {
    id: "lamp-banker-green",
    name: "Banker's Green",
    price: 5990,
    oldPrice: 7490,
    description:
      "Зелёный банковский светильник — икона стиля арт-деко. Стеклянный абажур мягко рассеивает свет.",
    features: ["Стеклянный абажур", "Арт-деко стиль", "Поворотный плафон", "USB-C зарядка"],
    image: asset("/placeholder-lamp-2.svg"),
    tags: ["ретро", "USB-C", "арт-деко"],
    rating: 4.8,
    reviewCount: 89,
    badge: "new",
  },
  {
    id: "lamp-industrial-arm",
    name: "Industrial Arm",
    price: 3990,
    description:
      "Индустриальный светильник на гибкой ножке. Идеален для рабочего стола и мастерской.",
    features: ["Гибкая ножка", "Металлический корпус", "Сменная лампа E27", "Высота до 55 см"],
    image: asset("/placeholder-lamp-3.svg"),
    tags: ["индустриальный", "гибкая ножка"],
    rating: 4.7,
    reviewCount: 64,
  },
  {
    id: "lamp-tiffany-mini",
    name: "Tiffany Mini",
    price: 6990,
    oldPrice: 8990,
    description:
      "Миниатюрный светильник в стиле Тиффани. Витражный абажур ручной работы создаёт волшебную игру цвета.",
    features: ["Витражное стекло", "Ручная работа", "Бронзовое основание", "Компактный размер"],
    image: asset("/placeholder-lamp-4.svg"),
    tags: ["ретро", "тиффани", "витраж"],
    rating: 5.0,
    reviewCount: 42,
    badge: "sale",
  },
  {
    id: "lamp-mushroom-70s",
    name: "Mushroom 70's",
    price: 4490,
    description:
      "Легендарный «грибок» из 70-х. Мягкие формы и тёплый свет — воплощение ретро-уюта.",
    features: ["Стиль 70-х", "Мягкий рассеянный свет", "Несколько цветов", "Диммер"],
    image: asset("/placeholder-lamp-5.svg"),
    tags: ["ретро", "70-е", "диммер"],
    rating: 4.6,
    reviewCount: 78,
  },
  {
    id: "lamp-steampunk-tube",
    name: "Steampunk Tube",
    price: 7490,
    oldPrice: 9990,
    description:
      "Стимпанк-светильник из медных труб и вентилей. Уникальный предмет интерьера для смелых.",
    features: ["Медные трубы", "Ручная сборка", "USB-C зарядка", "LED лампа в комплекте"],
    image: asset("/placeholder-lamp-6.svg"),
    tags: ["стимпанк", "USB-C", "медь"],
    rating: 4.8,
    reviewCount: 35,
  },
];

export interface Bundle {
  id: string;
  name: string;
  description: string;
  items: string[];
  price: number;
  oldPrice: number;
  savings: string;
  badge?: string;
}

export const bundles: Bundle[] = [
  {
    id: "bundle-duo",
    name: "Комплект «Дуэт»",
    description: "2 светильника Edison Classic по специальной цене. Идеально для пары тумбочек.",
    items: ["Edison Classic", "Edison Classic"],
    price: 7990,
    oldPrice: 12980,
    savings: "Экономия 4 990 ₽",
    badge: "Хит",
  },
  {
    id: "bundle-gift",
    name: "Подарочная упаковка",
    description:
      "Любой светильник + премиальная подарочная коробка, открытка и лампа Эдисона в комплекте.",
    items: ["Любой светильник", "Подарочная упаковка", "Лампа Эдисона"],
    price: 990,
    oldPrice: 1990,
    savings: "Скидка 50%",
    badge: "Подарок",
  },
  {
    id: "bundle-workspace",
    name: "Рабочее место мечты",
    description: "Industrial Arm + Banker's Green — полный комплект освещения для домашнего офиса.",
    items: ["Industrial Arm", "Banker's Green"],
    price: 8490,
    oldPrice: 9980,
    savings: "Экономия 1 490 ₽",
  },
];
