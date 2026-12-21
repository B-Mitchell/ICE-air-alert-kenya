import { Suspense } from "react";
import type { Metadata } from "next";
import { ThankYouView } from "@/components/ThankYouView";

export const metadata: Metadata = {
  title: "Order Confirmed — Air Alert Kenya",
  description:
    "Thank you for your Air Alert Kenya order. Confirm your delivery on WhatsApp.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#121417] text-[#F5F4F0] flex items-center justify-center text-sm">
          Confirming your order...
        </div>
      }
    >
      <ThankYouView />
    </Suspense>
  );
}

