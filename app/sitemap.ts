import type { MetadataRoute } from "next";
import { pages, siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ href }) => ({ url: new URL(href, siteConfig.url).href }));
}
