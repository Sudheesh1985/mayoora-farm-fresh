"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Sparkles } from "lucide-react";
import { CATEGORIES, PRODUCTS, type ProductCategory } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { WhatsAppButton } from "./WhatsAppButton";

type FilterValue = "All" | ProductCategory;

const FILTER_OPTIONS: FilterValue[] = [
  "All",
  ...CATEGORIES.map((c) => c.name),
];

export function ProductsExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const selectedCategory = useMemo<FilterValue>(() => {
    if (
      categoryParam &&
      FILTER_OPTIONS.includes(categoryParam as FilterValue)
    ) {
      return categoryParam as FilterValue;
    }
    return "All";
  }, [categoryParam]);

  function handleSelectCategory(category: FilterValue) {
    if (category === "All") {
      router.replace("/products", { scroll: false });
    } else {
      router.replace(`/products?category=${encodeURIComponent(category)}`, {
        scroll: false,
      });
    }
  }

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      {/* Section Header */}
      <div className="mx-auto max-w-2xl text-center">
        <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#65A30D]">
          <span className="h-px w-8 bg-[#CBE0B4]" />
          <span>Farm-to-Kitchen Catalog</span>
          <span className="h-px w-8 bg-[#CBE0B4]" />
        </div>
        <h2 className="mt-2 font-serif text-3xl font-bold text-[#1B431E] sm:text-4xl">
          Browse by Category
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#333333]/80 sm:text-base">
          Daily farm rates vary with fresh harvests. Tap{" "}
          <span className="font-semibold text-[#1B431E]">
            Enquire on WhatsApp
          </span>{" "}
          on any product for today&apos;s price and availability.
        </p>
      </div>

      {/* Category Tabs (No count numbers, no search/type filtering) */}
      <div className="mt-8 flex justify-center">
        <div
          role="tablist"
          aria-label="Product categories"
          className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-3xl border border-[#DCE6D0] bg-white p-2 shadow-sm"
        >
          {FILTER_OPTIONS.map((category) => {
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(category)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#1B431E] text-white shadow-sm"
                    : "text-[#333333]/80 hover:bg-[#EAF3DE]/60 hover:text-[#1B431E]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Bulk / Hospitality Supply CTA Banner */}
      <div className="relative mt-20 overflow-hidden rounded-3xl bg-[#1B431E] p-8 text-center text-white shadow-xl sm:p-12">
        <div className="relative z-10 mx-auto max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F2A541]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hotels, Restaurants &amp; Catering</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
            Need Custom Cuts or Bulk Supply?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
            We supply hotels, restaurants, catering teams, and events across
            Kerala with tailored poultry, meat, seafood, and vegetable orders.
          </p>
          <div className="mt-7 flex justify-center">
            <WhatsAppButton
              label="Request Bulk Quote on WhatsApp"
              customMessage="Hi Mayura Foods & Farm Products, I would like to enquire about bulk/hotel supply pricing and availability."
              variant="accent"
              size="lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
