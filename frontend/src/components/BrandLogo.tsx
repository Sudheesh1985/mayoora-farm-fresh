import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={`inline-flex items-center group focus:outline-none ${className}`}
      aria-label="Mayura Foods & Farm Products - Home"
    >
      <div
        className={`relative shrink-0 overflow-hidden bg-white transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? "h-28 w-28 rounded-2xl p-1.5 shadow-sm"
            : "h-16 w-16 rounded-xl sm:h-20 sm:w-20"
        }`}
      >
        <Image
          src="/images/brand/mayura-logo.png"
          alt="Mayura Foods & Farm Products"
          fill
          unoptimized
          className="object-contain"
        />
      </div>
    </Link>
  );
}
