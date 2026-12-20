"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type StatusKey = "green" | "yellow" | "red";

export function PressureSimulator() {
  const [psi, setPsi] = useState<number>(35);
  const bar = (psi / 14.5038).toFixed(1);

  const status: StatusKey =
    psi >= 32 ? "green" : psi >= 26 ? "yellow" : "red";

  const stateMeta = {
    green: {
      title: "Normal Pressure",
      badgeBg: "bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]",
      dot: "bg-[#16A34A]",
      summary: "Safe to drive. Tyre is properly inflated for optimal grip and fuel economy.",
      fuel: "Normal",
      wear: "Even tread wear",
      pistonOffset: 0,
    },
    yellow: {
      title: "Low Pressure (~10% Drop)",
      badgeBg: "bg-[#FEF9C3] text-[#854D0E] border-[#FEF08A]",
      dot: "bg-[#EAB308]",
      summary: "Slow leak or gradual air loss detected. Top up at the next petrol station.",
      fuel: "+6% extra petrol",
      wear: "Faster edge wear",
      pistonOffset: 24,
    },
    red: {
      title: "Very Low Pressure (Danger)",
      badgeBg: "bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]",
      dot: "bg-[#DC2626]",
      summary: "Critical pressure drop. Inflate immediately before highway driving to avoid a blowout.",
      fuel: "+14% fuel wasted",
      wear: "High blowout risk",
      pistonOffset: 48,
    },
  }[status];

  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-24 bg-[#F7F6F2] border-b border-[#E5E3DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B7280] mb-2">
            Interactive Check
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141517]">
            See how the color window reacts as pressure drops.
          </h2>
          <p className="text-[#4B5563] mt-3 text-base leading-relaxed">
            Inside each metal cap is a calibrated mechanical spring. Drag the
            slider below to test how the indicator shifts from green to yellow
            to red.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-[#E5E3DC] p-6 sm:p-10 lg:p-12 shadow-xs">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left: Clean Studio Valve Cap Diagram */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center py-4 bg-[#F7F6F2] rounded-2xl border border-[#E5E3DC]">
              <div className="flex flex-col items-center py-4">
                {/* Clear Acrylic Window */}
                <div className="relative w-32 h-32 rounded-t-[2.8rem] rounded-b-md bg-gradient-to-r from-stone-200/80 via-white/95 to-stone-300/80 border-2 border-stone-300 overflow-hidden shadow-inner">
                  {/* Glass highlight */}
                  <div className="absolute inset-y-2 left-2.5 w-3 rounded-full bg-white/70 pointer-events-none z-20" />

                  {/* Sliding Mechanical Color Piston */}
                  <motion.div
                    animate={{ y: stateMeta.pistonOffset }}
                    transition={{
                      type: "spring",
                      stiffness: 190,
                      damping: 20,
                    }}
                    className="absolute inset-x-2.5 -top-10 flex flex-col gap-1"
                  >
                    <div className="h-11 rounded bg-[#DC2626] flex items-center justify-center">
                      <span className="font-mono text-[10px] font-bold text-white tracking-widest">
                        RED
                      </span>
                    </div>
                    <div className="h-11 rounded bg-[#EAB308] flex items-center justify-center">
                      <span className="font-mono text-[10px] font-bold text-[#141517] tracking-widest">
                        YELLOW
                      </span>
                    </div>
                    <div className="h-24 rounded bg-[#16A34A] flex items-start justify-center pt-3">
                      <span className="font-mono text-[10px] font-bold text-white tracking-widest">
                        2.4 BAR OK
                      </span>
                    </div>
                  </motion.div>
                </div>

                {/* Brushed Metal Collar */}
                <div className="w-36 h-8 bg-gradient-to-r from-stone-400 via-stone-200 to-stone-400 border-y border-stone-400/70" />

                {/* Knurled Grip */}
                <div
                  className="w-40 h-12 rounded-[2px] border-y border-stone-400"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(90deg, #78716c 0px, #78716c 3px, #e7e5e4 3px, #e7e5e4 6px, #a8a29e 6px, #a8a29e 9px)",
                  }}
                />

                {/* Base */}
                <div className="w-36 h-10 rounded-b-lg bg-gradient-to-r from-stone-400 via-stone-200 to-stone-500 border-b border-stone-500 flex items-center justify-center">
                  <span className="font-mono text-[9px] font-semibold tracking-[0.18em] text-stone-700">
                    ALUMINIUM ALLOY
                  </span>
                </div>
              </div>

              <div
                className={`mt-2 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold ${stateMeta.badgeBg}`}
              >
                <span className={`w-2 h-2 rounded-full ${stateMeta.dot}`} />
                <span>{stateMeta.title}</span>
              </div>
            </div>

            {/* Right: Tactile Controls & Readout */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#E5E3DC]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                    Tyre Pressure
                  </p>
                  <div className="flex items-baseline gap-2.5 mt-1">
                    <span className="font-mono text-5xl font-bold text-[#141517] tracking-tight">
                      {psi}
                    </span>
                    <span className="font-mono text-base text-[#6B7280]">
                      PSI
                    </span>
                    <span className="text-[#D1D5DB]">/</span>
                    <span className="font-mono text-2xl font-semibold text-[#4B5563]">
                      {bar} Bar
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {[
                    { val: 35, label: "35 PSI (Safe)" },
                    { val: 29, label: "29 PSI (Low)" },
                    { val: 21, label: "21 PSI (Danger)" },
                  ].map((preset) => (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => setPsi(preset.val)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        psi === preset.val
                          ? "bg-[#141517] text-white border-[#141517]"
                          : "bg-white text-[#4B5563] border-[#D4D2C9] hover:border-[#141517]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono text-[#6B7280]">
                  <span>18 PSI</span>
                  <span>28 PSI</span>
                  <span>36 PSI</span>
                </div>
                <input
                  type="range"
                  min={18}
                  max={36}
                  step={1}
                  value={psi}
                  onChange={(e) => setPsi(Number(e.target.value))}
                  aria-label="Simulated tyre pressure in PSI"
                  className="pressure-slider w-full rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #DC2626 0%, #DC2626 42%, #EAB308 55%, #EAB308 74%, #16A34A 84%, #16A34A 100%)",
                  }}
                />
              </div>

              {/* Practical Readout */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={status}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4"
                >
                  <p className="text-sm sm:text-base text-[#141517] font-medium leading-relaxed">
                    {stateMeta.summary}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3 pt-1">
                    <div className="rounded-xl bg-[#F7F6F2] border border-[#E5E3DC] p-4">
                      <p className="text-xs text-[#6B7280]">Fuel Impact</p>
                      <p className="text-sm font-bold text-[#141517] mt-0.5">
                        {stateMeta.fuel}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F7F6F2] border border-[#E5E3DC] p-4">
                      <p className="text-xs text-[#6B7280]">Tyre Condition</p>
                      <p className="text-sm font-bold text-[#141517] mt-0.5">
                        {stateMeta.wear}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
