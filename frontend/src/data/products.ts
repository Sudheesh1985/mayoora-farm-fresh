export type ProductCategory =
  | "Chicken"
  | "Frozen Chicken"
  | "Beef"
  | "Buffalo Meat"
  | "Seafood"
  | "Vegetables";

export type ProductBadge = "Fresh" | "Frozen" | "Live";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  badge: ProductBadge;
  description: string;
  image: string;
  imageAlt: string;
  unitNote: string;
}

export interface CategoryInfo {
  id: string;
  name: ProductCategory;
  description: string;
  image: string;
  imageAlt: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: "chicken",
    name: "Chicken",
    description:
      "Farm-raised live chicken, freshly cut curry pieces, and whole dressed chicken prepared to order.",
    image: "/images/products/cat-fresh-chicken.jpg",
    imageAlt: "Freshly cut chicken and whole dressed chicken from Mayura Foods & Farm Products",
  },
  {
    id: "frozen-chicken",
    name: "Frozen Chicken",
    description:
      "Hygienically blast-frozen chicken cuts—legs, breasts, wings, and whole birds—for homes and commercial kitchens.",
    image: "/images/products/cat-frozen-chicken.jpg",
    imageAlt: "Frozen chicken drumsticks, breasts, and wings packed hygienically",
  },
  {
    id: "beef",
    name: "Beef",
    description:
      "Tender, hygienically processed fresh and frozen beef cuts ideal for traditional Kerala curries and steaks.",
    image: "/images/products/cat-beef.jpg",
    imageAlt: "Fresh lean beef cubes and tenderloin cuts on slate board",
  },
  {
    id: "buffalo-meat",
    name: "Buffalo Meat",
    description:
      "Lean, protein-rich fresh and frozen buffalo meat cuts trimmed cleanly for households and restaurants.",
    image: "/images/products/cat-buffalo.jpg",
    imageAlt: "Fresh boneless buffalo meat cuts on a clean butcher block",
  },
  {
    id: "seafood",
    name: "Seafood",
    description:
      "Chilled coastal tuna steaks and whole tuna kept on crushed ice for authentic Kerala seafood dishes.",
    image: "/images/home/hero-tuna-sea-hd.webp",
    imageAlt: "Fresh coastal tuna fish and ruby-red tuna steaks on crushed ice",
  },
  {
    id: "vegetables",
    name: "Vegetables",
    description:
      "Selected farm-fresh Kerala vegetables harvested daily to pair with your kitchen's meat and poultry needs.",
    image: "/images/products/cat-vegetables.jpg",
    imageAlt: "Fresh Kerala farm vegetables including shallots, curry leaves, okra, and tomatoes",
  },
];

