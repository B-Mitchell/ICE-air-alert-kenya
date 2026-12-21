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

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://airalert.co.ke");

const title = "Air Alert Kenya — Check All 4 Tyres In 1 Glance (Pay on Delivery)";
const description =
  "2.4 Bar rust-proof metal tire pressure indicator valve caps. Green = Safe, Yellow = Low, Red = Danger. Fits cars, SUVs & motorbikes. From KSh 2,850 with Free Pay-on-Delivery across Kenya.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Air Alert Kenya",
    "tire pressure valve cap Kenya",
    "tyre pressure monitor Nairobi",
    "car accessories Kenya",
    "pay on delivery Kenya",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "/",
    siteName: "Air Alert Kenya",
    title,
    description,
    images: [
      {
        url: "/og-preview.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Air Alert 2.4 Bar Metal Tire Pressure Indicator Valve Cap on Alloy Wheel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-preview.jpg"],
  },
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
