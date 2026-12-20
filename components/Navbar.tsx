"use client";

import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { KenyaFlag } from "@/components/KenyaFlag";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Compact top announcement bar */}
      <div className="bg-[#0B0C0E] text-[#D4D4D8] text-xs py-2 px-4 border-b border-white/8">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center flex-wrap">
          <KenyaFlag className="w-4 h-3" />
          <span>Kenya Nationwide Delivery</span>
          <span className="text-white/25">·</span>
          <span>Pay on Delivery (M-Pesa or Cash)</span>
          <span className="hidden sm:inline text-white/25">·</span>
          <span className="hidden sm:inline text-[#F5B800] font-semibold">
            Same-Day Nairobi Dispatch
          </span>
        </div>
      </div>

      {/* Matte Asphalt Nav */}
      <nav
        className={`transition-all duration-200 bg-[#121417]/95 backdrop-blur-md border-b border-white/10 ${
          scrolled ? "py-3 shadow-lg shadow-black/25" : "py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Minimal Brand Mark */}
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-[#1E2126] border border-white/12 flex flex-col items-center justify-center gap-[2.5px] p-1">
              <span className="w-3.5 h-[3px] rounded-full bg-[#DC2626]" />
              <span className="w-3.5 h-[3px] rounded-full bg-[#F5B800]" />
              <span className="w-3.5 h-[3px] rounded-full bg-[#16A34A]" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-bold text-lg tracking-tight text-[#F5F4F0]">
                AIR ALERT
              </span>
              <span className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-wider">
                Kenya
              </span>
            </div>
          </a>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#A1A1AA]">
            <a
              href="#how-it-works"
              className="hover:text-[#F5F4F0] transition-colors"
            >
              How It Works
            </a>
            <a
              href="#comparison"
              className="hover:text-[#F5F4F0] transition-colors"
            >
              Why Metal
            </a>
            <a
              href="#videos"
              className="hover:text-[#F5F4F0] transition-colors"
            >
              Videos
            </a>
            <a
              href="#reviews"
              className="hover:text-[#F5F4F0] transition-colors"
            >
              Reviews
            </a>
            <a href="#faq" className="hover:text-[#F5F4F0] transition-colors">
              FAQ
            </a>
          </div>

          {/* Safety-Yellow Primary CTA */}
          <a
            href="#order"
            className="inline-flex items-center gap-2 bg-[#F5B800] hover:bg-[#FFC61A] text-[#111214] text-sm font-bold px-4 sm:px-5 py-2.5 rounded-lg transition-colors"
          >
            <span>Order Now</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </nav>
    </header>
  );
}
