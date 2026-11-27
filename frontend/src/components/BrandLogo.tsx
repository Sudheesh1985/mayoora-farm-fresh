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
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? "border-white/40 bg-white/10"
            : "border-[#174D32] bg-white shadow-2xs"
        }`}
      >
        {/* Rooster & leaf emblem inside circular crest */}
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
          aria-hidden="true"
        >
          {/* Green leaf base */}
          <path
            d="M8 25C11 30 16 32 20 32C24 32 29 30 32 25C27 27 23 27 20 26C17 27 13 27 8 25Z"
            fill="#4C8B50"
          />
          {/* Stylized rooster silhouette */}
          <path
            d="M15 25C13.5 22 14 18 16.5 16C18 14.8 19.5 15 21 15.5C22 13.5 24 12.5 25.5 13C26.5 13.4 26.8 14.5 26 15.5C27 16 28 17 27.5 18.2C26.8 19.5 25 20 24.5 21.5C24 23 23 24.5 21 25.5L15 25Z"
            fill={isLight ? "#FFFFFF" : "#174D32"}
          />
          {/* Red/orange rooster comb accent */}
          <path
            d="M22.5 12.5C23 11 24.5 10.5 25.5 11.2C26.3 10.5 27.5 11.2 27.2 12.5"
            stroke="#F2A541"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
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
