"use client";

import { ThemeProvider } from "@/components/ThemeProvider";
import { UIProvider } from "@/lib/ui/ui-context";
import { Navbar } from "@/components/Navbar";
import { CandleBackground } from "@/components/CandleBackground";
import { Hero } from "@/components/Hero";
import { USP } from "@/components/USP";
import { ProductGrid } from "@/components/ProductGrid";
import { Bundles } from "@/components/Bundles";
import { Quiz } from "@/components/Quiz";
import { Reviews } from "@/components/Reviews";
import { Comparison } from "@/components/Comparison";
import { DeliveryPayment } from "@/components/DeliveryPayment";
import { FAQ } from "@/components/FAQ";
import { CTAForm } from "@/components/CTAForm";
import { Footer } from "@/components/Footer";
import { StickyCTA } from "@/components/StickyCTA";
import { DialogHost } from "@/components/dialogs/DialogHost";
import { ToastHost } from "@/components/Toast";
import { ConsentProvider } from "@/lib/consent/ConsentContext";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { CookiePreferencesDialog } from "@/components/consent/CookiePreferencesDialog";

export function ClientHome() {
  return (
    <ThemeProvider>
      <ConsentProvider>
        <UIProvider>
          <div className="paper-texture relative min-h-screen">
            <CandleBackground />
            <Navbar />
            <main className="relative z-10">
              <Hero />
              <USP />
              <ProductGrid />
              <Bundles />
              <Quiz />
              <Reviews />
              <Comparison />
              <DeliveryPayment />
              <FAQ />
              <CTAForm />
            </main>
            <Footer />
            <StickyCTA />
            <DialogHost />
            <ToastHost />
            <CookieBanner />
            <CookiePreferencesDialog />
          </div>
        </UIProvider>
      </ConsentProvider>
    </ThemeProvider>
  );
}
