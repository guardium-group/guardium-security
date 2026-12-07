import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, Mulish } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { socialArtwork } from "@/lib/artwork";
import { NavBar } from "@/components/home/nav-bar";
import { Footer } from "@/components/home/footer";
import { StickyCallBar } from "@/components/home/sticky-call-bar";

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
  icons: { icon: "/favicon.png" },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Guardium Security Services",
    locale: "en_CA",
    images: [socialArtwork],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${mulish.variable} ${plexMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-night">
          Skip to content
        </a>
        <NavBar />
        <div id="main-content" tabIndex={-1} className="flex-1">{children}</div>
        <Footer />
        <StickyCallBar />
      </body>
    </html>
  );
}
