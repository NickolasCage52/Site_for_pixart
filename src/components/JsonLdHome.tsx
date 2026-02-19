import { legal } from "@/data/legal";
import { products } from "@/data/products";
import { siteCopy } from "@/data/copy";
import {
  organizationJsonLd,
  productJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/lib/seo";

export function JsonLdHome() {
  const base = legal.siteUrl;
  const featured = products.find((p) => p.badge === "bestseller") ?? products[0];
  const breadcrumbs = [
    { name: "Главная", url: base },
    { name: "Каталог", url: `${base}/#products` },
  ];
  const faqItems = siteCopy.faq.items.map((item) => ({ q: item.q, a: item.a }));

  return (
    <div data-jsonld-root hidden aria-hidden="true">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd(featured, base)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(breadcrumbs)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd(faqItems)),
        }}
      />
    </div>
  );
}
