"use client";

import { Truck, CreditCard } from "lucide-react";
import { siteCopy } from "@/data/copy";
import { SectionReveal } from "./SectionReveal";

export function DeliveryPayment() {
  const c = siteCopy.deliveryPayment;
  const { delivery, payment } = c;

  return (
    <section
      id="delivery-payment"
      className="py-20 relative z-10"
      style={{ background: "var(--section-alt)" }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <h2
            className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-center mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            {c.title}
          </h2>
          <p className="text-center mb-12" style={{ color: "var(--text-secondary)" }}>
            {c.subtitle}
          </p>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 gap-10">
          <SectionReveal>
            <div
              className="rounded-2xl p-6 h-full"
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Truck className="w-8 h-8" style={{ color: "var(--accent)" }} aria-hidden />
                <h3
                  className="font-[family-name:var(--font-display)] text-xl font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {delivery.title}
                </h3>
              </div>
              <ul className="space-y-3 mb-4">
                {delivery.options.map((opt) => (
                  <li key={opt.name} className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    <strong style={{ color: "var(--text-primary)" }}>{opt.name}. </strong>
                    {opt.desc}
                  </li>
                ))}
              </ul>
              <p className="text-sm font-medium mb-1" style={{ color: "var(--text-primary)" }}>
                {delivery.freeFrom}
              </p>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                {delivery.regions}
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <div
              className="rounded-2xl p-6 h-full"
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="w-8 h-8" style={{ color: "var(--accent)" }} aria-hidden />
                <h3
                  className="font-[family-name:var(--font-display)] text-xl font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {payment.title}
                </h3>
              </div>
              <ul className="list-disc list-inside space-y-2 text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
                {payment.options.map((opt) => (
                  <li key={opt}>{opt}</li>
                ))}
              </ul>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                {payment.note}
              </p>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
