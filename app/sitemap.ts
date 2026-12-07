import type { MetadataRoute } from "next";
import { industries, services } from "@/lib/catalog";
import { openJobs } from "@/lib/jobs";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...services.map(({ slug }) => `/services/${slug}`),
    "/industries",
    ...industries.map(({ slug }) => `/industries/${slug}`),
    "/careers",
    ...openJobs.map(({ slug }) => `/careers/${slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
