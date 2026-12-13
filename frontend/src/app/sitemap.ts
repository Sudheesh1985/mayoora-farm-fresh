import type { MetadataRoute } from "next";
import { BUSINESS_CONFIG } from "@/config/business";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BUSINESS_CONFIG.siteUrl;
  const routes = ["", "/about", "/vision", "/products", "/contact"];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: "2026-11-26",
    changeFrequency: route === "/products" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}

