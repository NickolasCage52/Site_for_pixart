"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { hasConsentChoice, acceptAllConsent, rejectOptionalConsent } from "@/lib/consent/consent";
import { useConsentUI } from "@/lib/consent/ConsentContext";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const { openPreferences, preferencesOpen } = useConsentUI();

  useEffect(() => {
    if (!hasConsentChoice() && !preferencesOpen) setVisible(true);
    else setVisible(false);
  }, [preferencesOpen]);

  const handleAcceptAll = () => {
    acceptAllConsent();
    setVisible(false);
  };

  const handleRejectOptional = () => {
    rejectOptionalConsent();
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Уведомление об использовании cookies"
      className="fixed bottom-0 left-0 right-0 z-[100] p-4 safe-area-pb"
      style={{
        background: "var(--card-bg)",
        borderTop: "1px solid var(--card-border)",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.08)",
      }}
    >
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center gap-4">
        <p className="text-sm flex-1" style={{ color: "var(--text-secondary)" }}>
          Мы используем cookies для работы сайта и аналитики. Нажимая «Принять все» или продолжая
          просмотр, вы соглашаетесь с{" "}
          <Link href="/cookies" className="underline">
            политикой cookies
          </Link>{" "}
          и{" "}
          <Link href="/privacy" className="underline">
            политикой конфиденциальности
          </Link>
          .
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleAcceptAll}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
            style={{ background: "var(--accent)" }}
          >
            Принять все
          </button>
          <button
            type="button"
            onClick={openPreferences}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all"
            style={{
              borderColor: "var(--card-border)",
              color: "var(--text-primary)",
            }}
          >
            Настроить
          </button>
          <button
            type="button"
            onClick={handleRejectOptional}
            className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
            style={{ color: "var(--text-secondary)" }}
          >
            Отказаться от необязательных
          </button>
        </div>
      </div>
    </div>
  );
}
