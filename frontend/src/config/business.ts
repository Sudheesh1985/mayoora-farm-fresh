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
  siteUrl: "https://mayoorafarmfresh.in",
} as const;

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: "kathikudam",
    name: "Kathikudam, Koratti (Registered Office)",
    address:
      "11/13/A, Kathikudam, Near Koratti South Branch Post Office, Kizhakkummuri, Thrissur - 680308, Kerala",
    phoneDisplay: "+91-8075725075",
    phoneHref: "tel:+918075725075",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Kathikudam+Koratti+South+Kizhakkummuri+Thrissur+Kerala+680308",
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
