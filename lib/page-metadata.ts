import type { Metadata } from "next";
import { socialArtwork } from "@/lib/artwork";
import { site } from "@/lib/site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | Guardium Security`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type: "website",
      siteName: site.name,
      locale: "en_CA",
      images: [socialArtwork],
    },
  };
}
