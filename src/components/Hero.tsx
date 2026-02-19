"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { siteCopy } from "@/data/copy";
import { track, asset } from "@/lib/utils";
import { useUI } from "@/lib/ui/ui-context";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { ReactNode } from "react";

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  const c = siteCopy.hero;
  const reducedMotion = useReducedMotion();
  const { openDialog } = useUI();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="space-y-6">
            <Reveal delay={0.1}>
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  background: "rgba(251,191,36,0.15)",
                  color: "var(--accent-warm)",
                  border: "1px solid var(--card-border)",
                }}
              >
                <Sparkles className="w-4 h-4" />
                {c.badge}
              </span>
            </Reveal>

            <Reveal delay={0.2}>
              <h1
                className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight whitespace-pre-line"
                style={{ color: "var(--text-primary)" }}
              >
                {c.headline}
              </h1>
            </Reveal>

            <Reveal delay={0.35}>
              <p
                className="text-lg sm:text-xl max-w-xl leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {c.subheadline}
              </p>
            </Reveal>

            <Reveal delay={0.5} className="flex flex-col sm:flex-row gap-4">
              <a
                href="#products"
                onClick={() => track("hero_cta_primary")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
                style={{ background: "var(--accent)" }}
              >
                {c.cta}
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#quiz"
                onClick={() => track("hero_cta_secondary")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold border-2 transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  borderColor: "var(--accent)",
                  color: "var(--accent)",
                }}
              >
                {c.ctaSecondary}
              </a>
            </Reveal>

            <Reveal delay={0.65} className="flex flex-wrap gap-6 pt-4">
              {siteCopy.trustBadges.map((badge) => (
                <button
                  key={badge.label}
                  onClick={() => openDialog("delivery", { tab: "delivery" })}
                  className="flex items-center gap-2 text-sm cursor-pointer transition-opacity hover:opacity-80"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: "var(--section-alt)" }}
                  >
                    <span style={{ color: "var(--accent)" }}>✓</span>
                  </div>
                  {badge.label}
                </button>
              ))}
            </Reveal>
          </div>

          {/* Product visual */}
          {reducedMotion ? (
            <div className="relative flex justify-center lamp-glow">
              <HeroImage />
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative flex justify-center lamp-glow"
            >
              <HeroImage />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

function HeroImage() {
  return (
    <div
      className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-3xl overflow-hidden"
      style={{
        background: "var(--card-bg)",
        border: "1px solid var(--card-border)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
      }}
    >
      <Image
        src={asset("/placeholder-lamp-1.svg")}
        alt="Edison Classic — хит продаж"
        fill
        className="object-contain p-8"
        priority
      />
      <div
        className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold"
        style={{ background: "var(--badge-bg)", color: "var(--badge-text)" }}
      >
        Хит продаж
      </div>
    </div>
  );
}
