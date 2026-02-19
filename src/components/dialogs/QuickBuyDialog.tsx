"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useUI } from "@/lib/ui/ui-context";
import { DialogShell } from "./DialogShell";
import { formatPrice, track } from "@/lib/utils";
import { validateLeadForm } from "@/lib/validation";

export function QuickBuyDialog() {
  const { dialogPayload, closeDialog, showToast } = useUI();
  const product = dialogPayload?.product;
  const bundle = dialogPayload?.bundle;
  const item = product || bundle;

  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  if (!item) return null;

  const name = product?.name ?? bundle?.name ?? "";
  const price = product?.price ?? bundle?.price ?? 0;
  const image = product?.image;

  const handleSubmit = async () => {
    setError("");
    const errors = validateLeadForm({ name: "QuickBuy", phone, email: "" });
    if (errors.phone || !phone.trim()) {
      setError(errors.phone || "Введите телефон");
      return;
    }
    if (!consent) {
      setError("Необходимо согласие на обработку персональных данных");
      return;
    }
    setLoading(true);
    track("quick_buy_submit", { item: product?.id ?? bundle?.id, phone });
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "QuickBuy",
          phone: phone.trim(),
          consentPersonalData: true,
          consentMarketing: false,
          source: "quick_buy",
          productId: product?.id ?? undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError((data as { error?: string }).error || "Ошибка отправки");
        setLoading(false);
        return;
      }
      setLoading(false);
      setDone(true);
      track("quick_buy_success");
    } catch {
      setError("Ошибка отправки. Попробуйте ещё раз.");
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (done) showToast(`Заказ «${name}» оформлен! Мы скоро свяжемся.`);
    closeDialog();
    setPhone("");
    setDone(false);
  };

  return (
    <DialogShell title="Быстрая покупка" onClose={handleClose} testId="dialog-quick-buy">
      {!done ? (
        <div className="space-y-5">
          <div
            className="flex items-center gap-4 rounded-xl p-4"
            style={{ background: "var(--bg-surface)" }}
          >
            {image && (
              <div className="relative w-16 h-16 flex-shrink-0">
                <Image src={image} alt={name} fill className="object-contain" />
              </div>
            )}
            <div>
              <p className="font-semibold" style={{ color: "var(--text-primary)" }}>{name}</p>
              <p className="text-lg font-bold" style={{ color: "var(--accent)" }}>
                {formatPrice(price)}
              </p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-primary)" }}>
              Телефон для связи *
            </label>
            <input
              type="tel"
              placeholder="+7 (___) ___-__-__"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 rounded-xl text-sm"
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--card-border)",
                color: "var(--text-primary)",
              }}
            />
            <p className="text-xs mt-1.5" style={{ color: "var(--text-secondary)" }}>
              Мы перезвоним для подтверждения заказа
            </p>
          </div>

          <label className="flex items-start gap-2 cursor-pointer text-sm">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 flex-shrink-0"
            />
            <span style={{ color: "var(--text-secondary)" }}>
              Согласен на обработку <Link href="/privacy" className="underline" target="_blank" rel="noopener noreferrer">персональных данных</Link> *
            </span>
          </label>

          {error && <p className="text-xs" style={{ color: "var(--accent-warm)" }}>{error}</p>}

          <button
            onClick={handleSubmit}
            disabled={loading || !phone.trim() || !consent}
            className="w-full py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
            style={{ background: "var(--accent)" }}
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Оформляем..." : `Заказать за ${formatPrice(price)}`}
          </button>
        </div>
      ) : (
        <div className="text-center py-4">
          <CheckCircle2 className="w-14 h-14 mx-auto mb-3" style={{ color: "var(--accent)" }} />
          <p className="font-bold text-lg mb-1" style={{ color: "var(--text-primary)" }}>
            Заказ оформлен!
          </p>
          <p className="text-sm mb-5" style={{ color: "var(--text-secondary)" }}>
            Мы перезвоним в течение 15 минут для подтверждения.
          </p>
          <button
            onClick={handleClose}
            className="px-6 py-2.5 rounded-xl text-sm font-medium"
            style={{ color: "var(--accent)", border: "1px solid var(--accent)" }}
          >
            Закрыть
          </button>
        </div>
      )}
    </DialogShell>
  );
}
