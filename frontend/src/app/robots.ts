import type { MetadataRoute } from "next";
import { BUSINESS_CONFIG } from "@/config/business";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BUSINESS_CONFIG.siteUrl}/sitemap.xml`,
  };
}

