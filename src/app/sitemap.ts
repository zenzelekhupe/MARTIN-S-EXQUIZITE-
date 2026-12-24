import type { MetadataRoute } from "next";
import { nav, siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map((item) => item.href), "/quote"].map((path) => ({ url: new URL(path, siteUrl).href }));
}
