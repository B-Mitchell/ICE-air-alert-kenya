"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { PRODUCT_IMAGES } from "@/lib/config";

export function BenefitsAndComparison() {
  const [lightboxImg, setLightboxImg] = useState<{
    src: string;
    title: string;
  } | null>(null);

  return (
    <section
      id="comparison"
      className="py-16 sm:py-24 bg-[#14161A] text-[#F5F4F0] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Editorial Block 1: Real Kenyan Driving Reality */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5B800]">
              Built For Kenyan Roads
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F4F0] leading-tight">
              A new tyre costs KSh 10,000+. A slow leak shouldn&apos;t catch you
              on the highway.
            </h2>
            <p className="text-[#B4B6BC] text-base leading-relaxed">
              Most drivers only notice a puncture once the tyre is already flat
              or the sidewall is ruined. Air Alert replaces your factory plastic
              caps with sealed aluminium alloy caps that show pressure loss the
              moment you walk up to your car.
            </p>

            {/* Clean Typographic Hairline List */}
            <div className="divide-y divide-white/10 border-y border-white/10">
              <div className="py-4 flex justify-between gap-4">
                <span className="font-semibold text-sm text-[#F5F4F0]">
                  Spot slow nail punctures early
                </span>
                <span className="text-sm text-[#9CA3AF] text-right">
                  Before Mombasa Rd or Expressway
                </span>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <span className="font-semibold text-sm text-[#F5F4F0]">
                  Cut wasted petrol
                </span>
                <span className="text-sm text-[#9CA3AF] text-right">
                  Save up to 10% on fuel consumption
                </span>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <span className="font-semibold text-sm text-[#F5F4F0]">
                  Zero rust, dust, or air leaks
                </span>
                <span className="text-sm text-[#9CA3AF] text-right">
                  Aluminium alloy + rubber O-ring
                </span>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <span className="font-semibold text-sm text-[#F5F4F0]">
                  30-second hand install
                </span>
                <span className="text-sm text-[#9CA3AF] text-right">
                  No tools, no apps, no batteries
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/12 bg-[#1B1E24]">
              <Image
                src={PRODUCT_IMAGES.keyBenefitsSq}
                alt="Key benefits of metal tyre valve caps: dustproof, leak-proof, easy install, long lasting durability"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Editorial Block 2: Side-by-Side Visual Comparisons */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5B800] mb-2">
                Material &amp; Seal Comparison
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F4F0]">
                Metal alloy vs. standard plastic caps
              </h3>
            </div>
            <p className="text-sm text-[#9CA3AF]">
              Click any image to inspect closely.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                src: PRODUCT_IMAGES.durabilityVs,
                title: "Aluminium Alloy vs. Cracked Plastic",
                desc: "Plastic caps dry out in the sun, crack, and strip easily. Machined alloy lasts through rain, mud, and coastal air.",
              },
              {
                src: PRODUCT_IMAGES.beforeAfter,
                title: "Airtight Valve Core Protection",
                desc: "Blocks red dust, gravel, and moisture from corroding the valve core and causing slow overnight leaks.",
              },
              {
                src: PRODUCT_IMAGES.blisterHero,
                title: "What Arrives In Your Package",
                desc: "Original sealed Air Alert 4-cap blister pack (2.4 Bar / 36 PSI) — ready to fit all four wheels immediately.",
              },
            ].map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() =>
                  setLightboxImg({ src: item.src, title: item.title })
                }
                className="group text-left rounded-2xl overflow-hidden bg-[#1B1E24] border border-white/10 hover:border-[#F5B800]/60 transition-colors flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0E1013]">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/75 border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-[#F5F4F0] text-base">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#A1A1AA] mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Simple 3-Step Installation Row */}
        <div className="pt-8 border-t border-white/10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5B800] mb-6">
            30-Second Installation
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <span className="font-mono text-xs font-semibold text-[#9CA3AF]">
                STEP 01
              </span>
              <h4 className="font-bold text-lg text-[#F5F4F0] mt-1">
                Unscrew old plastic caps
              </h4>
              <p className="text-sm text-[#A1A1AA] mt-1.5 leading-relaxed">
                Remove the standard black dust caps from all four tyres (or two
                for a motorbike).
              </p>
            </div>
            <div>
              <span className="font-mono text-xs font-semibold text-[#9CA3AF]">
                STEP 02
              </span>
              <h4 className="font-bold text-lg text-[#F5F4F0] mt-1">
                Hand-tighten Air Alert caps
              </h4>
              <p className="text-sm text-[#A1A1AA] mt-1.5 leading-relaxed">
                Screw each metal cap snugly onto the valve stem. The internal
                O-ring seals immediately.
              </p>
            </div>
            <div>
              <span className="font-mono text-xs font-semibold text-[#9CA3AF]">
                STEP 03
              </span>
              <h4 className="font-bold text-lg text-[#F5F4F0] mt-1">
                Check at a glance
              </h4>
              <p className="text-sm text-[#A1A1AA] mt-1.5 leading-relaxed">
                Green means safe. Yellow means top up soon. Red means inflate
                before driving.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full rounded-2xl overflow-hidden bg-[#14161A] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/80 border border-white/20 flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative aspect-[3/4] max-h-[82vh] w-full bg-black">
                <Image
                  src={lightboxImg.src}
                  alt={lightboxImg.title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
