import Image from "next/image";
import type { Product, ProductBadge } from "@/data/products";
import { WhatsAppButton } from "./WhatsAppButton";

interface ProductCardProps {
  product: Product;
}

const BADGE_STYLES: Record<ProductBadge, string> = {
  Fresh: "bg-[#65A30D] text-white",
  Frozen: "bg-[#1B431E] text-white",
  Live: "bg-[#F2A541] text-[#252525]",
};

export function ProductCard({ product }: ProductCardProps) {
  const isTuna = product.category === "Seafood";

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#DCE6D0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#74B72E]/60 hover:shadow-xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAF3DE]">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          unoptimized
          className={`object-cover ${
            isTuna ? "object-[85%_center]" : "object-center"
          } transition-transform duration-500 group-hover:scale-105`}
        />
        <span
          className={`absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-xs font-bold tracking-wide shadow-sm ${
            BADGE_STYLES[product.badge]
          }`}
        >
          {product.badge}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#1B431E] shadow-xs backdrop-blur-sm">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl font-bold text-[#1B431E] transition-colors group-hover:text-[#65A30D]">
          {product.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#333333]/80">
          {product.description}
        </p>

        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#333333]/65">
          <span className="h-1.5 w-1.5 rounded-full bg-[#74B72E]" />
          <span>{product.unitNote}</span>
        </div>

        <div className="mt-5 border-t border-[#EAF3DE] pt-4">
          <WhatsAppButton
            productName={product.name}
            variant="subtle"
            size="md"
            fullWidth
            className="!bg-[#EAF3DE] !text-[#1B431E] hover:!bg-[#1B431E] hover:!text-white !font-semibold"
          />
        </div>
      </div>
    </article>
  );
}
