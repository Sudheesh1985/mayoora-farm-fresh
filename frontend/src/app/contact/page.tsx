import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_CONFIG,
  STORE_LOCATIONS,
  getWhatsAppUrl,
} from "@/config/business";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${BUSINESS_CONFIG.name} in Kerala via phone, WhatsApp, or email, and view our upcoming branches in Annamanada, Ashtamichira, and Mala.`,
};

export default function ContactPage() {
  return (
    <div className="relative bg-[#FAFAF5]">
      {/* Dark Moody Culinary Hero Banner */}
      <section className="relative aspect-[3/1] min-h-[260px] w-full overflow-hidden bg-[#102D19] text-white">
        <Image
          src="/images/contact/contact-hero-clean.webp"
          alt="Fresh raw chicken drumsticks with herbs, garlic, and peppercorns"
          fill
          priority
          unoptimized
          className="object-cover object-bottom"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#102D19]/85 via-[#102D19]/60 to-[#102D19]/20 md:from-[#102D19]/55 md:via-[#102D19]/20 md:to-transparent"
          aria-hidden="true"
        />

        <div className="absolute inset-0 z-10 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
            <h1 className="animate-hero-title font-serif text-3xl font-bold tracking-tight sm:text-5xl">
              Contact Us
            </h1>
            <p className="animate-hero-subtitle mt-2 max-w-md text-sm leading-relaxed text-white/85 sm:mt-3 sm:max-w-xl sm:text-lg">
              We&apos;re here to help you with product details, orders and store
              information.
            </p>
            <div className="animate-hero-actions mt-3 h-1 w-10 rounded-full bg-[#7BB844] sm:mt-4" />
          </div>
        </div>
      </section>

      {/* Main 2-Column Content: Get in Touch + Our Stores */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Get in Touch */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h2 className="font-serif text-3xl font-bold text-[#174D32]">
                Get in Touch
              </h2>
              <div className="mt-2 h-1 w-10 rounded-full bg-[#7BB844]" />
              <p className="mt-4 text-sm leading-relaxed text-[#252525]/80 sm:text-base">
                Have a question, want to place an order, or need product
                information? Reach out to us anytime. Our team will be happy to
                assist you.
              </p>
            </div>

            <div className="space-y-5 pt-2">
              {/* Call Us */}
              <a
                href={BUSINESS_CONFIG.phoneHref}
                className="group flex items-center gap-4 rounded-2xl p-2 -ml-2 transition-colors hover:bg-white/70"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DCF0D2] text-[#174D32] transition-colors group-hover:bg-[#174D32] group-hover:text-white">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#252525]/65">
                    Call Us
                  </div>
                  <div className="text-base font-bold text-[#174D32]">
                    {BUSINESS_CONFIG.phoneDisplay}
                  </div>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl p-2 -ml-2 transition-colors hover:bg-white/70"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DCF0D2] text-[#174D32] transition-colors group-hover:bg-[#3B9B3E] group-hover:text-white">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#252525]/65">
                    WhatsApp
                  </div>
                  <div className="text-base font-bold text-[#174D32]">
                    {BUSINESS_CONFIG.phoneDisplay}
                  </div>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${BUSINESS_CONFIG.email}`}
                className="group flex items-center gap-4 rounded-2xl p-2 -ml-2 transition-colors hover:bg-white/70"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DCF0D2] text-[#174D32] transition-colors group-hover:bg-[#174D32] group-hover:text-white">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#252525]/65">
                    Email
                  </div>
                  <div className="text-base font-bold text-[#174D32]">
                    {BUSINESS_CONFIG.email}
                  </div>
                </div>
              </a>

              {/* Registered Business & GSTIN */}
              <div className="flex items-start gap-4 rounded-2xl border border-[#E2E4D9] bg-white p-4 shadow-2xs">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DCF0D2] text-[#174D32]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-medium text-[#252525]/65">
                    Registered Business &amp; GSTIN
                  </div>
                  <div className="text-sm font-bold text-[#174D32]">
                    {BUSINESS_CONFIG.legalName}
                  </div>
                  <div className="text-xs font-semibold text-[#4C8B50]">
                    GSTIN: {BUSINESS_CONFIG.gstin}
                  </div>
                  <p className="text-xs leading-relaxed text-[#252525]/75">
                    {BUSINESS_CONFIG.address.full}
                  </p>
                </div>
              </div>

              {/* Farm Location */}
              <a
                href={BUSINESS_CONFIG.farmMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-2xl border border-[#E2E4D9] bg-white p-4 shadow-2xs transition-colors hover:border-[#4C8B50]/50 hover:bg-white/90"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DCF0D2] text-[#174D32] transition-colors group-hover:bg-[#174D32] group-hover:text-white">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-medium text-[#252525]/65">
                    Poultry Farm
                  </div>
                  <div className="text-sm font-bold text-[#174D32]">
                    Poothamkutti, Kerala
                  </div>
                  <div className="text-xs font-semibold text-[#4C8B50] group-hover:underline">
                    Open in Google Maps &rarr;
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Our Branches */}
          <div className="lg:col-span-8">
            <h2 className="font-serif text-3xl font-bold text-[#174D32]">
              Our Branches
            </h2>
            <div className="mt-2 h-1 w-10 rounded-full bg-[#7BB844]" />

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {STORE_LOCATIONS.map((store) => (
                <article
                  key={store.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E4D9] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  {store.comingSoon ? (
                    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[#E2E4D9] bg-[#143622] px-4 text-center">
                      <Image
                        src="/images/vision/02-kerala-farm-landscape.webp"
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="scale-105 object-cover blur-[2px] brightness-75"
                      />
                      <div
                        className="absolute inset-0 bg-[#102D19]/45"
                        aria-hidden="true"
                      />
                      <span className="relative z-10 inline-flex items-center rounded-full border border-white/25 bg-[#174D32]/90 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow-md backdrop-blur-xs">
                        Coming Soon
                      </span>
                    </div>
                  ) : (
                    <div className="relative aspect-[16/10] w-full bg-[#F1F1E8]">
                      <Image
                        src="/images/contact/store-front.jpg"
                        alt={`${store.name} - Mayura Foods & Farm Products retail outlet`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start gap-2">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#D94E41]"
                        aria-hidden="true"
                      />
                      <h3 className="font-serif text-base font-bold leading-snug text-[#174D32]">
                        {store.name}
                      </h3>
                    </div>

                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#252525]/75">
                      {store.address}
                    </p>

                    <a
                      href={store.phoneHref}
                      className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#174D32] hover:text-[#4C8B50] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{store.phoneDisplay}</span>
                    </a>

                    {!store.comingSoon && store.directionsUrl && (
                      <a
                        href={store.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#D9EDB5] px-4 py-2.5 text-xs font-bold text-[#174D32] transition-colors hover:bg-[#CBE896]"
                      >
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Get Directions</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Farm Location Map */}
            <div className="mt-16 border-t border-[#E2E4D9] pt-12 sm:mt-20 sm:pt-14">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#174D32]">
                    Our Poultry Farm
                  </h2>
                  <div className="mt-2 h-1 w-10 rounded-full bg-[#7BB844]" />
                </div>
                <a
                  href={BUSINESS_CONFIG.farmMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#174D32] hover:text-[#4C8B50] transition-colors"
                >
                  <MapPin className="h-4 w-4 text-[#D94E41]" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                </a>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-[#E2E4D9] bg-white shadow-sm">
                <iframe
                  title="Mayura Foods & Farm Products Poultry Farm"
                  src="https://maps.google.com/maps?q=10.268355,76.426155&z=15&output=embed"
                  className="h-64 w-full border-0 sm:h-72"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Scenic Kerala Paddy & Coconut Palms */}
      <div
        className="relative h-40 w-full overflow-hidden sm:h-48"
        aria-hidden="true"
      >
        <Image
          src="/images/contact/contact-combined.webp"
          alt=""
          width={1024}
          height={341}
          unoptimized
          className="absolute bottom-0 left-0 h-[295%] w-full object-cover object-bottom opacity-95"
        />
        <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#FAFAF5] to-transparent" />
      </div>
    </div>
  );
}
