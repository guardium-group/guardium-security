import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, Mulish } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

// Display face for every heading, stat and numeral (see components/home/ui.tsx for the type scale).
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// Keep the title under ~60 and the description under ~155 characters so search results don't truncate them.
const title = "Security Guards Edmonton | Guardium Security Services";
const description =
  "Licensed security guards, mobile patrols, event security and fire watches in Edmonton, Calgary and across 5 provinces. 24/7 dispatch. Free quotes.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.png" },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Guardium Security Services",
    locale: "en_CA",
    // 1200x630 JPG: the size and format every social scraper renders (generated from security-guards-cover-img.png).
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Guardium Security officers in front of a patrol vehicle" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${mulish.variable} ${plexMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
