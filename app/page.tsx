import { QuoteProvider } from "@/components/home/quote-context";
import { NavBar } from "@/components/home/nav-bar";
import { Hero } from "@/components/home/hero";
import { LogoStrip } from "@/components/home/logo-strip";
import { ServicesIndex } from "@/components/home/services-index";
import { NumbersBand } from "@/components/home/numbers-band";
import { PickerSection } from "@/components/home/picker-section";
import { AudienceSplit } from "@/components/home/audience-split";
import { HowItWorks } from "@/components/home/how-it-works";
import { Reviews } from "@/components/home/reviews";
import { BlogTeaser } from "@/components/home/blog-teaser";
import { QuoteSection } from "@/components/home/quote-section";
import { ClosingCall } from "@/components/home/closing-call";
import { Footer } from "@/components/home/footer";
import { StickyCallBar } from "@/components/home/sticky-call-bar";
import { CredentialsStrip } from "@/components/home/credentials-strip";
import { Faq } from "@/components/home/faq";
import { homeJsonLd, serializeJsonLd } from "@/lib/structured-data";

// Creative direction follows the Cliff's Towing /edmonton-towing landing page; the system lives in components/home/ui.tsx.
export default function Home() {
  return (
    <QuoteProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd()) }} />
      <NavBar />
      <main>
        <Hero />
        <CredentialsStrip />
        <LogoStrip />
        <ServicesIndex />
        <NumbersBand />
        <PickerSection />
        <AudienceSplit />
        <HowItWorks />
        <Reviews />
        <Faq />
        <BlogTeaser />
        <QuoteSection />
        <ClosingCall />
      </main>
      <Footer />
      <StickyCallBar />
    </QuoteProvider>
  );
}
