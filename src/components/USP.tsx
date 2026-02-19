"use client";

import { Lightbulb, Shield, Truck, Undo2, Usb } from "lucide-react";
import { siteCopy } from "@/data/copy";
import { SectionReveal } from "./SectionReveal";

const iconMap: Record<string, React.ElementType> = {
  Lightbulb,
  Shield,
  Truck,
  Undo2,
  Usb,
};

export function USP() {
  const { title, items } = siteCopy.usp;

  return (
    <section id="usp" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <h2
            className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-center mb-14"
            style={{ color: "var(--text-primary)" }}
          >
            {title}
          </h2>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {items.map((item, i) => {
            const Icon = iconMap[item.icon] || Lightbulb;
            return (
              <SectionReveal key={item.title} delay={i * 0.1}>
                <div className="flex flex-col items-center text-center group">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: "var(--section-alt)",
                      border: "1px solid var(--card-border)",
                    }}
                  >
                    <Icon className="w-7 h-7" style={{ color: "var(--accent)" }} />
                  </div>
                  <h3
                    className="font-semibold text-base mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {item.description}
                  </p>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
