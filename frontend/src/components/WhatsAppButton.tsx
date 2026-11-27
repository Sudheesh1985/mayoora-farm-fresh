import { MessageCircle } from "lucide-react";
import { getProductWhatsAppMessage, getWhatsAppUrl } from "@/config/business";

interface WhatsAppButtonProps {
  label?: string;
  productName?: string;
  customMessage?: string;
  variant?: "primary" | "accent" | "outline" | "subtle";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
}

export function WhatsAppButton({
  label,
  productName,
  customMessage,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
}: WhatsAppButtonProps) {
  const message = productName
    ? getProductWhatsAppMessage(productName)
    : customMessage;
  const href = getWhatsAppUrl(message);

  const buttonText =
    label ?? (productName ? "Enquire on WhatsApp" : "Contact Us on WhatsApp");

  const variantStyles: Record<NonNullable<WhatsAppButtonProps["variant"]>, string> = {
    primary:
      "bg-[#174D32] text-white hover:bg-[#113b26] shadow-sm hover:shadow-md",
    accent:
      "bg-[#F2A541] text-[#252525] hover:bg-[#e59630] shadow-sm hover:shadow-md font-semibold",
    outline:
      "border-2 border-[#174D32] text-[#174D32] bg-transparent hover:bg-[#174D32] hover:text-white",
    subtle:
      "bg-[#4C8B50]/12 text-[#174D32] hover:bg-[#174D32] hover:text-white",
  };

  const sizeStyles: Record<NonNullable<WhatsAppButtonProps["size"]>, string> = {
    sm: "px-3.5 py-2 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-6 py-3.5 text-base gap-2.5",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#4C8B50] focus:ring-offset-2 ${
        variantStyles[variant]
      } ${sizeStyles[size]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <MessageCircle className={size === "sm" ? "h-4 w-4" : "h-5 w-5"} aria-hidden="true" />
      <span>{buttonText}</span>
    </a>
  );
}

