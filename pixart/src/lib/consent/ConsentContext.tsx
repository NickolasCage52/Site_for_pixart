"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface ConsentContextValue {
  openPreferences: () => void;
  closePreferences: () => void;
  preferencesOpen: boolean;
  /** Call after user made a choice so banner can hide (e.g. from dialog save). */
  onChoiceMade: () => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const openPreferences = useCallback(() => setPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setPreferencesOpen(false), []);
  const onChoiceMade = useCallback(() => {
    setPreferencesOpen(false);
  }, []);

  return (
    <ConsentContext.Provider
      value={{ openPreferences, closePreferences, preferencesOpen, onChoiceMade }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsentUI() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsentUI must be used within ConsentProvider");
  return ctx;
}
