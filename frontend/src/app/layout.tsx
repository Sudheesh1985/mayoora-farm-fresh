import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BUSINESS_CONFIG } from "@/config/business";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_CONFIG.siteUrl),
  title: {
    default: `${BUSINESS_CONFIG.name} – ${BUSINESS_CONFIG.tagline}`,
    template: `%s | ${BUSINESS_CONFIG.name}`,
  },
  description:
    "Mayura Foods & Farm Products is a trusted poultry farm and fresh & frozen meat supplier in Kerala, India. Live chicken, freshly cut chicken, frozen chicken parts, beef, buffalo meat, and fresh vegetables.",
  keywords: [
    "Mayura Foods & Farm Products",
    "poultry farm Kerala",
    "fresh chicken Kerala",
    "frozen chicken Kerala",
    "live chicken Thrissur",
    "fresh beef Kerala",
    "buffalo meat Kerala",
    "farm fresh vegetables Kerala",
    "wholesale meat supplier Kerala",
  ],
  openGraph: {
    title: `${BUSINESS_CONFIG.name} – ${BUSINESS_CONFIG.tagline}`,
    description: BUSINESS_CONFIG.shortDescription,
    locale: "en_IN",
    type: "website",
    siteName: BUSINESS_CONFIG.name,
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
      className={`${plusJakarta.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAFAF5] text-[#252525]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
