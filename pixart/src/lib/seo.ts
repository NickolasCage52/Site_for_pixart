import { legal } from "@/data/legal";
import type { Product } from "@/data/products";

export interface FAQItem {
  q: string;
  a: string;
}

/** Organization / LocalBusiness для JSON-LD */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: legal.companyName,
    description: "Авторские настольные светильники в ретро стиле с лампами Эдисона. Доставка по России.",
    url: legal.siteUrl,
    telephone: legal.phone,
    email: legal.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Москва",
      streetAddress: legal.address,
      addressCountry: "RU",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "20:00",
    },
  };
}

/** Product JSON-LD для одной карточки (например, хитовой модели) */
export function productJsonLd(product: Product, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: url.startsWith("http") ? product.image : `${legal.siteUrl}${product.image}`,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "RUB",
      availability: "https://schema.org/InStock",
    },
    aggregateRating: product.rating
      ? {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.reviewCount ?? 0,
        }
      : undefined,
  };
}

/** BreadcrumbList для главной с якорями */
export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** FAQPage JSON-LD */
export function faqJsonLd(faqItems: FAQItem[], baseUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
