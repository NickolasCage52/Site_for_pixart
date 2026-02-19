"use client";

import { useTheme } from "./ThemeProvider";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center justify-center w-14 h-8 rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{
        background: isDark
          ? "linear-gradient(135deg, #1a1a2e 0%, #2d2d4a 100%)"
          : "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
        boxShadow: isDark
          ? "0 0 12px rgba(251,191,36,0.3), inset 0 1px 2px rgba(0,0,0,0.3)"
          : "0 1px 3px rgba(0,0,0,0.15), inset 0 1px 2px rgba(255,255,255,0.3)",
      }}
      aria-label={isDark ? "Включить светлую тему" : "Включить тёмную тему"}
      data-testid="theme-toggle"
    >
      {/* Pull-chain metaphor: the knob */}
      <motion.div
        layout
        className="absolute top-0.5 w-7 h-7 rounded-full flex items-center justify-center shadow-md"
        style={{
          background: isDark ? "#fbbf24" : "#ffffff",
          left: isDark ? "calc(100% - 30px)" : "2px",
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        {isDark ? (
          <Moon className="w-4 h-4 text-[#1a1a2e]" />
        ) : (
          <Sun className="w-4 h-4 text-[#f59e0b]" />
        )}
      </motion.div>

      {/* Glow effect in dark mode */}
      {isDark && (
        <motion.div
          className="absolute inset-0 rounded-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            boxShadow: "0 0 20px rgba(251,191,36,0.4)",
          }}
        />
      )}

      {/* Chain decoration */}
      <motion.div
        className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0.5 rounded-full"
        style={{ background: isDark ? "#fbbf24" : "#cd9b1d" }}
        animate={{ height: isDark ? 12 : 8 }}
        transition={{ type: "spring", stiffness: 300 }}
      />
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
        style={{
          background: isDark ? "#fbbf24" : "#cd9b1d",
          bottom: isDark ? "-20px" : "-16px",
        }}
        animate={{ scale: isDark ? 1.1 : 1 }}
        transition={{ type: "spring", stiffness: 300 }}
      />
    </button>
  );
}
