import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Beef,
  CheckCircle2,
  ChevronRight,
  Drumstick,
  Fish,
  Leaf,
  MessageCircle,
  Package,
  ShieldCheck,
  Smartphone,
  Snowflake,
  Truck,
  Users,
} from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "@/config/business";
import { HeroSlider } from "@/components/HeroSlider";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: `${BUSINESS_CONFIG.name} – ${BUSINESS_CONFIG.tagline}`,
  description:
    "From our farm to your kitchen – fresh chicken, frozen chicken, beef & buffalo meat, coastal tuna fish, and farm-fresh vegetables in Kerala.",
};

const HOME_CATEGORIES = [
  {
    title: "Fresh Chicken",
    description: "Live chicken and freshly cut curry pieces.",
    image: "/images/vision/03-fresh-chicken.webp",
    imageAlt: "Freshly cleaned whole chicken and curry cuts",
    imagePos: "object-center",
    href: `/products?category=${encodeURIComponent("Chicken")}`,
    icon: Drumstick,
  },
  {
    title: "Frozen Chicken",
    description: "Leg pieces, breasts, and frozen wings.",
    image: "/images/vision/05-frozen-chicken-parts.webp",
    imageAlt: "Frozen chicken drumsticks and cuts",
    imagePos: "object-center",
    href: `/products?category=${encodeURIComponent("Frozen Chicken")}`,
    icon: Snowflake,
  },
  {
    title: "Beef & Buffalo Meat",
    description: "Tender fresh and frozen meat cuts.",
    image: "/images/vision/04-beef-buffalo-meat.webp",
    imageAlt: "Quality beef and buffalo meat cubes",
    imagePos: "object-center",
    href: `/products?category=${encodeURIComponent("Beef")}`,
    icon: Beef,
  },
  {
    title: "Fresh Tuna Fish",
    description: "Chilled coastal tuna steaks on ice.",
    image: "/images/home/hero-tuna-sea-hd.webp",
    imageAlt: "Fresh coastal tuna fish and ruby-red tuna steaks",
    imagePos: "object-[85%_center]",
    href: `/products?category=${encodeURIComponent("Seafood")}`,
    icon: Fish,
  },
  {
    title: "Fresh Vegetables",
    description: "Farm-fresh vegetables picked daily.",
    image: "/images/vision/06-fresh-vegetables.webp",
    imageAlt: "Farm-fresh Kerala vegetables",
    imagePos: "object-center",
    href: `/products?category=${encodeURIComponent("Vegetables")}`,
    icon: Leaf,
  },
];

