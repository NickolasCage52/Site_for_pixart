"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Sparkles } from "lucide-react";
import { siteCopy } from "@/data/copy";
import { products } from "@/data/products";
import { track } from "@/lib/utils";
import { useUI } from "@/lib/ui/ui-context";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();
  const { openDialog } = useUI();
  const featured = products.find((p) => p.badge === "bestseller") || products[0];

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          data-testid="sticky-cta"
          className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t backdrop-blur-md"
          style={{
            background: "color-mix(in srgb, var(--bg) 92%, transparent)",
            borderColor: "var(--card-border)",
          }}
        >
          <div className="flex gap-3 p-3 max-w-lg mx-auto">
            <button
              onClick={() => {
                track("sticky_cta_buy");
                openDialog("quick-buy", { product: featured });
              }}
              data-testid="sticky-cta-buy"
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold text-white transition-all active:scale-95"
              style={{ background: "var(--accent)" }}
            >
              <ShoppingCart className="w-4 h-4" />
              {siteCopy.stickyCta.primary}
            </button>
            <a
              href="#quiz"
              onClick={() => track("sticky_cta_quiz")}
              data-testid="sticky-cta-quiz"
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold border-2 transition-all active:scale-95"
              style={{
                borderColor: "var(--accent)",
                color: "var(--accent)",
              }}
            >
              <Sparkles className="w-4 h-4" />
              {siteCopy.stickyCta.secondary}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
