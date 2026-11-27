"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { BrandLogo } from "./BrandLogo";
import { WhatsAppButton } from "./WhatsAppButton";

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = pathname === "/";
  const isProducts = pathname.startsWith("/products");
  const isAbout = pathname.startsWith("/about");
  const isVision = pathname.startsWith("/vision");
  const isContact = pathname.startsWith("/contact");

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E4D9]/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <BrandLogo variant="dark" />

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1.5 md:flex"
        >
          <Link
            href="/"
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              isHome
                ? "bg-[#DCF0D2] text-[#174D32] font-semibold"
                : "text-[#252525]/80 hover:text-[#174D32]"
            }`}
          >
            Home
          </Link>

          <Link
            href="/products"
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              isProducts
                ? "bg-[#DCF0D2] text-[#174D32] font-semibold"
                : "text-[#252525]/80 hover:text-[#174D32]"
            }`}
          >
            Our Products
          </Link>

          <Link
            href="/about"
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              isAbout
                ? "bg-[#DCF0D2] text-[#174D32] font-semibold"
                : "text-[#252525]/80 hover:text-[#174D32]"
            }`}
          >
            About Us
          </Link>

          <Link
            href="/vision"
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              isVision
                ? "bg-[#DCF0D2] text-[#174D32] font-semibold"
                : "text-[#252525]/80 hover:text-[#174D32]"
            }`}
          >
            Our Vision
          </Link>

          <Link
            href="/contact"
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              isContact
                ? "bg-[#DCF0D2] text-[#174D32] font-semibold"
                : "text-[#252525]/80 hover:text-[#174D32]"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop Phone + Order on WhatsApp */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href={BUSINESS_CONFIG.phoneHref}
            className="hidden items-center gap-1.5 text-sm font-semibold text-[#252525] hover:text-[#174D32] transition-colors lg:inline-flex"
          >
            <Phone className="h-4 w-4 text-[#174D32]" aria-hidden="true" />
            <span>{BUSINESS_CONFIG.phoneDisplay}</span>
          </a>
          <span
            className="hidden h-5 w-px bg-[#E2E4D9] lg:block"
            aria-hidden="true"
          />
          <WhatsAppButton
            label="Order on WhatsApp"
            variant="primary"
            size="sm"
            className="!bg-[#3B9B3E] hover:!bg-[#2f8232]"
          />
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-[#E2E4D9] bg-[#FAFAF5] p-2 text-[#174D32] hover:bg-[#DCF0D2]/50 focus:outline-none focus:ring-2 focus:ring-[#4C8B50] md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E2E4D9] bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`rounded-xl px-4 py-2.5 text-base font-medium ${
                isHome
                  ? "bg-[#DCF0D2] text-[#174D32] font-semibold"
                  : "text-[#252525] hover:bg-[#FAFAF5]"
              }`}
            >
              Home
            </Link>
            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className={`rounded-xl px-4 py-2.5 text-base font-medium ${
                isProducts
                  ? "bg-[#DCF0D2] text-[#174D32] font-semibold"
                  : "text-[#252525] hover:bg-[#FAFAF5]"
              }`}
            >
              Our Products
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`rounded-xl px-4 py-2.5 text-base font-medium ${
                isAbout
                  ? "bg-[#DCF0D2] text-[#174D32] font-semibold"
                  : "text-[#252525] hover:bg-[#FAFAF5]"
              }`}
            >
              About Us
            </Link>
            <Link
              href="/vision"
              onClick={() => setMobileMenuOpen(false)}
              className={`rounded-xl px-4 py-2.5 text-base font-medium ${
                isVision
                  ? "bg-[#DCF0D2] text-[#174D32] font-semibold"
                  : "text-[#252525] hover:bg-[#FAFAF5]"
              }`}
            >
              Our Vision
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`rounded-xl px-4 py-2.5 text-base font-medium ${
                isContact
                  ? "bg-[#DCF0D2] text-[#174D32] font-semibold"
                  : "text-[#252525] hover:bg-[#FAFAF5]"
              }`}
            >
              Contact
            </Link>
            <div className="mt-3 pt-3 border-t border-[#E2E4D9]">
              <WhatsAppButton
                label="Order on WhatsApp"
                variant="primary"
                size="md"
                fullWidth
                className="!bg-[#3B9B3E] hover:!bg-[#2f8232]"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