const WHY_CHOOSE_PILLARS = [
  {
    label: "Quality Selection",
    detail: "Carefully sourced daily",
    icon: ShieldCheck,
  },
  {
    label: "Hygienic Handling",
    detail: "Sanitized cut & pack",
    icon: Leaf,
  },
  {
    label: "Proper Cold Storage",
    detail: "Locked-in freshness",
    icon: Snowflake,
  },
  {
    label: "Convenient Ordering",
    detail: "Fast WhatsApp & call",
    icon: Truck,
  },
  {
    label: "Customer Friendly",
    detail: "Homes & hotels served",
    icon: Users,
  },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden bg-[#FAF8F2]">
      {/* Hero Slider (Unchanged) */}
      <HeroSlider />

      {/* Subtle Background Decorative Graphics */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-28 top-[640px] h-96 w-96 rounded-full bg-[#EAF3DE]/75 blur-3xl" />
        <div className="absolute -right-28 top-[820px] h-96 w-96 rounded-full bg-[#DCE6D0]/55 blur-3xl" />
        <div className="absolute -left-20 top-[1680px] h-80 w-80 rounded-full bg-[#EAF3DE]/70 blur-3xl" />
        <div className="absolute right-8 bottom-36 h-80 w-80 rounded-full bg-[#F2A541]/10 blur-3xl" />
        <svg
          viewBox="0 0 200 200"
          fill="none"
          className="absolute right-6 top-[680px] h-64 w-64 text-[#1B431E]/[0.035]"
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
          className="absolute left-6 bottom-24 h-56 w-56 -rotate-12 text-[#1B431E]/[0.035]"
        >
          <path
            d="M30 170C30 90 90 30 170 30C170 110 110 170 30 170Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Section 1: 5-Column Product Category Showcase */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#65A30D]">
            <span className="h-px w-8 bg-[#CBE0B4]" />
            <span>Our Products</span>
            <span className="h-px w-8 bg-[#CBE0B4]" />
          </div>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#1B431E] sm:text-4xl">
            Wide Range of Fresh &amp; Quality Products
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#333333]/80 sm:text-base">
            From our farm to your kitchen – fresh chicken, frozen cuts, quality
            meats, coastal tuna, and daily farm-fresh vegetables.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {HOME_CATEGORIES.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.title}
                href={category.href}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#DCE6D0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#74B72E]/60 hover:shadow-xl"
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
                    <h3 className="font-serif text-base font-bold text-[#1B431E] transition-colors group-hover:text-[#65A30D]">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#333333]/75">
                      {category.description}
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

      {/* Section 2: Why Choose Mayura Foods & Farm Products (Contrasting White Band) */}
      <section className="relative z-10 border-y border-[#E2E4D9] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Layered Farm Photo */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  className="absolute -bottom-4 -left-4 h-full w-full rounded-3xl border border-[#D4E6C3] bg-[#EAF3DE]"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#E2E4D9] bg-white shadow-lg">
                  <Image
                    src="/images/home/hero-spread-hd.webp"
                    alt="Fresh chicken, frozen drumsticks, tuna steaks, beef, buffalo meat, and farm-fresh vegetables"
                    fill
                    unoptimized
                    className="object-cover object-right scale-[1.42] origin-[96%_92%]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent p-5">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#1B431E] shadow-sm backdrop-blur-sm">
                      <ShieldCheck
                        className="h-3.5 w-3.5 text-[#65A30D]"
                        aria-hidden="true"
                      />
                      <span>Own Kerala Farm • Hygienic Supply</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pillars Grid */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF3DE] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#1B431E]">
                <Leaf className="h-4 w-4 text-[#65A30D]" aria-hidden="true" />
                <span>Why Choose Mayura Foods & Farm Products</span>
              </div>

              <h2 className="font-serif text-3xl font-bold leading-tight text-[#1B431E] sm:text-4xl">
                Quality, Freshness and Trust in Every Order
              </h2>

              <p className="max-w-2xl text-base leading-relaxed text-[#333333]/85">
                Built on honest farming, clean handling, and dependable daily
                supply for families, hotels, and restaurants across Kerala.
              </p>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-3">
                {WHY_CHOOSE_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.label}
                      className="flex items-start gap-3.5 rounded-2xl border border-[#DCE6D0] bg-[#FAF8F2] p-4 transition-colors hover:border-[#74B72E]/60 hover:bg-white"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF3DE] text-[#65A30D]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#1B431E]">
                          {pillar.label}
                        </div>
                        <p className="mt-0.5 text-xs text-[#333333]/75">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Freshness & Quality Promise Banner */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#1B431E] text-white shadow-xl">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            <div className="relative z-10 space-y-5 p-8 sm:p-12 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F2A541]">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Our Freshness &amp; Quality Promise</span>
              </div>

              <h2 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
                Hygienically Processed, Cold-Chain Protected
              </h2>

              <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                Hygienic processing, proper storage, quality checks and careful
                packaging to ensure you always get fresh and safe products.
              </p>

              <div className="flex flex-wrap gap-x-6 gap-y-2.5 pt-1 text-xs font-medium text-white/90 sm:text-sm">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#74B72E]" aria-hidden="true" />
                  Sanitized Cut &amp; Pack
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#74B72E]" aria-hidden="true" />
                  Temperature Controlled
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#74B72E]" aria-hidden="true" />
                  Daily Quality Checks
                </span>
              </div>
            </div>

            <div className="relative h-60 w-full lg:col-span-5 lg:h-full lg:min-h-[300px]">
              <Image
                src="/images/products/cat-frozen-chicken.jpg"
                alt="Hygienically packed fresh and frozen meat trays"
                fill
                unoptimized
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-[#1B431E] lg:bg-gradient-to-r lg:from-[#1B431E] lg:via-[#1B431E]/45 lg:to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: How to Order – 3 Simple Steps (Contrasting White Band) */}
      <section className="relative z-10 border-y border-[#E2E4D9] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#65A30D]">
              <span className="h-px w-8 bg-[#CBE0B4]" />
              <span>How to Order</span>
              <span className="h-px w-8 bg-[#CBE0B4]" />
            </div>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1B431E] sm:text-4xl">
              Get Your Favourite Products in 3 Simple Steps
            </h2>
          </div>

          <div className="mt-12 flex flex-col items-stretch gap-5 lg:flex-row lg:items-center">
            <Link
              href="/products"
              className="group flex flex-1 flex-col items-center rounded-3xl border border-[#DCE6D0] bg-[#FAF8F2] p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#74B72E]/60 hover:bg-white hover:shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF3DE] text-[#1B431E] transition-colors group-hover:bg-[#1B431E] group-hover:text-white">
                <Smartphone className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-bold text-[#1B431E]">
                1. Choose
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#333333]/80">
                Browse our products and decide what you need.
              </p>
            </Link>

            <ChevronRight
              className="mx-auto hidden h-6 w-6 shrink-0 text-[#65A30D] lg:block"
              aria-hidden="true"
            />

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-1 flex-col items-center rounded-3xl border border-[#DCE6D0] bg-[#FAF8F2] p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#74B72E]/60 hover:bg-white hover:shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3B9B3E] text-white shadow-sm">
                <MessageCircle className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-bold text-[#1B431E]">
                2. Contact
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#333333]/80">
                Send your order through WhatsApp or call us.
              </p>
            </a>

            <ChevronRight
              className="mx-auto hidden h-6 w-6 shrink-0 text-[#65A30D] lg:block"
              aria-hidden="true"
            />

            <Link
              href="/contact"
              className="group flex flex-1 flex-col items-center rounded-3xl border border-[#DCE6D0] bg-[#FAF8F2] p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#74B72E]/60 hover:bg-white hover:shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF3DE] text-[#1B431E] transition-colors group-hover:bg-[#1B431E] group-hover:text-white">
                <Package className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-bold text-[#1B431E]">
                3. Receive
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#333333]/80">
                Collect your order or get it delivered (as per availability).
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: About Us & Our Vision Preview */}
      <section
        id="our-vision"
        className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8"
      >
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#DCE6D0] bg-white shadow-md lg:grid-cols-12">
          <div className="relative h-64 lg:col-span-4 lg:h-auto">
            <Image
              src="/images/home/hero-spread-hd.webp"
              alt="Fresh chicken, frozen drumsticks, tuna steaks, beef, buffalo meat, and farm-fresh vegetables"
              fill
              unoptimized
              className="object-cover object-right scale-[1.42] origin-[96%_92%]"
            />
          </div>

          <div className="border-b border-[#E2E4D9] p-8 sm:p-10 lg:col-span-4 lg:border-b-0 lg:border-r">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#65A30D]">
              About Us
            </span>
            <h3 className="mt-2 font-serif text-2xl font-bold text-[#1B431E]">
              Rooted in Kerala Farming
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#333333]/80">
              Mayura Foods & Farm Products operates a clean, well-managed poultry farm in
              Kerala, supplying households, hotels, and restaurants with fresh
              chicken, frozen cuts, beef, buffalo meat, tuna, and vegetables.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B431E] transition-colors hover:text-[#65A30D]"
            >
              <span>Read Our Story</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col justify-between bg-[#FAF8F2] p-8 sm:p-10 lg:col-span-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#65A30D]">
                <Leaf className="h-4 w-4" aria-hidden="true" />
                <span>Our Vision</span>
              </div>
              <h3 className="mt-2 font-serif text-2xl font-bold text-[#1B431E]">
                Safe, Honest &amp; Farm-Fresh
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#333333]/80">
                To be Kerala&apos;s most trusted neighbourhood and hospitality
                partner for hygienically processed poultry, meat, seafood, and
                daily farm produce.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <WhatsAppButton
                label="Enquire on WhatsApp"
                variant="accent"
                size="md"
              />
              <Link
                href="/vision"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B431E] transition-colors hover:text-[#65A30D]"
              >
                <span>Our Vision</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
