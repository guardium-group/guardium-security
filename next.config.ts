import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
  },
  async redirects() {
    const routes = [
      ["/about-us", "/#about"],
      ["/contact", "/#contact"],
      ["/service", "/services"],
      ["/all-services/static-guards", "/services/static-guards"],
      ["/all-services/mobile-vehicles-patrol", "/services/mobile-patrols"],
      ["/all-services/event-security", "/services/event-security"],
      ["/all-services/watches-fire-flood-gas-panel", "/services/fire-flood-gas-watches"],
      ["/all-services/private-investigation-protection", "/services/private-investigation-protection"],
    ];
    return routes.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async rewrites() {
    const value = process.env.GUARDIUM_LEGACY_ORIGIN;
    if (!value) return [];

    const origin = new URL(value);
    if (
      origin.protocol !== "https:" || origin.username || origin.password ||
      origin.pathname !== "/" || origin.search || origin.hash ||
      /^(www\.)?guardiumsecurity\.com\.?$/.test(origin.hostname)
    ) {
      throw new Error("GUARDIUM_LEGACY_ORIGIN must be a separate HTTPS origin without a path or credentials.");
    }

    const archives = ["/blogs", "/author", "/category", "/tag", "/archives"];
    return {
      fallback: [
        { source: "/:slug([a-z0-9-]+)", destination: `${origin.origin}/:slug/` },
        { source: "/:year([0-9]{4})/:month([0-9]{2})", destination: `${origin.origin}/:year/:month/` },
        ...archives.map((archive) => ({
          source: `${archive}/:path+`,
          destination: `${origin.origin}${archive}/:path+/`,
        })),
        ...["/wp-content", "/wp-includes"].map((directory) => ({
          source: `${directory}/:path+`,
          destination: `${origin.origin}${directory}/:path+`,
        })),
      ],
    };
  },
};

export default nextConfig;
