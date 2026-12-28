"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, MessageCircle, ArrowLeft, Clock } from "lucide-react";
import {
  buildWhatsAppOrderUrl,
  PACK_OPTIONS,
  PRODUCT_NAME,
} from "@/lib/config";
import { trackMetaEvent } from "@/lib/metaPixel";
import { trackTikTokEvent } from "@/lib/tiktokPixel";
import { KenyaFlag } from "@/components/KenyaFlag";

export function ThankYouView() {
  const searchParams = useSearchParams();
  const [countdown, setCountdown] = useState(3);
  const [autoRedirectCancelled, setAutoRedirectCancelled] = useState(false);
  const purchaseTrackedRef = useRef(false);

  const firstName = searchParams.get("firstName") || "Valued Customer";
  const lastName = searchParams.get("lastName") || "";
  const phone = searchParams.get("phone") || "";
  const county = searchParams.get("county") || "Nairobi";
  const address = searchParams.get("address") || "";
  const packId = searchParams.get("packId") || PACK_OPTIONS[1].id;

  const pack =
    PACK_OPTIONS.find((p) => p.id === packId) ?? PACK_OPTIONS[1];

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppOrderUrl({
        firstName,
        lastName,
        phone,
        county,
        address,
        packLabel: pack.label,
        priceKes: pack.priceKes,
      }),
    [firstName, lastName, phone, county, address, pack.label, pack.priceKes]
  );

  // Track Meta & TikTok Pixel conversion events once when the thank-you page loads
  useEffect(() => {
    if (purchaseTrackedRef.current) return;
    purchaseTrackedRef.current = true;

    trackMetaEvent("Purchase", {
      value: pack.priceKes,
      currency: "KES",
      content_name: `${PRODUCT_NAME} - ${pack.label}`,
      content_type: "product",
      num_items: pack.capsCount,
    });

    trackTikTokEvent("CompletePayment", {
      value: pack.priceKes,
      currency: "KES",
      contents: [
        {
          content_id: pack.id,
          content_type: "product",
          content_name: `${PRODUCT_NAME} - ${pack.label}`,
          quantity: pack.capsCount,
          price: pack.priceKes,
        },
      ],
    });
  }, [pack.id, pack.priceKes, pack.label, pack.capsCount]);

  useEffect(() => {
    if (autoRedirectCancelled) return;

    if (countdown <= 0) {
      window.location.href = whatsappUrl;
      return;
    }

    const timer = window.setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [countdown, autoRedirectCancelled, whatsappUrl]);

  return (
    <div className="min-h-screen bg-[#121417] text-[#F5F4F0] flex flex-col">
      {/* Minimal Top Header */}
      <header className="border-b border-white/10 bg-[#0B0C0E] py-4 px-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-[#1E2126] border border-white/12 flex flex-col items-center justify-center gap-[2.5px] p-1">
              <span className="w-3.5 h-[3px] rounded-full bg-[#DC2626]" />
              <span className="w-3.5 h-[3px] rounded-full bg-[#F5B800]" />
              <span className="w-3.5 h-[3px] rounded-full bg-[#16A34A]" />
            </div>
            <span className="font-bold text-base tracking-tight text-[#F5F4F0]">
              AIR ALERT KENYA
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-[#F5F4F0] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Store</span>
          </Link>
        </div>
      </header>

      {/* Confirmation Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:py-16">
        <div className="w-full max-w-xl rounded-2xl bg-[#F4F2EC] text-[#141517] p-7 sm:p-10 shadow-2xl shadow-black/50 text-center">
          <div className="w-16 h-16 rounded-full bg-[#DCFCE7] text-[#166534] flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#166534] mb-2">
            Order Confirmed
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141517]">
            Asante, {firstName}! Your order has been received.
          </h1>
          <p className="text-sm sm:text-base text-[#4B5563] mt-2.5 leading-relaxed">
            Tap the button below to confirm your delivery directly on WhatsApp
            so our Kenya dispatch team can assign your rider right away.
          </p>

          {/* Auto-redirect status */}
          <div className="mt-5 rounded-xl bg-[#EAE7DF] border border-[#D8D4C9] px-4 py-3 text-xs text-[#3F3F46] flex items-center justify-center gap-2">
            <Clock className="w-4 h-4 text-[#141517] shrink-0" />
            {autoRedirectCancelled ? (
              <span>Auto-redirect paused. Tap the WhatsApp button anytime.</span>
            ) : countdown > 0 ? (
              <span>
                Opening WhatsApp automatically in{" "}
                <strong className="font-mono text-[#141517]">
                  {countdown}s
                </strong>
                ...
              </span>
            ) : (
              <span>Opening WhatsApp...</span>
            )}
          </div>

          {/* Primary WhatsApp CTA */}
          <a
            href={whatsappUrl}
            className="mt-5 w-full inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-base py-4 px-6 rounded-xl transition-colors shadow-sm"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Confirm Order on WhatsApp Now</span>
          </a>

          {!autoRedirectCancelled && countdown > 0 && (
            <button
              type="button"
              onClick={() => setAutoRedirectCancelled(true)}
              className="mt-2.5 text-xs text-[#6B7280] hover:text-[#141517] underline underline-offset-4 cursor-pointer"
            >
              Stay on this page
            </button>
          )}

          {/* Order Summary Box */}
          <div className="mt-7 rounded-xl bg-white border border-[#E2DFD7] p-5 text-left space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-[#E5E3DC] pb-3">
              <span className="text-[#6B7280]">Product</span>
              <span className="font-semibold text-[#141517] text-right">
                {PRODUCT_NAME}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E5E3DC] pb-3">
              <span className="text-[#6B7280]">Package</span>
              <span className="font-semibold text-[#141517] text-right">
                {pack.label}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E5E3DC] pb-3">
              <span className="text-[#6B7280]">Amount (Pay on Delivery)</span>
              <span className="font-mono font-bold text-[#141517]">
                KSh {pack.priceKes.toLocaleString()}
              </span>
            </div>
            {phone && (
              <div className="flex justify-between gap-4 border-b border-[#E5E3DC] pb-3">
                <span className="text-[#6B7280]">Phone</span>
                <span className="font-mono text-[#141517]">{phone}</span>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Delivery Location</span>
              <span className="text-[#141517] text-right inline-flex items-center justify-end gap-1.5">
                <span>
                  {address ? `${address}, ` : ""}
                  {county}, Kenya
                </span>
                <KenyaFlag className="w-4 h-3" />
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

