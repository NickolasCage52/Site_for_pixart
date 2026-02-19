"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { getConsent, setConsent } from "@/lib/consent/consent";
import { useConsentUI } from "@/lib/consent/ConsentContext";

export function CookiePreferencesDialog() {
  const { closePreferences, preferencesOpen, onChoiceMade } = useConsentUI();
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (preferencesOpen) {
      const c = getConsent();
      setAnalytics(c?.analytics ?? false);
      setMarketing(c?.marketing ?? false);
    }
  }, [preferencesOpen]);

  const handleSave = () => {
    setConsent({ analytics, marketing });
    onChoiceMade();
    closePreferences();
  };

  if (!preferencesOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[101] flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ background: "rgba(0,0,0,0.4)" }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-preferences-title"
    >
      <div
        className="w-full max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl p-6 sm:max-w-lg"
        style={{
          background: "var(--card-bg)",
          border: "1px solid var(--card-border)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2
            id="cookie-preferences-title"
            className="font-[family-name:var(--font-display)] text-xl font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            Настройки cookies
          </h2>
          <button
            type="button"
            onClick={closePreferences}
            className="p-2 rounded-lg transition-opacity hover:opacity-80"
            style={{ color: "var(--text-secondary)" }}
            aria-label="Закрыть"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
          Вы можете включить или отключить категории cookies. Необходимые cookies нужны для работы
          сайта и не отключаются.
        </p>

        <div className="space-y-4 mb-6">
          <label
            className="flex items-start gap-3 p-3 rounded-xl cursor-pointer"
            style={{ background: "var(--section-alt)" }}
          >
            <input type="checkbox" checked disabled className="mt-1" />
            <div>
              <span className="font-medium block" style={{ color: "var(--text-primary)" }}>
                Необходимые
              </span>
              <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Обеспечивают работу сайта (сессия, безопасность). Всегда активны.
              </span>
            </div>
          </label>
          <label
            className="flex items-start gap-3 p-3 rounded-xl cursor-pointer"
            style={{ background: "var(--section-alt)" }}
          >
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="mt-1"
            />
            <div>
              <span className="font-medium block" style={{ color: "var(--text-primary)" }}>
                Аналитика
              </span>
              <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Помогают понять, как вы пользуетесь сайтом (без передачи данных рекламным сетям).
              </span>
            </div>
          </label>
          <label
            className="flex items-start gap-3 p-3 rounded-xl cursor-pointer"
            style={{ background: "var(--section-alt)" }}
          >
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="mt-1"
            />
            <div>
              <span className="font-medium block" style={{ color: "var(--text-primary)" }}>
                Маркетинг
              </span>
              <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Используются для рекламы и персонализации (при подключении соответствующих сервисов).
              </span>
            </div>
          </label>
        </div>

        <p className="text-xs mb-6" style={{ color: "var(--text-secondary)" }}>
          Подробнее: <Link href="/cookies" className="underline">Политика cookies</Link>,{" "}
          <Link href="/privacy" className="underline">Политика конфиденциальности</Link>.
        </p>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 py-3 rounded-xl text-sm font-semibold text-white"
            style={{ background: "var(--accent)" }}
          >
            Сохранить
          </button>
          <button
            type="button"
            onClick={closePreferences}
            className="px-4 py-3 rounded-xl text-sm font-medium"
            style={{ color: "var(--text-secondary)" }}
          >
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
}
