"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Check,
  CheckCircle2,
  ShieldCheck,
  Truck,
  Loader2,
  AlertCircle,
  Lock,
} from "lucide-react";
import {
  KENYA_COUNTIES,
  PACK_OPTIONS,
  PRODUCT_IMAGES,
  PRODUCT_NAME,
  type PackOption,
} from "@/lib/config";
import { submitOrderToSupabase } from "@/lib/supabase";
import { KenyaFlag } from "@/components/KenyaFlag";

interface SubmittedOrderSummary {
  firstName: string;
  lastName: string;
  phone: string;
  county: string;
  address: string;
  pack: PackOption;
}

interface OrderFormSectionProps {
  selectedPackId: string;
  onSelectPack: (id: string) => void;
}

export function OrderFormSection({
  selectedPackId,
  onSelectPack,
}: OrderFormSectionProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [sameAsPhone, setSameAsPhone] = useState(true);
  const [whatsappPhone, setWhatsappPhone] = useState("");
  const [county, setCounty] = useState("Nairobi");
  const [address, setAddress] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] =
    useState<SubmittedOrderSummary | null>(null);

  const selectedPack =
    PACK_OPTIONS.find((p) => p.id === selectedPackId) ?? PACK_OPTIONS[1];

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedFirst = firstName.trim();
    const trimmedLast = lastName.trim();
    const trimmedPhone = phone.trim();
    const trimmedWhatsapp = sameAsPhone
      ? trimmedPhone
      : whatsappPhone.trim() || null;
    const trimmedAddress = address.trim();

    if (!trimmedFirst || !trimmedLast) {
      setErrorMessage("Please enter both your first name and last name.");
      return;
    }

    if (trimmedPhone.replace(/\D/g, "").length < 9) {
      setErrorMessage(
        "Please enter a valid Kenyan phone number (e.g. 0712 345 678)."
      );
      return;
    }

    if (!county) {
      setErrorMessage("Please select your county in Kenya.");
      return;
    }

    if (trimmedAddress.length < 5) {
      setErrorMessage(
        "Please enter your delivery address, estate, or nearest landmark."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      await submitOrderToSupabase({
        product_name: PRODUCT_NAME,
        pack: selectedPack.dbValue,
        first_name: trimmedFirst,
        last_name: trimmedLast,
        phone: trimmedPhone,
        whatsapp_phone: trimmedWhatsapp,
        address: trimmedAddress,
        state: county,
        country: "Kenya",
        status: "pending",
      });

      setSubmittedOrder({
        firstName: trimmedFirst,
        lastName: trimmedLast,
        phone: trimmedPhone,
        county,
        address: trimmedAddress,
        pack: selectedPack,
      });

      setFirstName("");
      setLastName("");
      setPhone("");
      setWhatsappPhone("");
      setAddress("");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong while placing your order. Please try again.";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="order" className="py-16 sm:py-24 bg-[#121417] text-[#F5F4F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5B800] mb-2">
            <KenyaFlag className="w-4 h-3" />
            <span>Kenya Checkout · Pay on Delivery</span>
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F4F0]">
            Complete your order
          </h2>
          <p className="text-[#A1A1AA] mt-2 text-base">
            No card or upfront payment needed. Our Nairobi dispatch team will
            call you to confirm your delivery time before sending your rider.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {submittedOrder ? (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="max-w-2xl mx-auto rounded-2xl bg-[#F4F2EC] text-[#141517] border border-[#E5E3DC] p-7 sm:p-10 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#DCFCE7] text-[#166534] flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#141517]">
                Asante, {submittedOrder.firstName}. Order received!
              </h3>
              <p className="text-[#4B5563] mt-2.5 text-sm sm:text-base max-w-lg mx-auto">
                We&apos;ve logged your order and our Kenya dispatch team will
                call or WhatsApp{" "}
                <strong className="font-mono text-[#141517]">
                  {submittedOrder.phone}
                </strong>{" "}
                shortly to arrange delivery.
              </p>

              <div className="mt-7 rounded-xl bg-white border border-[#E5E3DC] p-5 text-left space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-[#E5E3DC] pb-3">
                  <span className="text-[#6B7280]">Product</span>
                  <span className="font-semibold text-[#141517] text-right">
                    {PRODUCT_NAME}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#E5E3DC] pb-3">
                  <span className="text-[#6B7280]">Pack</span>
                  <span className="font-semibold text-[#141517] text-right">
                    {submittedOrder.pack.label}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#E5E3DC] pb-3">
                  <span className="text-[#6B7280]">Pay on Delivery</span>
                  <span className="font-mono font-bold text-[#141517]">
                    KSh {submittedOrder.pack.priceKes.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6B7280]">Delivery Address</span>
                  <span className="text-[#141517] text-right inline-flex items-center gap-1.5">
                    <span>
                      {submittedOrder.address}, {submittedOrder.county}, Kenya
                    </span>
                    <KenyaFlag className="w-4 h-3" />
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSubmittedOrder(null)}
                className="mt-7 inline-flex items-center justify-center bg-[#141517] hover:bg-[#272A2E] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors cursor-pointer"
              >
                Place another order
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              {/* Left: Clean Warm-Bone Checkout Card */}
              <form
                onSubmit={handleSubmit}
                className="lg:col-span-7 rounded-2xl bg-[#F4F2EC] text-[#141517] p-6 sm:p-8 space-y-7 shadow-2xl shadow-black/40"
              >
                {/* 1. Pack Choice */}
                <div className="space-y-3">
                  <h3 className="font-bold text-base text-[#141517]">
                    1. Choose your package
                  </h3>

                  <div className="space-y-2.5">
                    {PACK_OPTIONS.map((pack) => {
                      const active = pack.id === selectedPackId;
                      return (
                        <button
                          key={pack.id}
                          type="button"
                          onClick={() => onSelectPack(pack.id)}
                          className={`w-full text-left rounded-xl p-4 border-2 transition-all flex items-center justify-between gap-3 cursor-pointer ${
                            active
                              ? "bg-white border-[#141517] shadow-xs"
                              : "bg-[#FAF9F6] border-[#DFDDD5] hover:border-[#9CA3AF]"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                active
                                  ? "border-[#141517] bg-[#141517]"
                                  : "border-[#9CA3AF]"
                              }`}
                            >
                              {active && (
                                <Check className="w-3 h-3 text-white stroke-[3]" />
                              )}
                            </span>
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-bold text-sm text-[#141517]">
                                  {pack.label}
                                </span>
                                {pack.badge && (
                                  <span className="text-[10px] font-bold uppercase tracking-wide bg-[#F5B800] text-[#111214] px-2 py-0.5 rounded">
                                    {pack.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-[#6B7280] mt-0.5">
                                {pack.vehiclesLabel}
                              </p>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <p className="font-mono font-bold text-base text-[#141517]">
                              KSh {pack.priceKes.toLocaleString()}
                            </p>
                            <p className="font-mono text-xs text-[#9CA3AF] line-through">
                              {pack.originalPriceKes.toLocaleString()}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Delivery Info */}
                <div className="space-y-4 pt-6 border-t border-[#DFDDD5]">
                  <h3 className="font-bold text-base text-[#141517]">
                    2. Delivery details (Kenya only)
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="first_name"
                        className="block text-xs font-semibold text-[#374151] mb-1.5"
                      >
                        First Name *
                      </label>
                      <input
                        id="first_name"
                        name="first_name"
                        type="text"
                        required
                        autoComplete="given-name"
                        placeholder="Brian"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full rounded-xl bg-white border border-[#D4D2C9] focus:border-[#141517] focus:ring-2 focus:ring-[#141517]/10 px-3.5 py-3 text-sm text-[#141517] placeholder:text-[#9CA3AF] outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="last_name"
                        className="block text-xs font-semibold text-[#374151] mb-1.5"
                      >
                        Last Name *
                      </label>
                      <input
                        id="last_name"
                        name="last_name"
                        type="text"
                        required
                        autoComplete="family-name"
                        placeholder="Kamau"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full rounded-xl bg-white border border-[#D4D2C9] focus:border-[#141517] focus:ring-2 focus:ring-[#141517]/10 px-3.5 py-3 text-sm text-[#141517] placeholder:text-[#9CA3AF] outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#374151] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="0712 345 678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#D4D2C9] focus:border-[#141517] focus:ring-2 focus:ring-[#141517]/10 px-3.5 py-3 text-sm text-[#141517] placeholder:text-[#9CA3AF] outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-2.5">
                    <label className="inline-flex items-center gap-2 text-xs text-[#4B5563] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={sameAsPhone}
                        onChange={(e) => setSameAsPhone(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#141517]"
                      />
                      <span>WhatsApp number is the same as my phone number</span>
                    </label>

                    {!sameAsPhone && (
                      <div>
                        <label
                          htmlFor="whatsapp_phone"
                          className="block text-xs font-semibold text-[#374151] mb-1.5"
                        >
                          WhatsApp Number (Optional)
                        </label>
                        <input
                          id="whatsapp_phone"
                          name="whatsapp_phone"
                          type="tel"
                          placeholder="07XX XXX XXX"
                          value={whatsappPhone}
                          onChange={(e) => setWhatsappPhone(e.target.value)}
                          className="w-full rounded-xl bg-white border border-[#D4D2C9] focus:border-[#141517] focus:ring-2 focus:ring-[#141517]/10 px-3.5 py-3 text-sm text-[#141517] placeholder:text-[#9CA3AF] outline-none transition-all"
                        />
                      </div>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="state"
                        className="block text-xs font-semibold text-[#374151] mb-1.5"
                      >
                        County *
                      </label>
                      <select
                        id="state"
                        name="state"
                        required
                        value={county}
                        onChange={(e) => setCounty(e.target.value)}
                        className="w-full rounded-xl bg-white border border-[#D4D2C9] focus:border-[#141517] focus:ring-2 focus:ring-[#141517]/10 px-3.5 py-3 text-sm text-[#141517] outline-none transition-all cursor-pointer"
                      >
                        {KENYA_COUNTIES.map((c) => (
                          <option key={c} value={c}>
                            {c} County
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#374151] mb-1.5">
                        Country
                      </span>
                      <div className="w-full rounded-xl bg-[#E7E4DC] border border-[#D4D2C9] px-3.5 py-3 text-sm text-[#141517] font-medium flex items-center justify-between">
                        <span className="inline-flex items-center gap-2">
                          <KenyaFlag className="w-4 h-3" />
                          <span>Kenya</span>
                        </span>
                        <span className="text-[11px] text-[#52525B]">
                          Kenya only
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="address"
                      className="block text-xs font-semibold text-[#374151] mb-1.5"
                    >
                      Delivery Address / Estate / Landmark *
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      required
                      rows={3}
                      placeholder="e.g. Westlands, Waiyaki Way near Sarit Centre, office/apartment details"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#D4D2C9] focus:border-[#141517] focus:ring-2 focus:ring-[#141517]/10 px-3.5 py-3 text-sm text-[#141517] placeholder:text-[#9CA3AF] outline-none transition-all resize-none"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-3.5 flex items-start gap-2.5 text-sm text-[#991B1B]">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-xl bg-[#F5B800] hover:bg-[#FFC61A] disabled:opacity-60 text-[#111214] font-bold text-base py-4 px-6 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting order...</span>
                    </>
                  ) : (
                    <span>
                      Place Order — KSh {selectedPack.priceKes.toLocaleString()}{" "}
                      (Pay on Delivery)
                    </span>
                  )}
                </button>

                <p className="text-center text-xs text-[#52525B] flex items-center justify-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  <span>
                    Pay M-Pesa or Cash only after inspecting your package.
                  </span>
                </p>
              </form>

              {/* Right: Matte Asphalt Order Summary */}
              <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
                <div className="rounded-2xl bg-[#1A1D22] border border-white/10 p-6 space-y-5">
                  <h3 className="font-bold text-xs uppercase tracking-[0.15em] text-[#9CA3AF]">
                    Order Summary
                  </h3>

                  <div className="flex items-center gap-4">
                    <div className="relative w-18 h-18 rounded-xl overflow-hidden border border-white/12 bg-white shrink-0">
                      <Image
                        src={PRODUCT_IMAGES.blisterCleanSq}
                        alt="Air Alert Tire Valve Cap 4-Pack"
                        fill
                        sizes="72px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[#F5F4F0]">
                        {PRODUCT_NAME}
                      </p>
                      <p className="text-xs text-[#A1A1AA] mt-0.5">
                        {selectedPack.label}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-white/10 text-sm">
                    <div className="flex justify-between text-[#A1A1AA]">
                      <span>Regular price</span>
                      <span className="font-mono line-through text-[#71717A]">
                        KSh {selectedPack.originalPriceKes.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#4ADE80]">
                      <span>Bundle savings</span>
                      <span className="font-mono font-semibold">
                        - KSh {selectedPack.savingsKes.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#A1A1AA]">
                      <span>Delivery ({county})</span>
                      <span className="font-mono font-semibold text-[#F5B800]">
                        FREE
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline pt-3 border-t border-white/10">
                      <span className="font-bold text-[#F5F4F0]">
                        Total on Delivery
                      </span>
                      <span className="font-mono font-bold text-2xl text-[#F5B800]">
                        KSh {selectedPack.priceKes.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#1A1D22] border border-white/10 p-6 space-y-4 text-xs text-[#A1A1AA]">
                  <div className="flex items-start gap-3">
                    <Truck className="w-4 h-4 text-[#F5B800] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#F5F4F0] text-sm">
                        Fast Kenya Dispatch
                      </p>
                      <p className="mt-0.5 leading-relaxed">
                        Same-day rider in Nairobi &amp; environs. 24–48 hrs to
                        Mombasa, Kisumu, Nakuru, Eldoret, and all 47 counties.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pt-4 border-t border-white/10">
                    <ShieldCheck className="w-4 h-4 text-[#F5B800] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#F5F4F0] text-sm">
                        Zero-Risk Delivery
                      </p>
                      <p className="mt-0.5 leading-relaxed">
                        Open the package, feel the metal alloy weight, and pay
                        via M-Pesa or Cash on the spot.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
