import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Beef,
  CheckCircle2,
  Drumstick,
  Fish,
  Leaf,
  RefreshCw,
  ShieldCheck,
  Snowflake,
  Sprout,
  Users,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

export const metadata: Metadata = {
  title: "Our Vision",
  description: `Discover the vision and commitments of ${BUSINESS_CONFIG.name} — making safe, hygienic, farm-fresh chicken, meat, and vegetables accessible to every household in Kerala.`,
};

const COMMITMENTS = [
  {
    title: "Quality & Freshness",
    description: "Carefully sourced and fresh products.",
    icon: Leaf,
  },
  {
    title: "Food Safety",
    description: "Hygienic handling, processing and storage.",
    icon: ShieldCheck,
  },
  {
    title: "Customer Trust",
    description: "Transparent, reliable and customer-friendly service.",
    icon: Users,
  },
  {
    title: "Sustainable Practices",
    description: "Responsible farming and eco-friendly operations.",
    icon: RefreshCw,
  },
];

const FAMILY_PRODUCTS = [
  {
    title: "Fresh Chicken",
    subtitle: "Live & freshly cut farm chicken",
    image: "/images/vision/03-fresh-chicken.webp",
    imageAlt: "Fresh farm chicken cuts from Mayura Foods & Farm Products",
    imagePos: "object-center",
    href: `/products?category=${encodeURIComponent("Chicken")}`,
    icon: Drumstick,
  },
  {
    title: "Frozen Chicken",
    subtitle: "Drumsticks, breasts & wings",
    image: "/images/vision/05-frozen-chicken-parts.webp",
    imageAlt: "Hygienically packed frozen chicken parts",
    imagePos: "object-center",
    href: `/products?category=${encodeURIComponent("Frozen Chicken")}`,
    icon: Snowflake,
  },
  {
    title: "Beef & Buffalo Meat",
    subtitle: "Tender fresh & frozen cuts",
    image: "/images/vision/04-beef-buffalo-meat.webp",
    imageAlt: "Quality fresh and frozen beef and buffalo meat",
    imagePos: "object-center",
    href: `/products?category=${encodeURIComponent("Beef")}`,
    icon: Beef,
  },
  {
    title: "Fresh Tuna Fish",
    subtitle: "Chilled coastal tuna steaks",
    image: "/images/home/hero-tuna-sea-hd.webp",
    imageAlt: "Fresh coastal tuna fish and ruby-red tuna steaks on crushed ice",
    imagePos: "object-[85%_center]",
    href: "/products",
    icon: Fish,
  },
  {
    title: "Fresh Vegetables",
    subtitle: "Daily Kerala farm harvest",
    image: "/images/vision/06-fresh-vegetables.webp",
    imageAlt: "Farm-fresh Kerala vegetables",
    imagePos: "object-center",
    href: `/products?category=${encodeURIComponent("Vegetables")}`,
    icon: Leaf,
  },
];

