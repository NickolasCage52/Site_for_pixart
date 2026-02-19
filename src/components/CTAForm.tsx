"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2, Send } from "lucide-react";
import { siteCopy } from "@/data/copy";
import { track } from "@/lib/utils";
import { useUI } from "@/lib/ui/ui-context";
import { SectionReveal } from "./SectionReveal";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function CTAForm() {
  const c = siteCopy.finalCta;
  const reducedMotion = useReducedMotion();
  const { openDialog } = useUI();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!name.trim() || !phone.trim()) {
      setError("Заполните имя и телефон");
      return;
    }
    setError("");
    setLoading(true);
    track("final_cta_submit", { name, phone });

    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
    track("final_cta_success");
  };

  return (
    <section id="cta" className="py-20 relative z-10" style={{ background: "var(--section-alt)" }}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          {!submitted ? (
            <div
              className="rounded-2xl p-8 sm:p-10 text-center"
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
                boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
              }}
            >
              <h2
                className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                {c.title}
              </h2>
              <p className="text-base mb-8" style={{ color: "var(--text-secondary)" }}>
                {c.subtitle}
              </p>

              <div className="space-y-3 max-w-md mx-auto">
                <input
                  type="text"
                  placeholder="Ваше имя"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm"
                  style={{
                    background: "var(--bg-surface)",
                    border: "1px solid var(--card-border)",
                    color: "var(--text-primary)",
                  }}
                />
                <input
                  type="tel"
                  placeholder="Телефон"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm"
                  style={{
                    background: "var(--bg-surface)",
                    border: "1px solid var(--card-border)",
                    color: "var(--text-primary)",
                  }}
                />
                {error && (
                  <p className="text-xs" style={{ color: "var(--accent-warm)" }}>
                    {error}
                  </p>
                )}
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full py-4 rounded-xl text-base font-bold text-white flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70"
                  style={{ background: "var(--accent)" }}
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                  {loading ? "Отправляем..." : c.cta}
                </button>
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  Нажимая кнопку, вы соглашаетесь с{" "}
                  <button
                    type="button"
                    onClick={() => openDialog("policy", { tab: "policy" })}
                    className="underline cursor-pointer"
                  >
                    политикой конфиденциальности
                  </button>
                </p>
              </div>
            </div>
          ) : (
            <motion.div
              initial={reducedMotion ? {} : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl p-8 text-center"
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
              }}
            >
              <CheckCircle2
                className="w-16 h-16 mx-auto mb-4"
                style={{ color: "var(--accent)" }}
              />
              <h3
                className="font-[family-name:var(--font-display)] text-2xl font-bold mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                Заявка отправлена!
              </h3>
              <p style={{ color: "var(--text-secondary)" }}>
                Мы перезвоним в течение 15 минут.
              </p>
            </motion.div>
          )}
        </SectionReveal>
      </div>
    </section>
  );
}
