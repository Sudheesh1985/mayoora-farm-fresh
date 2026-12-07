"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [customerType, setCustomerType] = useState("Household");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    const whatsappSummary = `Hi Mayura Foods & Farm Products, my name is ${name} (${customerType}). Phone: ${phone}. Enquiry: ${message}`;
    return (
      <div className="rounded-2xl border border-[#4C8B50]/30 bg-[#4C8B50]/10 p-8 text-center">
        <CheckCircle2
          className="mx-auto h-12 w-12 text-[#174D32]"
          aria-hidden="true"
        />
        <h3 className="mt-4 font-serif text-2xl font-bold text-[#174D32]">
          Thank You, {name}!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#252525]/80">
          Your enquiry has been noted. For the fastest response on today&apos;s
          rates and delivery slots, you can also send this enquiry directly via
          WhatsApp.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            label="Send Enquiry via WhatsApp"
            customMessage={whatsappSummary}
            variant="primary"
            size="md"
          />
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setPhone("");
              setMessage("");
            }}
            className="rounded-full border border-[#174D32]/30 px-5 py-2.5 text-sm font-medium text-[#174D32] hover:bg-white transition-colors cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-[#252525]"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Rahul Nair"
            className="mt-1.5 w-full rounded-xl border border-[#E2E4D9] bg-[#FAFAF5] px-4 py-3 text-sm text-[#252525] placeholder:text-[#252525]/40 focus:border-[#174D32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4C8B50]/30"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-[#252525]"
          >
            Phone / WhatsApp Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g., +91 98470 00000"
            className="mt-1.5 w-full rounded-xl border border-[#E2E4D9] bg-[#FAFAF5] px-4 py-3 text-sm text-[#252525] placeholder:text-[#252525]/40 focus:border-[#174D32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4C8B50]/30"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-type"
          className="block text-sm font-semibold text-[#252525]"
        >
          Customer Type
        </label>
        <select
          id="contact-type"
          value={customerType}
          onChange={(e) => setCustomerType(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[#E2E4D9] bg-[#FAFAF5] px-4 py-3 text-sm text-[#252525] focus:border-[#174D32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4C8B50]/30"
        >
          <option value="Household">Household / Individual</option>
          <option value="Restaurant">Restaurant / Cafe</option>
          <option value="Hotel">Hotel / Resort</option>
          <option value="Catering / Business">Catering / Small Business</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-[#252525]"
        >
          Products &amp; Enquiry Details
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us which products you need (e.g., fresh chicken, frozen chicken legs, beef, buffalo meat, or vegetables) and approximate quantity..."
          className="mt-1.5 w-full rounded-xl border border-[#E2E4D9] bg-[#FAFAF5] px-4 py-3 text-sm text-[#252525] placeholder:text-[#252525]/40 focus:border-[#174D32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4C8B50]/30"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#174D32] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#113b26] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#4C8B50] focus:ring-offset-2 cursor-pointer"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>Submit Enquiry</span>
      </button>
    </form>
  );
}

