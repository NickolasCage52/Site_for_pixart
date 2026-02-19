"use client";

import Link from "next/link";
import { Lamp, Phone, Mail, MapPin } from "lucide-react";
import { siteCopy } from "@/data/copy";
import { legal } from "@/data/legal";
import { useConsentUI } from "@/lib/consent/ConsentContext";

export function Footer() {
  const c = siteCopy.footer;
  const { openPreferences } = useConsentUI();

  return (
    <footer
      id="footer"
      data-testid="footer"
      className="py-12 relative z-10 border-t"
      style={{
        background: "var(--bg-surface)",
        borderColor: "var(--card-border)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Lamp className="w-6 h-6" style={{ color: "var(--accent)" }} />
              <span
                className="font-[family-name:var(--font-display)] text-lg font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                {siteCopy.brand}
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {siteCopy.tagline}. Авторские настольные светильники в ретро стиле с доставкой по
              всей России.
            </p>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="font-semibold mb-4 text-sm" style={{ color: "var(--text-primary)" }}>
              Контакты
            </h4>
            <div className="space-y-3">
              <a
                href={`tel:${c.contacts.phone}`}
                className="flex items-center gap-2 text-sm transition-colors hover:opacity-80"
                style={{ color: "var(--text-secondary)" }}
              >
                <Phone className="w-4 h-4" style={{ color: "var(--accent)" }} />
                {c.contacts.phone}
              </a>
              <a
                href={`mailto:${c.contacts.email}`}
                className="flex items-center gap-2 text-sm transition-colors hover:opacity-80"
                style={{ color: "var(--text-secondary)" }}
              >
                <Mail className="w-4 h-4" style={{ color: "var(--accent)" }} />
                {c.contacts.email}
              </a>
              <div
                className="flex items-center gap-2 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                <MapPin className="w-4 h-4" style={{ color: "var(--accent)" }} aria-hidden />
                {c.contacts.address}
              </div>
              <p className="text-xs mt-1" style={{ color: "var(--text-secondary)", opacity: 0.9 }}>
                {legal.workingHours}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4 text-sm" style={{ color: "var(--text-primary)" }}>
              Навигация
            </h4>
            <div className="space-y-2">
              {siteCopy.nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-sm transition-colors hover:opacity-80"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Mini CTA */}
          <div>
            <h4 className="font-semibold mb-4 text-sm" style={{ color: "var(--text-primary)" }}>
              Быстрый заказ
            </h4>
            <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
              Не можете определиться? Пройдите наш подбор — мы поможем выбрать идеальный
              светильник.
            </p>
            <a
              href="#quiz"
              className="inline-flex px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105 active:scale-95"
              style={{ background: "var(--accent)" }}
            >
              Подобрать светильник
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor: "var(--card-border)" }}
        >
          <div className="text-xs text-center sm:text-left" style={{ color: "var(--text-secondary)" }}>
            <p>{c.copyright}</p>
            <p className="mt-1 opacity-70">
              {legal.operatorName} · ИНН {legal.inn} · ОГРНИП {legal.ogrn}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center sm:justify-end">
            <Link
              href="/privacy"
              className="text-xs underline transition-colors hover:opacity-80"
              style={{ color: "var(--text-secondary)" }}
            >
              Политика конфиденциальности
            </Link>
            <Link
              href="/cookies"
              className="text-xs underline transition-colors hover:opacity-80"
              style={{ color: "var(--text-secondary)" }}
            >
              Политика cookies
            </Link>
            <Link
              href="/offer"
              className="text-xs underline transition-colors hover:opacity-80"
              style={{ color: "var(--text-secondary)" }}
            >
              Публичная оферта
            </Link>
            <Link
              href="/delivery-return"
              className="text-xs underline transition-colors hover:opacity-80"
              style={{ color: "var(--text-secondary)" }}
            >
              Доставка и возврат
            </Link>
            <button
              type="button"
              onClick={openPreferences}
              className="text-xs underline transition-colors hover:opacity-80 cursor-pointer"
              style={{ color: "var(--text-secondary)" }}
            >
              Настройки cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
