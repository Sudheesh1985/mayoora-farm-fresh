import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { CATEGORIES } from "@/data/products";
import { BrandLogo } from "./BrandLogo";
import { WhatsAppButton } from "./WhatsAppButton";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#174D32] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Business Introduction */}
          <div className="space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm leading-relaxed text-white/80">
              {BUSINESS_CONFIG.shortDescription}
            </p>
            <div className="pt-1">
              <WhatsAppButton
                label="Chat on WhatsApp"
                variant="accent"
                size="sm"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-[#F2A541]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-[#F2A541]"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/vision"
                  className="transition-colors hover:text-[#F2A541]"
                >
                  Our Vision
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="transition-colors hover:text-[#F2A541]"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-[#F2A541]"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white">
              Product Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/products?category=${encodeURIComponent(
                      category.name
                    )}`}
                    className="transition-colors hover:text-[#F2A541]"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A541]"
                  aria-hidden="true"
                />
                <span>
                  <span className="block font-semibold text-white">
                    {BUSINESS_CONFIG.legalName}
                  </span>
                  {BUSINESS_CONFIG.address.line1}, {BUSINESS_CONFIG.address.line2}
                  , {BUSINESS_CONFIG.address.stateCountry}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#F2A541]"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="transition-colors hover:text-[#F2A541]"
                >
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#F2A541]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${BUSINESS_CONFIG.email}`}
                  className="transition-colors hover:text-[#F2A541]"
                >
                  {BUSINESS_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock
                  className="h-4 w-4 shrink-0 text-[#F2A541]"
                  aria-hidden="true"
                />
                <span>{BUSINESS_CONFIG.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/70 sm:flex-row">
          <p>
            &copy; {currentYear} {BUSINESS_CONFIG.legalName}. All rights reserved.
          </p>
          <p>
            GSTIN: <span className="font-semibold text-white/90">{BUSINESS_CONFIG.gstin}</span> &bull; {BUSINESS_CONFIG.serviceArea}
          </p>
        </div>
      </div>
    </footer>
  );
}

