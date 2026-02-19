"use client";

import { siteCopy } from "@/data/copy";
import { SectionReveal } from "./SectionReveal";

export function Comparison() {
  const { title, headers, rows } = siteCopy.comparison;

  return (
    <section id="comparison" className="py-20 relative z-10" style={{ background: "var(--section-alt)" }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <h2
            className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-center mb-14"
            style={{ color: "var(--text-primary)" }}
          >
            {title}
          </h2>
        </SectionReveal>

        <SectionReveal delay={0.15}>
          <div className="overflow-x-auto rounded-2xl" style={{ border: "1px solid var(--card-border)" }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--accent)" }}>
                  {headers.map((h, i) => (
                    <th
                      key={i}
                      className="px-5 py-4 text-left font-bold text-white"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={i}
                    style={{
                      background: i % 2 === 0 ? "var(--card-bg)" : "var(--bg-surface)",
                      borderTop: "1px solid var(--card-border)",
                    }}
                  >
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className="px-5 py-3.5"
                        style={{
                          color: j === 0 ? "var(--text-primary)" : "var(--text-secondary)",
                          fontWeight: j === 0 ? 600 : 400,
                        }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
