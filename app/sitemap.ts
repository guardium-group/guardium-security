import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Only the homepage exists today. Add service, location and blog URLs here as those pages ship.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
