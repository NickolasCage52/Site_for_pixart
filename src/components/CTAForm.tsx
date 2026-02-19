"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2, Send } from "lucide-react";
import { siteCopy } from "@/data/copy";
import { track } from "@/lib/analytics/track";
import { SectionReveal } from "./SectionReveal";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { validateLeadForm, type LeadFormData, type LeadFormErrors } from "@/lib/validation";

export function CTAForm() {
  const c = siteCopy.finalCta;
  const reducedMotion = useReducedMotion();
  const [form, setForm] = useState<LeadFormData>({ name: "", phone: "", email: "" });
  const [consentPersonal, setConsentPersonal] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<LeadFormErrors>({});

  const handleSubmit = async () => {
    setError("");
    setFieldErrors({});
    const validation = validateLeadForm(form);
    if (Object.keys(validation).length > 0) {
      setFieldErrors(validation);
      return;
    }
    if (!consentPersonal) {
      setError("Необходимо согласие на обработку персональных данных");
      return;
    }
    setLoading(true);
    track("final_cta_submit", { name: form.name, phone: form.phone });

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email?.trim() || undefined,
          consentPersonalData: consentPersonal,
          consentMarketing,
          source: "final_cta",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError((data as { error?: string }).error || "Ошибка отправки. Попробуйте ещё раз.");
        setLoading(false);
        return;
      }
      setLoading(false);
      setSubmitted(true);
      track("final_cta_success");
    } catch {
      setError("Ошибка отправки. Проверьте интернет и попробуйте ещё раз.");
      setLoading(false);
    }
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

              <div className="space-y-3 max-w-md mx-auto text-left">
                <input
                  type="text"
                  placeholder="Ваше имя *"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl text-sm"
                  style={{
                    background: "var(--bg-surface)",
                    border: fieldErrors.name ? "2px solid var(--accent-warm)" : "1px solid var(--card-border)",
                    color: "var(--text-primary)",
                  }}
                />
                {fieldErrors.name && (
                  <p className="text-xs" style={{ color: "var(--accent-warm)" }}>{fieldErrors.name}</p>
                )}
                <input
                  type="tel"
                  placeholder="Телефон * (+7 …)"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl text-sm"
                  style={{
                    background: "var(--bg-surface)",
                    border: fieldErrors.phone ? "2px solid var(--accent-warm)" : "1px solid var(--card-border)",
                    color: "var(--text-primary)",
                  }}
                />
                {fieldErrors.phone && (
                  <p className="text-xs" style={{ color: "var(--accent-warm)" }}>{fieldErrors.phone}</p>
                )}
                <input
                  type="email"
                  placeholder="Email (необязательно)"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl text-sm"
                  style={{
                    background: "var(--bg-surface)",
                    border: fieldErrors.email ? "2px solid var(--accent-warm)" : "1px solid var(--card-border)",
                    color: "var(--text-primary)",
                  }}
                />
                {fieldErrors.email && (
                  <p className="text-xs" style={{ color: "var(--accent-warm)" }}>{fieldErrors.email}</p>
                )}

                <label className="flex items-start gap-2 cursor-pointer text-left">
                  <input
                    type="checkbox"
                    checked={consentPersonal}
                    onChange={(e) => setConsentPersonal(e.target.checked)}
                    className="mt-1 flex-shrink-0"
                  />
                  <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    Согласен на обработку{" "}
                    <Link href="/privacy" className="underline">
                      персональных данных
                    </Link>{" "}
                    для связи по заявке. *
                  </span>
                </label>
                <label className="flex items-start gap-2 cursor-pointer text-left">
                  <input
                    type="checkbox"
                    checked={consentMarketing}
                    onChange={(e) => setConsentMarketing(e.target.checked)}
                    className="mt-1 flex-shrink-0"
                  />
                  <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    Хочу получать новости и акции (необязательно).
                  </span>
                </label>

                {error && (
                  <p className="text-xs" style={{ color: "var(--accent-warm)" }}>{error}</p>
                )}
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full py-4 rounded-xl text-base font-bold text-white flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70"
                  style={{ background: "var(--accent)" }}
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden />
                  ) : (
                    <Send className="w-5 h-5" aria-hidden />
                  )}
                  {loading ? "Отправляем..." : c.cta}
                </button>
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
                aria-hidden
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
