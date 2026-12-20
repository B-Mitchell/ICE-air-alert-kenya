"use client";

import { useState } from "react";
import { PACK_OPTIONS } from "@/lib/config";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { PressureSimulator } from "@/components/PressureSimulator";
import { BenefitsAndComparison } from "@/components/BenefitsAndComparison";
import { VideoShowcase } from "@/components/VideoShowcase";
import { HowItWorksAndTestimonials } from "@/components/HowItWorksAndTestimonials";
import { OrderFormSection } from "@/components/OrderFormSection";
import { Footer } from "@/components/Footer";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";

export function StorefrontPage() {
  const [selectedPackId, setSelectedPackId] = useState<string>(
    PACK_OPTIONS[1].id // Default to Buy 2 Packs (KSh 5,000 - Most Popular)
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#121417] text-[#141517]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PressureSimulator />
        <BenefitsAndComparison />
        <VideoShowcase />
        <HowItWorksAndTestimonials />
        <OrderFormSection
          selectedPackId={selectedPackId}
          onSelectPack={setSelectedPackId}
        />
      </main>
      <Footer />
      <StickyMobileCTA selectedPackId={selectedPackId} />
    </div>
  );
}
