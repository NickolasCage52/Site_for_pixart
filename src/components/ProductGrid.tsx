"use client";

import Image from "next/image";
import { Star, ShoppingCart, Eye } from "lucide-react";
import { products, type Product } from "@/data/products";
import { siteCopy } from "@/data/copy";
import { formatPrice, track } from "@/lib/utils";
import { useUI } from "@/lib/ui/ui-context";
import { SectionReveal } from "./SectionReveal";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

function ProductCard({ product, index }: { product: Product; index: number }) {
  const reducedMotion = useReducedMotion();
  const { openDialog, showToast } = useUI();

  const badgeLabels: Record<string, string> = {
    bestseller: "Хит продаж",
    new: "Новинка",
    sale: "Скидка",
  };

  return (
    <SectionReveal delay={index * 0.08}>
      <motion.div
        whileHover={reducedMotion ? {} : { y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        data-testid={`product-card-${product.id}`}
        className="group relative rounded-2xl overflow-hidden transition-shadow duration-300 hover:shadow-xl"
        style={{
          background: "var(--card-bg)",
          border: "1px solid var(--card-border)",
        }}
      >
        {/* Badge */}
        {product.badge && (
          <div
            className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-bold"
            style={{ background: "var(--badge-bg)", color: "var(--badge-text)" }}
          >
            {badgeLabels[product.badge]}
          </div>
        )}

        {/* Image */}
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {product.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md text-xs"
                style={{
                  background: "var(--section-alt)",
                  color: "var(--text-secondary)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <h3
            className="font-[family-name:var(--font-display)] text-lg font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            {product.name}
          </h3>

          <p className="text-sm line-clamp-2" style={{ color: "var(--text-secondary)" }}>
            {product.description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4"
                  fill={i < Math.floor(product.rating) ? "var(--accent)" : "transparent"}
                  stroke="var(--accent)"
                  strokeWidth={1.5}
                />
              ))}
            </div>
            <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {product.rating} ({product.reviewCount})
            </span>
          </div>

          {/* Price + CTAs */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-baseline gap-2">
              <span
                className="text-xl font-bold"
                style={{ color: "var(--accent)" }}
              >
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span
                  className="text-sm line-through"
                  style={{ color: "var(--text-secondary)", opacity: 0.6 }}
                >
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  track("product_details", { product: product.id });
                  openDialog("product-details", { product });
                }}
                className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  color: "var(--accent)",
                  border: "1px solid var(--card-border)",
                }}
                aria-label={`Подробнее о ${product.name}`}
              >
                <Eye className="w-4 h-4" />
                <span className="hidden lg:inline">Подробнее</span>
              </button>
              <button
                onClick={() => {
                  track("add_to_cart", { product: product.id });
                  openDialog("quick-buy", { product });
                }}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:scale-105 active:scale-95"
                style={{ background: "var(--accent)" }}
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Купить</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionReveal>
  );
}

export function ProductGrid() {
  const { title, subtitle } = siteCopy.products;

  return (
    <section id="products" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-14">
            <h2
              className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: "var(--text-primary)" }}
            >
              {title}
            </h2>
            <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
              {subtitle}
            </p>
          </div>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" data-testid="product-list">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
