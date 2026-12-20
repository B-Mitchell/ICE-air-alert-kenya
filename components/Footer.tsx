import { KenyaFlag } from "@/components/KenyaFlag";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0C0E] py-10 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-[#1A1D22] border border-white/12 flex flex-col items-center justify-center gap-[2px] p-1">
            <span className="w-3 h-[2.5px] rounded-full bg-[#DC2626]" />
            <span className="w-3 h-[2.5px] rounded-full bg-[#F5B800]" />
            <span className="w-3 h-[2.5px] rounded-full bg-[#16A34A]" />
          </div>
          <span className="font-bold text-[#F5F4F0] text-sm tracking-tight">
            AIR ALERT KENYA
          </span>
        </div>

        <p className="inline-flex items-center gap-2 text-center">
          <KenyaFlag className="w-4 h-3" />
          <span>
            Nationwide Delivery Across All 47 Counties · Pay on Delivery (M-Pesa
            or Cash)
          </span>
        </p>

        <p>© 2026 Air Alert Kenya. All rights reserved.</p>
      </div>
    </footer>
  );
}
