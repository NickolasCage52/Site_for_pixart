"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteCopy } from "@/data/copy";
import { SectionReveal } from "./SectionReveal";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function FAQ() {
  const { title, items } = siteCopy.faq;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <section id="faq" className="py-20 relative z-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <h2
            className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-center mb-14"
            style={{ color: "var(--text-primary)" }}
          >
            {title}
          </h2>
        </SectionReveal>

        <div className="space-y-3">
          {items.map((item, i) => (
            <SectionReveal key={i} delay={i * 0.06}>
              <div
                className="rounded-xl overflow-hidden transition-shadow duration-200"
                style={{
                  background: "var(--card-bg)",
                  border: "1px solid var(--card-border)",
                }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                  aria-expanded={openIndex === i}
                >
                  <span
                    className="font-semibold text-sm sm:text-base pr-4"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.2 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown className="w-5 h-5" style={{ color: "var(--accent)" }} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div
                      initial={reducedMotion ? {} : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reducedMotion ? {} : { height: 0, opacity: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.25 }}
                      className="overflow-hidden"
                    >
                      <p
                        className="px-5 pb-5 text-sm leading-relaxed"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