export default function VisionPage() {
  return (
    <div className="relative overflow-hidden bg-[#FAF8F3] pb-20 sm:pb-28">
      {/* Subtle Background Decorative Graphics */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-[420px] h-80 w-80 rounded-full bg-[#EAF3DE]/70 blur-3xl" />
        <div className="absolute -right-24 top-[620px] h-96 w-96 rounded-full bg-[#DCE6D0]/50 blur-3xl" />
        <div className="absolute -left-20 bottom-24 h-80 w-80 rounded-full bg-[#EAF3DE]/70 blur-3xl" />
        <div className="absolute right-8 bottom-16 h-72 w-72 rounded-full bg-[#F2A541]/10 blur-3xl" />
        {/* Faint Botanical Leaf Silhouette */}
        <svg
          viewBox="0 0 200 200"
          fill="none"
          className="absolute right-6 top-[460px] h-56 w-56 text-[#1B431E]/[0.04]"
        >
          <path
            d="M30 170C30 90 90 30 170 30C170 110 110 170 30 170Z"
            fill="currentColor"
          />
          <path
            d="M30 170L150 50"
            stroke="#FAF8F3"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
        <svg
          viewBox="0 0 200 200"
          fill="none"
          className="absolute left-6 bottom-12 h-52 w-52 -rotate-12 text-[#1B431E]/[0.04]"
        >
          <path
            d="M30 170C30 90 90 30 170 30C170 110 110 170 30 170Z"
            fill="currentColor"
          />
        </svg>
      </div>
      {/* Hero Banner */}
      <section className="relative aspect-[3/1] min-h-[260px] w-full overflow-hidden bg-[#122E15] text-white">
        <Image
          src="/images/vision/01-hero-fresh-food-wave.webp"
          alt="Fresh chicken, meat, and farm vegetables on a wooden cutting board"
          fill
          priority
          unoptimized
          className="object-cover object-bottom"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#122E15]/85 via-[#122E15]/60 to-[#122E15]/20 md:from-[#122E15]/55 md:via-[#122E15]/20 md:to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 flex h-full items-center">
          <div className="mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
            <h1 className="animate-hero-title font-serif text-3xl font-bold tracking-tight sm:text-5xl">
              Our Vision
            </h1>
            <p className="animate-hero-subtitle mt-2 max-w-md text-sm leading-relaxed text-white/85 sm:mt-3 sm:max-w-xl sm:text-lg">
              Safe, hygienic, and farm-fresh food made accessible to every
              household in Kerala.
            </p>
            <div className="animate-hero-actions mt-3 h-1 w-10 rounded-full bg-[#74B72E] sm:mt-4" />
          </div>
        </div>
      </section>

      {/* Section 1: Our Vision (Modern Editorial 2-Column Split) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF3DE] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#1B431E]">
              <Sprout className="h-4 w-4 text-[#65A30D]" aria-hidden="true" />
              <span>Our Vision</span>
            </div>

            <h2 className="font-serif text-3xl font-bold leading-tight text-[#1B431E] sm:text-4xl">
              Safe, Hygienic &amp; Farm-Fresh Food for Every Kerala Home
            </h2>

            <p className="text-base leading-relaxed text-[#333333]/90">
              To become Kerala&apos;s most trusted destination for fresh
              chicken, quality meat and farm-fresh vegetables by making safe,
              hygienic and high-quality food easily accessible to every
              household.
            </p>

            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-[#DCE6D0] bg-white p-4 shadow-2xs">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#65A30D]"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-sm font-bold text-[#1B431E]">
                    Strict Hygiene
                  </div>
                  <p className="mt-0.5 text-xs text-[#333333]/75">
                    Clean handling &amp; cold-chain care
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#DCE6D0] bg-white p-4 shadow-2xs">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#65A30D]"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-sm font-bold text-[#1B431E]">
                    Everyday Access
                  </div>
                  <p className="mt-0.5 text-xs text-[#333333]/75">
                    For homes, hotels &amp; restaurants
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#1B431E] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#143316] hover:shadow-md"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Layered Modern Frame */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div
                className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-[#EAF3DE] border border-[#D4E6C3]"
                aria-hidden="true"
              />
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#E2E4D9] bg-white shadow-lg">
                <Image
                  src="/images/products/products-hero-wave.webp"
                  alt="Fresh chicken, frozen drumsticks, tuna steaks, beef, buffalo meat, and farm-fresh vegetables from Mayura Foods & Farm Products"
                  fill
                  unoptimized
                  className="object-cover object-right scale-[1.55] origin-[98%_42%]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent p-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#1B431E] shadow-sm backdrop-blur-sm">
                    <Leaf className="h-3.5 w-3.5 text-[#65A30D]" aria-hidden="true" />
                    <span>Rooted in Kerala • Farm-to-Kitchen</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Our Commitments (Elevated 4-Card Band) */}
      <section className="border-y border-[#E2E4D9] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#65A30D]">
              <span className="h-px w-8 bg-[#CBE0B4]" />
              <span>What We Stand For</span>
              <span className="h-px w-8 bg-[#CBE0B4]" />
            </div>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1B431E] sm:text-4xl">
              Our Commitments
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#333333]/80 sm:text-base">
              Every order is backed by our core promise of freshness, safety,
              and honest service.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group flex flex-col items-center rounded-3xl border border-[#DCE6D0] bg-[#FAF8F3] p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#74B72E]/60 hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF3DE] text-[#65A30D] transition-colors group-hover:bg-[#1B431E] group-hover:text-white">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>

                  <h3 className="mt-6 font-serif text-xl font-bold text-[#1B431E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#333333]/80">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Fresh for Your Family (Redesigned 5-Card Row incl. Tuna) */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#65A30D]">
            <span className="h-px w-8 bg-[#CBE0B4]" />
            <span>Farm &amp; Coastal Range</span>
            <span className="h-px w-8 bg-[#CBE0B4]" />
          </div>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#1B431E] sm:text-4xl">
            Fresh for Your Family
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#333333]/85 sm:text-base">
            A wide range of fresh and frozen products—from farm-raised poultry
            and meats to coastal tuna and daily vegetables.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {FAMILY_PRODUCTS.map((product) => {
            const Icon = product.icon;
            return (
              <Link
                key={product.title}
                href={product.href}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#DCE6D0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#74B72E]/60 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAF3DE]">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    unoptimized
                    className={`object-cover ${product.imagePos} transition-transform duration-500 group-hover:scale-105`}
                  />
                  <div className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-[#1B431E] shadow-sm backdrop-blur-sm">
                    <Icon className="h-4 w-4 text-[#65A30D]" aria-hidden="true" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 text-center">
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#1B431E] group-hover:text-[#65A30D] transition-colors">
                      {product.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#333333]/75">
                      {product.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 inline-flex items-center justify-center gap-1 text-xs font-semibold text-[#1B431E] group-hover:text-[#65A30D]">
                    <span>Explore</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
