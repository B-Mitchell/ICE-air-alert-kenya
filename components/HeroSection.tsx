"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Star,
  ArrowRight,
  Play,
  Truck,
  ShieldCheck,
  Check,
} from "lucide-react";
import { PRODUCT_IMAGES } from "@/lib/config";
import { KenyaFlag } from "@/components/KenyaFlag";

const HERO_SLIDES = [
  {
    src: PRODUCT_IMAGES.heroWheelMacro,
    alt: "Air Alert metal tire pressure indicator valve cap fitted on an alloy wheel",
    caption: "Installed on alloy wheel · 2.4 Bar",
  },
  {
    src: PRODUCT_IMAGES.indicatorSq,
    alt: "Close-up of Air Alert 2.4 Bar green, yellow, and red indicator cap",
    caption: "3-color mechanical indicator close-up",
  },
  {
    src: PRODUCT_IMAGES.blisterHero,
    alt: "Original Air Alert 4-pack retail packaging",
    caption: "Sealed retail 4-pack",
  },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section className="bg-[#121417] text-[#F5F4F0] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clean Above-The-Fold Editorial Pitch */}
          <div className="lg:col-span-6 space-y-6">
            {/* Rating + Kenya badge */}
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <div className="inline-flex items-center gap-1.5 text-[#F5B800]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#F5B800]" />
                ))}
                <span className="font-semibold text-[#F5F4F0] ml-1">4.9</span>
              </div>
              <span className="text-white/25">|</span>
              <a
                href="#reviews"
                className="text-[#A1A1AA] hover:text-[#F5F4F0] transition-colors"
              >
                248 Kenyan drivers
              </a>
              <span className="text-white/25">|</span>
              <span className="inline-flex items-center gap-1.5 text-[#D4D4D8]">
                <KenyaFlag className="w-4 h-3" />
                <span>In stock, Nairobi</span>
              </span>
            </div>

            {/* Bold Editorial Headline — Zero Gradient Text */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-[#F5F4F0] leading-[1.06]">
              Check all four tyres in one glance — before you drive.
            </h1>

            {/* Crisp Subheadline */}
            <p className="text-base sm:text-lg text-[#B4B6BC] leading-relaxed max-w-xl">
              Air Alert™ 2.4 Bar metal valve caps replace your plastic dust caps
              in 30 seconds and show tyre pressure instantly with a mechanical{" "}
              <span className="text-[#4ADE80] font-semibold">Green</span>,{" "}
              <span className="text-[#F5B800] font-semibold">Yellow</span>, or{" "}
              <span className="text-[#F87171] font-semibold">Red</span>{" "}
              indicator. Zero batteries.
            </p>

            {/* Clear Pricing Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4 border-y border-white/10">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                  Buy 1 Pack (4 Caps)
                </p>
                <p className="font-mono text-2xl font-bold text-[#F5F4F0]">
                  KSh 2,850
                </p>
              </div>
              <div className="h-9 w-px bg-white/12 hidden sm:block" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#F5B800] font-semibold">
                  Buy 2 Packs (8 Caps) · Most Popular
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="font-mono text-2xl font-bold text-[#F5B800]">
                    KSh 5,000
                  </p>
                  <span className="font-mono text-xs text-[#71717A] line-through">
                    5,700
                  </span>
                </div>
              </div>
            </div>

            {/* Primary & Secondary CTAs — Always Above the Fold */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#order"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B800] hover:bg-[#FFC61A] text-[#111214] font-bold text-base px-7 py-4 rounded-xl transition-colors"
              >
                <span>Order Now — Pay on Delivery</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#videos"
                className="inline-flex items-center justify-center gap-2 bg-[#1B1E23] hover:bg-[#242830] border border-white/12 text-[#F5F4F0] font-semibold text-sm px-6 py-4 rounded-xl transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-[#F5F4F0]" />
                <span>Watch Demo</span>
              </a>
            </div>

            {/* Compact Trust Row */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#A1A1AA] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#F5B800]" />
                Free delivery nationwide
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F5B800]" />
                Inspect before paying
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#F5B800]" />
                Fits cars, SUVs &amp; motorbikes
              </span>
            </div>
          </div>

          {/* Right: Compact, Cinema-Grade Clean Photography Showcase */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#1A1D22] border border-white/12 shadow-2xl shadow-black/50">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0.35 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.25 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={HERO_SLIDES[activeSlide].src}
                    alt={HERO_SLIDES[activeSlide].alt}
                    fill
                    priority={activeSlide === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Subtle bottom caption bar */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 py-3 flex items-center justify-between">
                <span className="text-xs font-medium text-[#F5F4F0]">
                  {HERO_SLIDES[activeSlide].caption}
                </span>
                <span className="font-mono text-[11px] text-[#D4D4D8]">
                  0{activeSlide + 1} / 0{HERO_SLIDES.length}
                </span>
              </div>
            </div>

            {/* Clean 3-Photo Switcher */}
            <div className="grid grid-cols-3 gap-2.5">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.caption}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`relative aspect-[16/10] rounded-xl overflow-hidden border transition-all cursor-pointer bg-[#1A1D22] ${
                    activeSlide === idx
                      ? "border-[#F5B800] opacity-100"
                      : "border-white/10 opacity-55 hover:opacity-90"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.caption}
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Warm Stone Spec Strip directly anchoring the hero */}
      <div className="bg-[#EAE7DF] text-[#141517] border-t border-[#D8D4C9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 md:grid-cols-4 gap-4 divide-y md:divide-y-0 md:divide-x divide-[#D5D1C5]">
          <div className="pt-2 md:pt-0">
            <p className="font-mono text-sm font-bold text-[#141517]">
              2.4 Bar / 36 PSI
            </p>
            <p className="text-xs text-[#52525B] mt-0.5">
              Calibrated for cars &amp; bikes
            </p>
          </div>
          <div className="pt-2 md:pt-0 md:pl-6">
            <p className="font-mono text-sm font-bold text-[#141517]">
              Aluminium Alloy
            </p>
            <p className="text-xs text-[#52525B] mt-0.5">
              Rust-proof body + O-ring seal
            </p>
          </div>
          <div className="pt-2 md:pt-0 md:pl-6">
            <p className="font-mono text-sm font-bold text-[#141517]">
              Zero Batteries
            </p>
            <p className="text-xs text-[#52525B] mt-0.5">
              100% mechanical pressure piston
            </p>
          </div>
          <div className="pt-2 md:pt-0 md:pl-6">
            <p className="font-mono text-sm font-bold text-[#141517]">
              All 47 Counties
            </p>
            <p className="text-xs text-[#52525B] mt-0.5">
              Pay via M-Pesa or Cash on delivery
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
