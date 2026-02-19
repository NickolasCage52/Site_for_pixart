"use client";

import { Star, Quote } from "lucide-react";
import { siteCopy } from "@/data/copy";
import { useUI } from "@/lib/ui/ui-context";
import { SectionReveal } from "./SectionReveal";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function Reviews() {
  const { title, items } = siteCopy.reviews;
  const reducedMotion = useReducedMotion();
  const { openDialog } = useUI();

  return (
    <section id="reviews" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <h2
            className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-center mb-14"
            style={{ color: "var(--text-primary)" }}
          >
            {title}
          </h2>
        </SectionReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((review, i) => (
            <SectionReveal key={i} delay={i * 0.1}>
              <motion.div
                whileHover={reducedMotion ? {} : { y: -4 }}
                className="rounded-2xl p-6 h-full flex flex-col transition-shadow duration-300 hover:shadow-lg"
                style={{
                  background: "var(--card-bg)",
                  border: "1px solid var(--card-border)",
                }}
              >
                <Quote className="w-8 h-8 mb-4 opacity-20" style={{ color: "var(--accent)" }} />

                <p
                  className="text-sm leading-relaxed flex-1 mb-4 italic"
                  style={{ color: "var(--text-secondary)" }}
                >
                  &ldquo;{review.text}&rdquo;
                </p>

                <div className="border-t pt-4" style={{ borderColor: "var(--card-border)" }}>
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className="w-4 h-4"
                        fill={j < review.rating ? "var(--accent)" : "transparent"}
                        stroke="var(--accent)"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                  <p className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>
                    {review.name}
                  </p>
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    Купил(а): {review.product}
                  </p>
                </div>
              </motion.div>
            </SectionReveal>
          ))}
        </div>

        {/* Trust badges */}
        <SectionReveal delay={0.3}>
          <div className="flex flex-wrap justify-center gap-8 mt-14">
            {siteCopy.trustBadges.map((badge) => (
              <button
                key={badge.label}
                onClick={() => openDialog("delivery", { tab: "delivery" })}
                className="flex items-center gap-2 text-sm font-medium cursor-pointer transition-opacity hover:opacity-80"
                style={{ color: "var(--text-secondary)" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    background: "var(--section-alt)",
                    border: "1px solid var(--card-border)",
                  }}
                >
                  <span style={{ color: "var(--accent)" }}>✓</span>
                </div>
                {badge.label}
              </button>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
