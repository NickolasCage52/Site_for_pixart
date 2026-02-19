import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const title = "PixArt Lamps — Настольные светильники в ретро стиле";
const description =
  "Авторские настольные светильники с лампами Эдисона, латунью и витражным стеклом. Доставка по России. Гарантия 2 года. Оплата картой, СБП, МИР.";

const siteOrigin =
  typeof process.env.NEXT_PUBLIC_SITE_URL === "string" && process.env.NEXT_PUBLIC_SITE_URL
    ? process.env.NEXT_PUBLIC_SITE_URL
    : "https://pixart-lamps.ru";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: title,
    template: "%s | PixArt Lamps",
  },
  description,
  keywords: [
    "светильники ретро",
    "настольные светильники",
    "лампа эдисона",
    "купить светильник",
    "доставка по России",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    locale: "ru_RU",
    siteName: "PixArt Lamps",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "PixArt Lamps — ретро светильники" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={`${playfair.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
