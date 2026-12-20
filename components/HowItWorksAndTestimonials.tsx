"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Star, CheckCircle2 } from "lucide-react";
import { FAQS, TESTIMONIALS } from "@/lib/config";

export function HowItWorksAndTestimonials() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Reviews Section — Warm Bone Canvas */}
      <section
        id="reviews"
        className="py-16 sm:py-24 bg-[#F4F2EC] border-b border-[#DFDDD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B7280] mb-2">
                Verified Kenyan Buyers
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141517]">
                What drivers across Kenya say.
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#4B5563]">
              <div className="flex items-center gap-0.5 text-[#D97706]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D97706]" />
                ))}
              </div>
              <span className="font-bold text-[#141517]">4.9 / 5</span>
              <span>from 248 orders</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl bg-[#FAF9F6] border border-[#E2DFD7] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-0.5 text-[#D97706]">
                      {[...Array(t.rating)].map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#D97706]"
                        />
                      ))}
                    </div>
                    {t.verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#166534]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#141517] leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E5E3DC]">
                  <p className="font-bold text-sm text-[#141517]">{t.name}</p>
                  <p className="text-xs text-[#6B7280] mt-0.5">
                    {t.location} · {t.vehicle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section — Warm Stone */}
      <section
        id="faq"
        className="py-16 sm:py-24 bg-[#EAE7DF] border-b border-[#D8D4C9]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#52525B] mb-2">
                FAQ
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#141517]">
                Common questions before ordering.
              </h2>
              <p className="text-sm text-[#4B5563] mt-3 leading-relaxed">
                Straight answers about sizing, pressure calibration, and how
                pay-on-delivery works across all 47 Kenyan counties.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#D4D0C5] border-y border-[#D4D0C5]">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="py-1">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-semibold text-[#141517] text-base">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#52525B] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#141517]" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 text-sm text-[#3F3F46] leading-relaxed pr-8">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
