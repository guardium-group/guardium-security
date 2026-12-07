import { CatalogueIndex } from "@/components/site/catalogue";
import { industries } from "@/lib/catalog";
import { pageMetadata } from "@/lib/page-metadata";

const description = "Explore Guardium Security coverage for healthcare, retail, logistics, residential properties, industrial facilities, commercial yards, and construction.";

export const metadata = pageMetadata("Industries we serve", description, "/industries");

export default function IndustriesPage() {
  return <CatalogueIndex section="industries" description={description} entries={industries} />;
}
