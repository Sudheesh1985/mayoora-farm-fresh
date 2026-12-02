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
      className={`inline-flex items-center gap-2.5 group focus:outline-none ${className}`}
      aria-label="Mayoora Farm Fresh - Home"
    >
      <div
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 bg-white transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? "border-white/70 shadow-sm"
            : "border-[#174D32]/85 shadow-2xs"
        }`}
      >
        <Image
          src="/images/brand/mayura-emblem.png"
          alt="Mayoora Farm Fresh peacock emblem"
          fill
          unoptimized
          className="object-contain p-0.5"
        />
      </div>

      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1">
          <span
            className={`font-serif text-xl font-bold tracking-tight ${
              isLight ? "text-white" : "text-[#174D32]"
            }`}
          >
            Mayoora
          </span>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5 -mt-2 text-[#4C8B50]"
            aria-hidden="true"
          >
            <path
              d="M3 13C3 7.5 7 3.5 13 3C13 9 9 13 3 13Z"
              fill="currentColor"
            />
          </svg>
        </div>
        <span
          className={`text-xs font-semibold tracking-wide ${
            isLight ? "text-[#F2A541]" : "text-[#4C8B50]"
          }`}
        >
          Farm Fresh
        </span>
      </div>
    </Link>
  );
}
