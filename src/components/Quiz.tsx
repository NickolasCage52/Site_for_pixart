"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, X } from "lucide-react";
import Image from "next/image";
import { siteCopy } from "@/data/copy";
import { getQuizRecommendation, type QuizAnswers } from "@/data/quiz-mapping";
import { formatPrice } from "@/lib/utils";
import { track } from "@/lib/analytics/track";
import { validateLeadForm, type LeadFormData, type LeadFormErrors } from "@/lib/validation";
import { useUI } from "@/lib/ui/ui-context";
import Link from "next/link";
import { SectionReveal } from "./SectionReveal";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type QuizState = "idle" | "active" | "result" | "form" | "success";

export function Quiz() {
  const c = siteCopy.quiz;
  const reducedMotion = useReducedMotion();
  const { openDialog: openUIDialog } = useUI();

  const [state, setState] = useState<QuizState>("idle");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [form, setForm] = useState<LeadFormData>({ name: "", phone: "", email: "" });
  const [formErrors, setFormErrors] = useState<LeadFormErrors>({});
  const [consentPersonal, setConsentPersonal] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const quizSteps = c.steps;
  const totalSteps = quizSteps.length;

  const handleStart = () => {
    setState("active");
    setStep(0);
    setAnswers({});
    track("quiz_start");
  };

  const handleSelect = useCallback(
    (value: string) => {
      setAnswers((prev) => ({ ...prev, [step]: value }));
      track("quiz_answer", { step, value });
    },
    [step]
  );

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep((s) => s + 1);
    } else {
      setState("result");
      track("quiz_complete", { answers });
    }
  };

  const handleBack = () => {
    if (step > 0) setStep((s) => s - 1);
    else setState("idle");
  };

  const quizAnswers: QuizAnswers = {
    style: answers[0] || "",
    brightness: answers[1] || "",
    placement: answers[2] || "",
    budget: answers[3] || "",
    usbc: answers[4] || "",
  };

  const recommendation = state === "result" || state === "form" || state === "success"
    ? getQuizRecommendation(quizAnswers)
    : null;

  const handleSubmitForm = async () => {
    setSubmitError("");
    const errors = validateLeadForm(form);
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;
    if (!consentPersonal) {
      setSubmitError("Необходимо согласие на обработку персональных данных");
      return;
    }

    setSubmitting(true);
    track("lead_submit", { product: recommendation?.product.id });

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
          source: "quiz",
          productId: recommendation?.product.id,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError((data as { error?: string }).error || "Ошибка отправки. Попробуйте ещё раз.");
        setSubmitting(false);
        return;
      }
      setSubmitting(false);
      setState("success");
      track("lead_success");
    } catch {
      setSubmitError("Ошибка отправки. Проверьте интернет и попробуйте ещё раз.");
      setSubmitting(false);
    }
  };

  const motionVariants = {
    enter: reducedMotion ? {} : { opacity: 0, x: 40 },
    center: { opacity: 1, x: 0 },
    exit: reducedMotion ? {} : { opacity: 0, x: -40 },
  };

  return (
    <section id="quiz" className="py-20 relative z-10" style={{ background: "var(--section-alt)" }} data-testid="quiz-container">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Idle state */}
        {state === "idle" && (
          <SectionReveal>
            <div className="text-center">
              <h2
                className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold mb-4"
                style={{ color: "var(--text-primary)" }}
              >
                {c.title}
              </h2>
              <p className="text-lg mb-8" style={{ color: "var(--text-secondary)" }}>
                {c.subtitle}
              </p>
              <button
                onClick={handleStart}
                data-testid="quiz-start"
                className="px-8 py-4 rounded-xl text-lg font-bold text-white transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
                style={{ background: "var(--accent)" }}
              >
                {c.cta}
              </button>
            </div>
          </SectionReveal>
        )}

        {/* Active quiz */}
        {state === "active" && (
          <div
            className="rounded-2xl p-6 sm:p-8"
            style={{
              background: "var(--card-bg)",
              border: "1px solid var(--card-border)",
              boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
            }}
          >
            {/* Progress */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
                Шаг {step + 1} из {totalSteps}
              </span>
              <button
                onClick={() => setState("idle")}
                className="p-1 rounded-lg"
                style={{ color: "var(--text-secondary)" }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="h-1.5 rounded-full mb-8 overflow-hidden"
              style={{ background: "var(--section-alt)" }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: "var(--accent)" }}
                animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                variants={motionVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: reducedMotion ? 0 : 0.25 }}
              >
                <h3
                  className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold mb-6"
                  style={{ color: "var(--text-primary)" }}
                >
                  {quizSteps[step].question}
                </h3>

                <div className="grid sm:grid-cols-2 gap-3" data-testid="quiz-options">
                  {quizSteps[step].options.map((opt) => {
                    const selected = answers[step] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        onClick={() => handleSelect(opt.value)}
                        data-testid={`quiz-option-${opt.value}`}
                        className="p-4 rounded-xl text-left text-sm font-medium transition-all duration-200"
                        style={{
                          background: selected ? "var(--accent)" : "var(--bg-surface)",
                          color: selected ? "white" : "var(--text-primary)",
                          border: selected
                            ? "2px solid var(--accent)"
                            : "2px solid var(--card-border)",
                        }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-between mt-8">
              <button
                onClick={handleBack}
                data-testid="quiz-back"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
                style={{ color: "var(--text-secondary)" }}
              >
                <ArrowLeft className="w-4 h-4" />
                Назад
              </button>
              <button
                onClick={handleNext}
                disabled={!answers[step]}
                data-testid="quiz-next"
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                style={{ background: "var(--accent)" }}
              >
                {step === totalSteps - 1 ? "Показать результат" : "Далее"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Result */}
        {(state === "result" || state === "form") && recommendation && (
          <div
            className="rounded-2xl p-6 sm:p-8"
            style={{
              background: "var(--card-bg)",
              border: "1px solid var(--card-border)",
              boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
            }}
          >
            <div className="text-center mb-8">
              <CheckCircle2
                className="w-12 h-12 mx-auto mb-4"
                style={{ color: "var(--accent)" }}
              />
              <h3
                className="font-[family-name:var(--font-display)] text-2xl font-bold mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                {c.result.title}
              </h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                {recommendation.reason}
              </p>
            </div>

            <div
              className="flex flex-col sm:flex-row gap-6 items-center rounded-xl p-5 mb-6"
              style={{ background: "var(--bg-surface)" }}
            >
              <div className="relative w-32 h-32 flex-shrink-0">
                <Image
                  src={recommendation.product.image}
                  alt={recommendation.product.name}
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h4
                  className="font-[family-name:var(--font-display)] text-xl font-bold mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  {recommendation.product.name}
                </h4>
                <p className="text-sm mb-2" style={{ color: "var(--text-secondary)" }}>
                  {recommendation.product.description}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold" style={{ color: "var(--accent)" }}>
                    {formatPrice(recommendation.product.price)}
                  </span>
                  {recommendation.product.oldPrice && (
                    <span
                      className="text-sm line-through"
                      style={{ color: "var(--text-secondary)", opacity: 0.6 }}
                    >
                      {formatPrice(recommendation.product.oldPrice)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {recommendation.bundle && (
              <div
                className="rounded-xl p-4 mb-6 border"
                style={{ borderColor: "var(--accent)", background: "var(--section-alt)" }}
              >
                <p className="text-sm font-medium mb-1" style={{ color: "var(--accent)" }}>
                  💡 Рекомендуем добавить
                </p>
                <p className="font-semibold" style={{ color: "var(--text-primary)" }}>
                  {recommendation.bundle.name} — {formatPrice(recommendation.bundle.price)}
                </p>
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  {recommendation.bundle.savings}
                </p>
              </div>
            )}

            {state === "result" && (
              <button
                onClick={() => setState("form")}
                data-testid="quiz-get-offer"
                className="w-full py-4 rounded-xl text-base font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: "var(--accent)" }}
              >
                {c.result.cta}
              </button>
            )}

            {state === "form" && (
              <div className="space-y-4" data-testid="quiz-lead-form">
                <h4
                  className="font-semibold text-center"
                  style={{ color: "var(--text-primary)" }}
                >
                  {c.result.formTitle}
                </h4>

                <div>
                  <input
                    type="text"
                    placeholder="Имя *"
                    data-testid="lead-form-name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all"
                    style={{
                      background: "var(--bg-surface)",
                      border: formErrors.name ? "2px solid var(--accent-warm)" : "1px solid var(--card-border)",
                      color: "var(--text-primary)",
                    }}
                  />
                  {formErrors.name && (
                    <p className="text-xs mt-1" style={{ color: "var(--accent-warm)" }}>
                      {formErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <input
                    type="tel"
                    placeholder="Телефон *"
                    data-testid="lead-form-phone"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all"
                    style={{
                      background: "var(--bg-surface)",
                      border: formErrors.phone ? "2px solid var(--accent-warm)" : "1px solid var(--card-border)",
                      color: "var(--text-primary)",
                    }}
                  />
                  {formErrors.phone && (
                    <p className="text-xs mt-1" style={{ color: "var(--accent-warm)" }}>
                      {formErrors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <input
                    type="email"
                    placeholder="Email (необязательно)"
                    data-testid="lead-form-email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all"
                    style={{
                      background: "var(--bg-surface)",
                      border: formErrors.email ? "2px solid var(--accent-warm)" : "1px solid var(--card-border)",
                      color: "var(--text-primary)",
                    }}
                  />
                  {formErrors.email && (
                    <p className="text-xs mt-1" style={{ color: "var(--accent-warm)" }}>
                      {formErrors.email}
                    </p>
                  )}
                </div>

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

                {submitError && (
                  <p className="text-xs" style={{ color: "var(--accent-warm)" }}>{submitError}</p>
                )}
                <button
                  onClick={handleSubmitForm}
                  disabled={submitting}
                  data-testid="lead-form-submit"
                  className="w-full py-4 rounded-xl text-base font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
                  style={{ background: "var(--accent)" }}
                >
                  {submitting && <Loader2 className="w-5 h-5 animate-spin" data-testid="lead-form-loading" />}
                  {submitting ? "Отправляем..." : "Получить предложение"}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Success */}
        {state === "success" && (
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl p-8 text-center"
            data-testid="quiz-success"
            style={{
              background: "var(--card-bg)",
              border: "1px solid var(--card-border)",
            }}
          >
            <CheckCircle2 className="w-16 h-16 mx-auto mb-4" style={{ color: "var(--accent)" }} />
            <h3
              className="font-[family-name:var(--font-display)] text-2xl font-bold mb-3"
              style={{ color: "var(--text-primary)" }}
            >
              Спасибо! Заявка отправлена
            </h3>
            <p style={{ color: "var(--text-secondary)" }}>
              Мы свяжемся с вами в течение 15 минут с персональным предложением.
            </p>
            <button
              onClick={() => { setState("idle"); setForm({ name: "", phone: "", email: "" }); }}
              className="mt-6 px-6 py-3 rounded-xl text-sm font-medium transition-all"
              style={{ color: "var(--accent)", border: "1px solid var(--accent)" }}
            >
              Пройти ещё раз
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
