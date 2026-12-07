import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { BUSINESS_CONFIG } from "@/config/business";
import { ProductsExplorer } from "@/components/ProductsExplorer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Products",
  description: `Browse farm-fresh chicken, frozen chicken parts, fresh & frozen beef, buffalo meat, coastal tuna fish, and selected vegetables from ${BUSINESS_CONFIG.name} in Kerala.`,
};

export default function ProductsPage() {
  return (
    <div className="relative overflow-hidden bg-[#FAF8F2] pb-20 sm:pb-28">
      {/* Subtle Background Decorative Graphics */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-[480px] h-80 w-80 rounded-full bg-[#EAF3DE]/70 blur-3xl" />
        <div className="absolute -right-24 top-[720px] h-96 w-96 rounded-full bg-[#DCE6D0]/50 blur-3xl" />
        <div className="absolute -left-20 bottom-32 h-80 w-80 rounded-full bg-[#EAF3DE]/70 blur-3xl" />
        <div className="absolute right-10 bottom-20 h-72 w-72 rounded-full bg-[#F2A541]/10 blur-3xl" />
      </div>

      {/* Hero Banner – Redesigned */}
      <section className="relative flex min-h-[380px] w-full items-center overflow-hidden bg-[#143622] text-white sm:min-h-[440px] lg:min-h-[500px]">
        <Image
          src="/images/products/products-hero-wave.webp"
          alt="All Mayura Foods & Farm Products products including fresh chicken, frozen chicken drumsticks, tuna steaks, beef, buffalo meat, and fresh vegetables"
          fill
          priority
          unoptimized
          className="object-cover object-bottom"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#143622]/85 via-[#143622]/65 to-[#143622]/25 md:from-[#143622]/70 md:via-[#143622]/25 md:via-45% md:to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full">
          <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
            <span className="animate-hero-title inline-block rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2A541] backdrop-blur-sm">
              Fresh &bull; Frozen &bull; Farm-Direct
            </span>
            <h1 className="animate-hero-title mt-3 font-serif text-4xl font-bold tracking-tight sm:text-5xl">
              Our Products
            </h1>
            <p className="animate-hero-subtitle mt-2.5 max-w-md text-sm leading-relaxed text-white/90 sm:max-w-lg sm:text-base">
              Farm-fresh chicken, blast-frozen cuts, quality beef &amp; buffalo
              meat, coastal tuna, and daily Kerala vegetables.
            </p>
            <div className="animate-hero-actions mt-5">
              <WhatsAppButton
                label="Enquire on WhatsApp"
                variant="accent"
                size="md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalog */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <Suspense
          fallback={
            <div className="py-12 text-center text-sm text-[#333333]/60">
              Loading products...
            </div>
          }
        >
          <ProductsExplorer />
        </Suspense>
      </section>
    </div>
  );
}
