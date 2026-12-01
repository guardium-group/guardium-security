import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Open to every crawler, including AI search bots (GPTBot, ClaudeBot, PerplexityBot), so the business can be cited.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
