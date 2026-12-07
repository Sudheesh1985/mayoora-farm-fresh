export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  directionsUrl?: string;
  comingSoon?: boolean;
}

export const BUSINESS_CONFIG = {
  name: "Mayura Foods & Farm Products",
  legalName: "Mayura Foods & Farm Products",
  gstin: "32ACHFM8473C1Z9",
  tagline: "Freshness You Can Trust.",
  shortDescription:
    "Kerala's trusted poultry farm and fresh/frozen meat supplier delivering hygienic, farm-fresh chicken, beef, buffalo meat, and selected vegetables to households, restaurants, and hotels.",
  // Centralized WhatsApp number in international format without '+' or spaces
  whatsappNumber: "918075725075",
  phoneDisplay: "+91-8075725075",
  phoneHref: "tel:+918075725075",
  email: "mayurafoodsoffical@gmail.com",
  address: {
    line1: "11/13/A, Kathikudam, Near Koratti South Branch Post Office",
    line2: "Kizhakkummuri, Thrissur - 680308",
    stateCountry: "Kerala, India",
    full: "11/13/A, Kathikudam, Near Koratti South Branch Post Office, Kizhakkummuri, Thrissur - 680308, Kerala, India",
  },
  hours: "Monday – Sunday: 6:00 AM – 9:00 PM",
  serviceArea:
    "Serving households, hotels, restaurants, and catering partners across Kerala",
  farmMapUrl: "https://www.google.com/maps?q=10.268355,76.426155",
  siteUrl: "https://mayoorafarmfresh.in",
} as const;

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: "annamanada",
    name: "Annamanada Branch",
    address: "Annamanada, Thrissur, Kerala",
    phoneDisplay: "+91-8075725075",
    phoneHref: "tel:+918075725075",
    comingSoon: true,
  },
  {
    id: "ashtamichira",
    name: "Ashtamichira Branch",
    address: "Ashtamichira, Thrissur, Kerala",
    phoneDisplay: "+91-8075725075",
    phoneHref: "tel:+918075725075",
    comingSoon: true,
  },
  {
    id: "mala",
    name: "Mala Branch",
    address: "Mala, Thrissur, Kerala",
    phoneDisplay: "+91-8075725075",
    phoneHref: "tel:+918075725075",
    comingSoon: true,
  },
];

export function getWhatsAppUrl(message?: string): string {
  const defaultMessage =
    "Hi Mayura Foods & Farm Products, I would like to enquire about your fresh and frozen products.";
  const text = encodeURIComponent(message || defaultMessage);
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${text}`;
}

export function getProductWhatsAppMessage(productName: string): string {
  return `Hi, I am interested in ${productName} from Mayura Foods & Farm Products. Please share the price and availability.`;
}
