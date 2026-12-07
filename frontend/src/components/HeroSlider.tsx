"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";

interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: "farm-spread",
    image: "/images/home/hero-spread-hd.webp",
    alt: "Fresh chicken, frozen chicken drumsticks, tuna fish steaks, frozen meats, and farm-fresh vegetables from Mayura Foods & Farm Products",
    eyebrow: "Farm Fresh • Hygienic • Quality Assured",
    titleLine1: "Freshness You Can Trust,",
    titleLine2: "Quality You Can Taste.",
    description:
      "Fresh chicken, tuna fish, premium frozen meat and farm-fresh vegetables, carefully selected to bring quality and freshness to your kitchen.",
  },
  {
    id: "fresh-vegetables",
    image: "/images/home/hero-vegetables-splash-hd.webp",
    alt: "Crisp farm-fresh vegetables splashing into crystal-clear water",
    eyebrow: "100% Farm-Fresh • Crisp • Daily Harvest",
    titleLine1: "Crisp Garden Vegetables,",
    titleLine2: "Picked Fresh Every Morning.",
    description:
      "Hand-picked tomatoes, shallots, curry leaves, okra, and seasonal Kerala vegetables—washed, crisp, and ready for everyday cooking.",
  },
  {
    id: "fresh-tuna",
    image: "/images/home/hero-tuna-sea-hd.webp",
    alt: "Fresh whole silver-blue tuna and ruby-red tuna steaks on crushed ice with the sea in the background",
    eyebrow: "Ocean Fresh • Chilled • Daily Catch",
    titleLine1: "Fresh Coastal Tuna,",
    titleLine2: "Straight From the Sea.",
    description:
      "Firm, ruby-red tuna steaks and whole coastal tuna kept chilled on crushed ice for authentic Kerala curries, grills, and seafood dishes.",
  },
  {
    id: "live-frozen-chicken",
    image: "/images/home/hero-chicken-theme-hd.webp",
    alt: "Live farm chicken and freshly dressed & frozen chicken cuts on crushed ice from Mayura Foods & Farm Products",
    eyebrow: "Live • Freshly Cut • Blast Frozen",
    titleLine1: "Live & Frozen Chicken,",
    titleLine2: "Hygienic & Farm-Fresh.",
    description:
      "Healthy live farm chicken, freshly dressed curry cuts, and blast-frozen drumsticks, breasts, and wings—prepared for homes, hotels, and restaurants.",
  },
  {
    id: "frozen-meat",
    image: "/images/home/hero-frozen-meat-hd.webp",
    alt: "Chilled and frozen lean beef steaks, boneless buffalo meat cubes, and curry cuts on crushed ice",
    eyebrow: "Cold-Chain Locked • Lean • Hygienic",
    titleLine1: "Premium Frozen Meat,",
    titleLine2: "Tender in Every Cut.",
    description:
      "Blast-frozen beef and buffalo meat cuts—steaks, boneless portions, and curry cubes—preserved at peak freshness for homes and commercial kitchens.",
  },
];

const SLIDE_DURATION_MS = 4500;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(goToNext, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [activeIndex, goToNext]);

  const currentSlide = SLIDES[activeIndex];

  return (
    <section
      className="group relative flex min-h-[480px] w-full items-center overflow-hidden border-b border-[#E2E4D9] bg-[#F3F5EC] lg:min-h-[560px]"
      aria-roledescription="carousel"
      aria-label="Featured farm-fresh highlights"
    >
      {/* Background Slides with smooth cross-fade + Ken Burns slow motion */}
      {SLIDES.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-all duration-1000 ease-out ${
              isActive
                ? "opacity-100 scale-100 z-0"
                : "opacity-0 scale-[1.03] pointer-events-none z-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              unoptimized
              className={`object-cover object-right ${
                isActive ? "animate-hero-kenburns" : ""
              }`}
            />
          </div>
        );
      })}

      {/* Seamless cream fade behind left text (stronger across full width on mobile) */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#F3F5EC]/95 via-[#F3F5EC]/88 to-[#F3F5EC]/60 md:hidden"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] hidden md:block"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to right, #F3F5EC 0%, rgba(243,245,236,0.92) 32%, rgba(243,245,236,0.58) 48%, rgba(243,245,236,0) 66%)",
        }}
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 md:py-16 lg:px-8">
        <div
          key={currentSlide.id}
          className="max-w-xl"
        >
          <p className="animate-hero-title text-xs font-bold uppercase tracking-[0.2em] text-[#4C8B50]">
            {currentSlide.eyebrow}
          </p>

          <h1 className="animate-hero-title mt-3 font-serif text-4xl font-bold leading-[1.15] tracking-tight text-[#174D32] sm:text-5xl">
            {currentSlide.titleLine1}
            <br />
            <span className="relative inline-block">
              {currentSlide.titleLine2}
              <svg
                viewBox="0 0 280 12"
                fill="none"
                className="mt-1 h-2.5 w-full text-[#4C8B50]"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8.5C75 2.5 190 2.5 278 7"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="animate-hero-subtitle mt-4 max-w-lg text-base leading-relaxed text-[#252525]/85">
            {currentSlide.description}
          </p>

          <div className="animate-hero-actions mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#174D32] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#113b26] hover:shadow-md"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <WhatsAppButton
              label="Order on WhatsApp"
              variant="outline"
              size="md"
              className="!border-[#4C8B50]/40 !bg-white/90 !text-[#174D32] hover:!bg-[#174D32] hover:!text-white !py-3.5 !px-6"
            />
          </div>
        </div>
      </div>

      {/* Prev / Next Controls (appear smoothly on desktop hover) */}
      <button
        type="button"
        onClick={goToPrev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[#E2E4D9] bg-white/85 p-2.5 text-[#174D32] shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-[#174D32] hover:text-white md:flex md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goToNext}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[#E2E4D9] bg-white/85 p-2.5 text-[#174D32] shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-[#174D32] hover:text-white md:flex md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Modern Pill Slide Indicators with animated progress */}
      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-white/40 bg-white/80 px-3 py-1.5 shadow-sm backdrop-blur-md">
        {SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={isActive ? "true" : undefined}
              className={`relative h-2 overflow-hidden rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? "w-10 bg-[#174D32]/20"
                  : "w-2 bg-[#174D32]/30 hover:bg-[#174D32]/60"
              }`}
            >
              {isActive && (
                <span
                  key={`prog-${activeIndex}`}
                  className="animate-slide-progress absolute inset-0 rounded-full bg-[#174D32]"
                />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

