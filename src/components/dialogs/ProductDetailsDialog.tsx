"use client";

import { Star, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useUI } from "@/lib/ui/ui-context";
import { DialogShell } from "./DialogShell";
import { formatPrice, track } from "@/lib/utils";

export function ProductDetailsDialog() {
  const { dialogPayload, closeDialog, openDialog } = useUI();
  const product = dialogPayload?.product;

  if (!product) return null;

  const handleBuy = () => {
    track("details_buy_click", { product: product.id });
    closeDialog();
    setTimeout(() => openDialog("quick-buy", { product }), 150);
  };

  return (
    <DialogShell title={product.name} onClose={closeDialog} testId="dialog-product-details">
      <div className="space-y-5">
        <div
          className="relative aspect-square rounded-xl overflow-hidden"
          style={{ background: "var(--bg-surface)" }}
        >
          <Image src={product.image} alt={product.name} fill className="object-contain p-8" />
          {product.badge && (
            <div
              className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold"
              style={{ background: "var(--badge-bg)", color: "var(--badge-text)" }}
            >
              {product.badge === "bestseller" ? "Хит продаж" : product.badge === "new" ? "Новинка" : "Скидка"}
            </div>
          )}
        </div>

        <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {product.description}
        </p>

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
          <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
            {product.rating} ({product.reviewCount} отзывов)
          </span>
        </div>

        <div>
          <p className="text-xs font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
            Характеристики
          </p>
          <ul className="space-y-1.5">
            {product.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-primary)" }}>
                <span style={{ color: "var(--accent)" }}>✓</span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg text-xs"
              style={{ background: "var(--section-alt)", color: "var(--text-secondary)" }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div
          className="flex items-center justify-between pt-3 border-t"
          style={{ borderColor: "var(--card-border)" }}
        >
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold" style={{ color: "var(--accent)" }}>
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
          <button
            onClick={handleBuy}
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-all hover:scale-105 active:scale-95"
            style={{ background: "var(--accent)" }}
          >
            <ShoppingCart className="w-4 h-4" />
            Купить
          </button>
        </div>
      </div>
    </DialogShell>
  );
}
