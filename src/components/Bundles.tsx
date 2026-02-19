"use client";

import { Gift, Package, Briefcase } from "lucide-react";
import { bundles } from "@/data/products";
import { siteCopy } from "@/data/copy";
import { formatPrice, track } from "@/lib/utils";
import { useUI } from "@/lib/ui/ui-context";
import { SectionReveal } from "./SectionReveal";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const bundleIcons = [Package, Gift, Briefcase];

export function Bundles() {
  const { title, subtitle, ribbon } = siteCopy.bundles;
  const reducedMotion = useReducedMotion();
  const { openDialog } = useUI();

  return (
    <section
      id="bundles"
      className="py-20 relative z-10"
      style={{ background: "var(--section-alt)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-4">
            <span
              className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-6"
              style={{
                background: "var(--accent-warm)",
                color: "white",
              }}
            >
              {ribbon}
            </span>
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

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-12" data-testid="bundles-list">
          {bundles.map((bundle, i) => {
            const Icon = bundleIcons[i] || Package;
            return (
              <SectionReveal key={bundle.id} delay={i * 0.12}>
                <motion.div
                  whileHover={reducedMotion ? {} : { y: -4 }}
                  data-testid={`bundle-card-${bundle.id}`}
                  className="relative rounded-2xl p-6 flex flex-col h-full transition-shadow duration-300 hover:shadow-lg"
                  style={{
                    background: "var(--card-bg)",
                    border: i === 0 ? "2px solid var(--accent)" : "1px solid var(--card-border)",
                  }}
                >
                  {bundle.badge && (
                    <div
                      className="absolute -top-3 left-6 px-3 py-1 rounded-full text-xs font-bold"
                      style={{ background: "var(--badge-bg)", color: "var(--badge-text)" }}
                    >
                      {bundle.badge}
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ background: "var(--section-alt)" }}
                    >
                      <Icon className="w-6 h-6" style={{ color: "var(--accent)" }} />
                    </div>
                    <h3
                      className="font-[family-name:var(--font-display)] text-xl font-bold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {bundle.name}
                    </h3>
                  </div>

                  <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
                    {bundle.description}
                  </p>

                  <ul className="space-y-2 mb-6 flex-1">
                    {bundle.items.map((item, j) => (
                      <li
                        key={j}
                        className="flex items-center gap-2 text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <span style={{ color: "var(--accent)" }}>✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="border-t pt-4" style={{ borderColor: "var(--card-border)" }}>
                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-2xl font-bold" style={{ color: "var(--accent)" }}>
                        {formatPrice(bundle.price)}
                      </span>
                      <span
                        className="text-sm line-through"
                        style={{ color: "var(--text-secondary)", opacity: 0.6 }}
                      >
                        {formatPrice(bundle.oldPrice)}
                      </span>
                    </div>
                    <p
                      className="text-sm font-medium mb-4"
                      style={{ color: "var(--accent-warm)" }}
                    >
                      {bundle.savings}
                    </p>

                    <button
                      onClick={() => {
                        track("bundle_cta", { bundle: bundle.id });
                        openDialog("quick-buy", { bundle });
                      }}
                      className="w-full py-3 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                      style={{ background: "var(--accent)" }}
                    >
                      Заказать комплект
                    </button>
                  </div>
                </motion.div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
