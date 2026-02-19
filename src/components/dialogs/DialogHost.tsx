"use client";

import { AnimatePresence } from "framer-motion";
import { useUI } from "@/lib/ui/ui-context";
import { QuickBuyDialog } from "./QuickBuyDialog";
import { ProductDetailsDialog } from "./ProductDetailsDialog";
import { PolicyDialog } from "./PolicyDialog";

export function DialogHost() {
  const { activeDialog } = useUI();

  return (
    <AnimatePresence>
      {activeDialog === "quick-buy" && <QuickBuyDialog key="quick-buy" />}
      {activeDialog === "product-details" && <ProductDetailsDialog key="product-details" />}
      {(activeDialog === "policy" || activeDialog === "delivery") && <PolicyDialog key="policy" />}
    </AnimatePresence>
  );
}
