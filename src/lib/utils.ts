import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}

export function track(eventName: string, payload?: Record<string, unknown>) {
  if (typeof window !== "undefined") {
    console.log(`[Analytics] ${eventName}`, payload);
  }
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}
