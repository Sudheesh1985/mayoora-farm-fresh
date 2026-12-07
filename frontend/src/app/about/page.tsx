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
  ShieldCheck,
  Snowflake,
  Sprout,
  Users,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${BUSINESS_CONFIG.name}, a Kerala-based food brand committed to bringing fresh, safe, and high-quality chicken, meat, seafood, and vegetables to every household.`,
};

const PRODUCT_CATEGORIES = [
  {
    title: "Fresh Chicken",
    subtitle: "Live & freshly cut farm chicken",
    image: "/images/vision/03-fresh-chicken.webp",
    imageAlt: "Whole fresh chicken on a wooden board with greens",
    imagePos: "object-center",
    href: `/products?category=${encodeURIComponent("Chicken")}`,
    icon: Drumstick,
  },
  {
    title: "Frozen Chicken",
    subtitle: "Drumsticks, breasts & wings",
    image: "/images/vision/05-frozen-chicken-parts.webp",
    imageAlt: "Hygienically packed frozen chicken drumsticks",
    imagePos: "object-center",
    href: `/products?category=${encodeURIComponent("Frozen Chicken")}`,
    icon: Snowflake,
  },
  {
    title: "Beef & Buffalo Meat",
    subtitle: "Tender fresh & frozen cuts",
    image: "/images/vision/04-beef-buffalo-meat.webp",
    imageAlt: "Freshly cubed beef and buffalo meat",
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
    imageAlt: "Fresh lettuce, tomatoes, yellow bell pepper, and carrots",
    imagePos: "object-center",
    href: `/products?category=${encodeURIComponent("Vegetables")}`,
    icon: Leaf,
  },
];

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
    icon: Sprout,
  },
];

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden bg-[#FAF8F2] pb-20 sm:pb-28">
      {/* Subtle Background Decorative Graphics */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-[420px] h-80 w-80 rounded-full bg-[#EAF3DE]/70 blur-3xl" />
        <div className="absolute -right-24 top-[620px] h-96 w-96 rounded-full bg-[#DCE6D0]/50 blur-3xl" />
        <div className="absolute -left-20 bottom-24 h-80 w-80 rounded-full bg-[#EAF3DE]/70 blur-3xl" />
        <div className="absolute right-8 bottom-16 h-72 w-72 rounded-full bg-[#F2A541]/10 blur-3xl" />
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
            stroke="#FAF8F2"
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

      {/* Hero Banner (Unchanged) */}
      <section className="relative aspect-[3/1] min-h-[260px] w-full overflow-hidden bg-[#143622] text-white">
        <Image
          src="/images/about/about-hero-wave.webp"
          alt="Fresh whole chicken, red meat cubes, and farm vegetables"
          fill
          priority
          unoptimized
          className="object-cover object-bottom"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#143622]/85 via-[#143622]/60 to-[#143622]/20 md:from-[#143622]/55 md:via-[#143622]/20 md:to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 flex h-full items-center">
          <div className="mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
            <h1 className="animate-hero-title font-serif text-3xl font-bold tracking-tight sm:text-5xl">
              About Us
            </h1>
            <p className="animate-hero-subtitle mt-2 max-w-md text-sm leading-relaxed text-white/85 sm:mt-3 sm:max-w-xl sm:text-lg">
              Quality, hygiene, and reliable farm-fresh service for households
              and kitchens across Kerala.
            </p>
            <div className="animate-hero-actions mt-3 h-1 w-10 rounded-full bg-[#76B82A] sm:mt-4" />
          </div>
        </div>
      </section>

      {/* Section 1: About Mayura Foods & Farm Products (Modern Editorial 2-Column Split) */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Layered Farm Photo Frame */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div
                className="absolute -bottom-4 -left-4 h-full w-full rounded-3xl border border-[#D4E6C3] bg-[#EAF3DE]"
                aria-hidden="true"
              />
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#E2E4D9] bg-white shadow-lg">
                <Image
                  src="/images/home/hero-spread-hd.webp"
                  alt="Fresh chicken, frozen drumsticks, tuna steaks, beef, buffalo meat, and farm-fresh vegetables"
                  fill
                  unoptimized
                  className="object-cover object-right scale-[1.42] origin-[96%_92%]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent p-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#1B431E] shadow-sm backdrop-blur-sm">
                    <Leaf className="h-3.5 w-3.5 text-[#65A30D]" aria-hidden="true" />
                    <span>Kerala Farm-to-Table • Daily Fresh</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Copy + Highlights + CTAs */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF3DE] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#1B431E]">
              <Sprout className="h-4 w-4 text-[#65A30D]" aria-hidden="true" />
              <span>About Us</span>
            </div>

            <h2 className="font-serif text-3xl font-bold leading-tight text-[#1B431E] sm:text-4xl">
              About Mayura Foods & Farm Products
            </h2>

            <p className="text-base leading-relaxed text-[#333333]/90">
              Mayura Foods & Farm Products is a Kerala-based food brand committed to
              bringing fresh, safe and high-quality chicken, meat, seafood and
              vegetables to every household. We focus on quality, hygiene and
              reliable service, so you can enjoy fresh and wholesome food with
              complete peace of mind.
            </p>

            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-[#DCE6D0] bg-white p-4 shadow-2xs">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#65A30D]"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-sm font-bold text-[#1B431E]">
                    Own Kerala Farm
                  </div>
                  <p className="mt-0.5 text-xs text-[#333333]/75">
                    Responsible poultry care &amp; sourcing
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
                    Homes &amp; Kitchens
                  </div>
                  <p className="mt-0.5 text-xs text-[#333333]/75">
                    Retail, hotel &amp; restaurant supply
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/vision"
                className="inline-flex items-center gap-2 rounded-full bg-[#1B431E] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#143316] hover:shadow-md"
              >
                <span>Our Vision</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#1B431E] bg-white px-7 py-3 text-sm font-semibold text-[#1B431E] transition-colors duration-200 hover:bg-[#1B431E] hover:text-white"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Our Commitments (Contrasting White Band, Center-Aligned Cards) */}
      <section className="relative z-10 border-y border-[#E2E4D9] bg-white py-16 sm:py-24">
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
                  className="group flex flex-col items-center rounded-3xl border border-[#DCE6D0] bg-[#FAF8F2] p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#74B72E]/60 hover:bg-white hover:shadow-md"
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

      {/* Section 3: Freshness in Every Category (5-Card Row incl. Tuna) */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#65A30D]">
            <span className="h-px w-8 bg-[#CBE0B4]" />
            <span>Our Products</span>
            <span className="h-px w-8 bg-[#CBE0B4]" />
          </div>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#1B431E] sm:text-4xl">
            Freshness in Every Category
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#333333]/85 sm:text-base">
            A wide range of fresh and frozen products—from farm-raised poultry
            and meats to coastal tuna and daily vegetables.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {PRODUCT_CATEGORIES.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.title}
                href={category.href}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#DCE6D0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#74B72E]/60 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAF3DE]">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    unoptimized
                    className={`object-cover ${category.imagePos} transition-transform duration-500 group-hover:scale-105`}
                  />
                  <div className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-[#1B431E] shadow-sm backdrop-blur-sm">
                    <Icon className="h-4 w-4 text-[#65A30D]" aria-hidden="true" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 text-center">
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#1B431E] group-hover:text-[#65A30D] transition-colors">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#333333]/75">
                      {category.subtitle}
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
