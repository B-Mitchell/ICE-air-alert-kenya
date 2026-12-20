import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Air Alert Kenya — 2.4 Bar Metal Tire Pressure Indicator Valve Caps",
  description:
    "Check your tyre pressure at a glance with rust-proof aluminium Air Alert 2.4 Bar valve caps. Green, yellow, and red visual pressure indicator for cars, SUVs, and motorbikes. Pay on delivery across Kenya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F7F6F2] text-[#141517] font-sans selection:bg-[#141517] selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
