import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/data";
import { sitemapPaths } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPaths().map((path) => ({
    url: new URL(path, SITE_URL).toString(),
  }));
}
