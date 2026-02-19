"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Product, Bundle } from "@/data/products";

export type DialogType =
  | "quick-buy"
  | "product-details"
  | "lead-offer"
  | "policy"
  | "delivery";

export interface DialogPayload {
  product?: Product;
  bundle?: Bundle;
  source?: string;
  tab?: string;
}

export interface ToastData {
  id: number;
  message: string;
  type: "success" | "info";
}

interface UIState {
  activeDialog: DialogType | null;
  dialogPayload: DialogPayload | null;
  toasts: ToastData[];
  openDialog: (type: DialogType, payload?: DialogPayload) => void;
  closeDialog: () => void;
  showToast: (message: string, type?: "success" | "info") => void;
  removeToast: (id: number) => void;
}

const UIContext = createContext<UIState | null>(null);

let toastCounter = 0;

export function UIProvider({ children }: { children: ReactNode }) {
  const [activeDialog, setActiveDialog] = useState<DialogType | null>(null);
  const [dialogPayload, setDialogPayload] = useState<DialogPayload | null>(null);
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const openDialog = useCallback((type: DialogType, payload?: DialogPayload) => {
    setActiveDialog(type);
    setDialogPayload(payload ?? null);
  }, []);

  const closeDialog = useCallback(() => {
    setActiveDialog(null);
    setDialogPayload(null);
  }, []);

  const showToast = useCallback((message: string, type: "success" | "info" = "success") => {
    const id = ++toastCounter;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <UIContext.Provider
      value={{ activeDialog, dialogPayload, toasts, openDialog, closeDialog, showToast, removeToast }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within UIProvider");
  return ctx;
}
