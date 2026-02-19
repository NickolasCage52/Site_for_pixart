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

export const metadata: Metadata = {
  title: "PixArt Lamps — Настольные светильники в ретро стиле",
  description:
    "Авторские настольные светильники с лампами Эдисона, латунью и витражным стеклом. Доставка по всей России. Гарантия 2 года.",
  keywords: "светильники, ретро, лампа эдисона, настольная лампа, купить светильник",
  openGraph: {
    title: "PixArt Lamps — Настольные светильники в ретро стиле",
    description: "Авторские настольные светильники с лампами Эдисона. Доставка по всей России.",
    type: "website",
  },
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
