"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PACK_OPTIONS } from "@/lib/config";

interface StickyMobileCTAProps {
  selectedPackId: string;
}

export function StickyMobileCTA({ selectedPackId }: StickyMobileCTAProps) {
  const [visible, setVisible] = useState(false);

  const selectedPack =
    PACK_OPTIONS.find((p) => p.id === selectedPackId) ?? PACK_OPTIONS[1];

  useEffect(() => {
    const onScroll = () => {
      const orderEl = document.getElementById("order");
      const orderRect = orderEl?.getBoundingClientRect();
      const inOrderSection =
        orderRect &&
        orderRect.top < window.innerHeight * 0.85 &&
        orderRect.bottom > 100;

      setVisible(window.scrollY > 520 && !inOrderSection);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#121417]/95 backdrop-blur-md border-t border-white/12 px-4 py-3 shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium text-[#A1A1AA]">
                {selectedPack.label} · Pay on Delivery
              </p>
              <p className="font-mono text-base font-bold text-[#F5F4F0]">
                KSh {selectedPack.priceKes.toLocaleString()}
              </p>
            </div>
            <a
              href="#order"
              className="inline-flex items-center gap-1.5 bg-[#F5B800] text-[#111214] font-bold text-sm px-5 py-3 rounded-xl"
            >
              <span>Order Now</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
