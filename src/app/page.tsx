"use client";

import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { CandleBackground } from "@/components/CandleBackground";
import { Hero } from "@/components/Hero";
import { USP } from "@/components/USP";
import { ProductGrid } from "@/components/ProductGrid";
import { Bundles } from "@/components/Bundles";
import { Quiz } from "@/components/Quiz";
import { Reviews } from "@/components/Reviews";
import { Comparison } from "@/components/Comparison";
import { FAQ } from "@/components/FAQ";
import { CTAForm } from "@/components/CTAForm";
import { Footer } from "@/components/Footer";
import { StickyCTA } from "@/components/StickyCTA";

export default function Home() {
  return (
    <ThemeProvider>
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
          <FAQ />
          <CTAForm />
        </main>
        <Footer />
        <StickyCTA />
      </div>
    </ThemeProvider>
  );
}
