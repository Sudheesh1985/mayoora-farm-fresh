export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  directionsUrl: string;
}

export const BUSINESS_CONFIG = {
  name: "Mayoora Farm Fresh",
  tagline: "Freshness You Can Trust.",
  shortDescription:
    "Kerala's trusted poultry farm and fresh/frozen meat supplier delivering hygienic, farm-fresh chicken, beef, buffalo meat, and selected vegetables to households, restaurants, and hotels.",
  // Centralized WhatsApp number in international format without '+' or spaces
  whatsappNumber: "919745612345",
  phoneDisplay: "+91 97456 12345",
  phoneHref: "tel:+919745612345",
  email: "info@mayoorafarmfresh.in",
  address: {
    line1: "Near Swaraj Round, MG Road",
    line2: "Thrissur - 680001",
    stateCountry: "Kerala, India",
    full: "Near Swaraj Round, MG Road, Thrissur - 680001, Kerala, India",
  },
  hours: "Monday – Sunday: 6:00 AM – 9:00 PM",
  serviceArea:
    "Serving households, hotels, restaurants, and catering partners across Kerala",
  siteUrl: "https://mayoorafarmfresh.in",
} as const;

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: "thrissur",
    name: "Thrissur (Main Store)",
    address: "Near Swaraj Round, MG Road, Thrissur - 680001, Kerala",
    phoneDisplay: "+91 98470 11122",
    phoneHref: "tel:+919847011122",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Swaraj+Round+MG+Road+Thrissur+Kerala+680001",
  },
  {
    id: "irinjalakuda",
    name: "Irinjalakuda Store",
    address: "Kuttikad Avenue, Market Road, Irinjalakuda - 680121, Kerala",
    phoneDisplay: "+91 98470 22233",
    phoneHref: "tel:+919847022233",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Market+Road+Irinjalakuda+Kerala+680121",
  },
  {
    id: "chalakudy",
    name: "Chalakudy Store",
    address: "Municipal Building Road, Chalakudy - 680307, Kerala",
    phoneDisplay: "+91 98470 33344",
    phoneHref: "tel:+919847033344",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Municipal+Building+Road+Chalakudy+Kerala+680307",
  },
];

export function getWhatsAppUrl(message?: string): string {
  const defaultMessage =
    "Hi Mayoora Farm Fresh, I would like to enquire about your fresh and frozen products.";
  const text = encodeURIComponent(message || defaultMessage);
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${text}`;
}

export function getProductWhatsAppMessage(productName: string): string {
  return `Hi, I am interested in ${productName} from Mayoora Farm Fresh. Please share the price and availability.`;
}