export const PRODUCTS: Product[] = [
  // 1. Chicken
  {
    id: "live-broiler-chicken",
    name: "Live Broiler Chicken",
    category: "Chicken",
    badge: "Live",
    description:
      "Healthy, active farm-raised broiler chickens nurtured with balanced feed and clean water in our Kerala farm.",
    image: "/images/products/live-chicken.jpg",
    imageAlt: "Healthy live broiler chickens in a clean sunlit Kerala farm enclosure",
    unitNote: "Available per bird / bulk farm supply",
  },
  {
    id: "country-live-chicken",
    name: "Nadan (Country) Live Chicken",
    category: "Chicken",
    badge: "Live",
    description:
      "Traditional free-range country chickens prized for rich flavour and firm texture in authentic Kerala dishes.",
    image: "/images/products/live-chicken.jpg",
    imageAlt: "Free-range country chickens on green pasture at Mayura Foods & Farm Products",
    unitNote: "Subject to daily farm availability",
  },
  {
    id: "fresh-curry-cut-chicken",
    name: "Freshly Cut Curry Chicken",
    category: "Chicken",
    badge: "Fresh",
    description:
      "Hygienically dressed and evenly portioned skin-on or skinless curry cuts, cleaned and packed fresh on order.",
    image: "/images/products/cat-fresh-chicken.jpg",
    imageAlt: "Freshly cut raw chicken curry pieces on a clean white platter",
    unitNote: "Custom cut sizes for homes & hotels",
  },
  {
    id: "fresh-whole-chicken",
    name: "Fresh Whole Dressed Chicken",
    category: "Chicken",
    badge: "Fresh",
    description:
      "Cleaned, whole dressed farm chicken ready for roasting, grilling, or custom kitchen portioning.",
    image: "/images/products/hero-farm-chicken.jpg",
    imageAlt: "Fresh whole dressed farm chicken with herbs and spices",
    unitNote: "Available in standard & large weights",
  },

  // 2. Frozen Chicken
  {
    id: "frozen-whole-chicken",
    name: "Frozen Whole Chicken",
    category: "Frozen Chicken",
    badge: "Frozen",
    description:
      "Individually blast-frozen whole chicken locking in natural tenderness and hygiene for extended cold storage.",
    image: "/images/products/cat-frozen-chicken.jpg",
    imageAlt: "Frozen whole chicken and cuts preserved in cold chain",
    unitNote: "Bulk cartons available for catering",
  },
  {
    id: "frozen-chicken-leg",
    name: "Frozen Chicken Leg",
    category: "Frozen Chicken",
    badge: "Frozen",
    description:
      "Juicy, cleanly trimmed frozen chicken drumsticks and whole legs—perfect for biriyani, fries, and tandoor.",
    image: "/images/products/cat-frozen-chicken.jpg",
    imageAlt: "Frozen chicken drumsticks and legs on chilled stainless tray",
    unitNote: "Retail packs & hotel bulk packs",
  },
  {
    id: "frozen-chicken-breast",
    name: "Frozen Chicken Breast",
    category: "Frozen Chicken",
    badge: "Frozen",
    description:
      "Boneless, skinless frozen chicken breast fillets with high lean protein and uniform portioning.",
    image: "/images/products/cat-frozen-chicken.jpg",
    imageAlt: "Boneless frozen chicken breast fillets",
    unitNote: "Ideal for grills, curries & meal prep",
  },
  {
    id: "frozen-chicken-wings",
    name: "Frozen Chicken Wings",
    category: "Frozen Chicken",
    badge: "Frozen",
    description:
      "Meaty, cleaned frozen chicken wings sorted for restaurants, cafes, and family gatherings.",
    image: "/images/products/cat-frozen-chicken.jpg",
    imageAlt: "Frozen chicken wings neatly arranged on chilled tray",
    unitNote: "Consistent sizing for commercial fryers",
  },

  // 3. Beef
  {
    id: "fresh-beef-curry-cut",
    name: "Fresh Beef Curry Cut",
    category: "Beef",
    badge: "Fresh",
    description:
      "Tender, hygienically processed bone-in and boneless beef cubes suited for classic Kerala beef roast and curry.",
    image: "/images/products/cat-beef.jpg",
    imageAlt: "Fresh lean beef curry cubes on dark slate with peppercorns",
    unitNote: "Freshly cut daily",
  },
  {
    id: "fresh-beef-boneless",
    name: "Fresh Boneless Beef",
    category: "Beef",
    badge: "Fresh",
    description:
      "Cleanly trimmed boneless beef cuts with minimal fat, ready for stir-fries, ularthiyathu, and steaks.",
    image: "/images/products/cat-beef.jpg",
    imageAlt: "Fresh boneless beef tenderloin and lean cuts",
    unitNote: "Custom trim available on request",
  },
  {
    id: "frozen-beef-cuts",
    name: "Frozen Beef Cuts",
    category: "Beef",
    badge: "Frozen",
    description:
      "Temperature-controlled frozen beef portions packed for reliable restaurant inventory and bulk buyers.",
    image: "/images/products/cat-beef.jpg",
    imageAlt: "Hygienically packed frozen beef cuts",
    unitNote: "Cold-chain bulk supply across Kerala",
  },

  // 4. Buffalo Meat
  {
    id: "fresh-buffalo-curry-cut",
    name: "Fresh Buffalo Meat Cut",
    category: "Buffalo Meat",
    badge: "Fresh",
    description:
      "Rich-flavoured, lean fresh buffalo meat cut cleanly under strict hygiene standards for daily cooking.",
    image: "/images/products/cat-buffalo.jpg",
    imageAlt: "Fresh buffalo meat cuts on wooden butcher block with shallots",
    unitNote: "Daily fresh stock",
  },
  {
    id: "boneless-buffalo-meat",
    name: "Boneless Buffalo Meat",
    category: "Buffalo Meat",
    badge: "Fresh",
    description:
      "Premium boneless buffalo meat portions—low in fat and high in protein, ideal for slow-cooked roasts.",
    image: "/images/products/cat-buffalo.jpg",
    imageAlt: "Lean boneless buffalo meat cubes with herbs",
    unitNote: "Household & restaurant quantities",
  },
  {
    id: "frozen-buffalo-meat",
    name: "Frozen Buffalo Meat",
    category: "Buffalo Meat",
    badge: "Frozen",
    description:
      "Blast-frozen buffalo meat blocks and portioned cuts maintaining peak freshness for hotels and caterers.",
    image: "/images/products/cat-buffalo.jpg",
    imageAlt: "Frozen buffalo meat portions for commercial kitchens",
    unitNote: "Bulk supply available",
  },

  // 5. Seafood (Tuna)
  {
    id: "fresh-tuna-steaks",
    name: "Fresh Coastal Tuna Steaks",
    category: "Seafood",
    badge: "Fresh",
    description:
      "Thick, ruby-red coastal tuna steaks kept chilled on crushed ice—ideal for Kerala fish curry, fry, and grills.",
    image: "/images/home/hero-tuna-sea-hd.webp",
    imageAlt: "Fresh ruby-red coastal tuna steaks on crushed ice",
    unitNote: "Daily coastal catch",
  },
  {
    id: "whole-coastal-tuna",
    name: "Whole Coastal Tuna",
    category: "Seafood",
    badge: "Fresh",
    description:
      "Whole fresh silver-blue tuna cleaned or portioned to order for families, seafood restaurants, and caterers.",
    image: "/images/home/hero-tuna-sea-hd.webp",
    imageAlt: "Whole fresh silver-blue tuna on crushed ice",
    unitNote: "Custom cuts available",
  },

  // 6. Vegetables
  {
    id: "fresh-kerala-shallots-herbs",
    name: "Fresh Shallots & Curry Leaves",
    category: "Vegetables",
    badge: "Fresh",
    description:
      "Aromatic Kerala red shallots (cheriya ulli), fresh green chilies, and pesticide-free curry leaves.",
    image: "/images/products/cat-vegetables.jpg",
    imageAlt: "Fresh Kerala shallots, green chilies, and curry leaves",
    unitNote: "Harvested daily",
  },
  {
    id: "selected-fresh-vegetables",
    name: "Selected Fresh Farm Vegetables",
    category: "Vegetables",
    badge: "Fresh",
    description:
      "Hand-picked seasonal vegetables including tomatoes, okra, moringa drumsticks, and culinary essentials.",
    image: "/images/products/cat-vegetables.jpg",
    imageAlt: "Woven basket of fresh Kerala farm vegetables",
    unitNote: "Daily kitchen & hotel supply",
  },
];

