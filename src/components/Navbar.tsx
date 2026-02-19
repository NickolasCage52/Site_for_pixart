"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Lamp } from "lucide-react";
import { siteCopy } from "@/data/copy";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";
import { track } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    track("nav_click", { href });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-300"
      style={{
        background: "color-mix(in srgb, var(--bg) 85%, transparent)",
        borderColor: "var(--card-border)",
      }}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group" onClick={() => track("logo_click")}>
          <Lamp className="w-7 h-7 transition-colors" style={{ color: "var(--accent)" }} />
          <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight"
            style={{ color: "var(--text-primary)" }}>
            {siteCopy.brand}
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {siteCopy.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-sm font-medium transition-colors hover:opacity-80"
              style={{ color: "var(--text-secondary)" }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#quiz"
            onClick={() => track("nav_cta_click")}
            className="hidden sm:inline-flex px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:scale-105 active:scale-95"
            style={{ background: "var(--accent)" }}
          >
            {siteCopy.nav.cta}
          </a>

          {/* Mobile burger */}
          <button
            className="md:hidden p-2 rounded-lg"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Меню"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" style={{ color: "var(--text-primary)" }} />
            ) : (
              <Menu className="w-6 h-6" style={{ color: "var(--text-primary)" }} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t"
            style={{
              background: "var(--bg)",
              borderColor: "var(--card-border)",
            }}
          >
            <div className="px-4 py-4 space-y-3">
              {siteCopy.nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="block py-2 text-base font-medium transition-colors"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#quiz"
                onClick={() => { setMobileOpen(false); track("mobile_nav_cta"); }}
                className="block w-full text-center px-4 py-3 rounded-lg text-sm font-semibold text-white transition-all"
                style={{ background: "var(--accent)" }}
              >
                {siteCopy.nav.cta}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
