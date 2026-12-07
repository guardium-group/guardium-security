import { CatalogueIndex } from "@/components/site/catalogue";
import { services } from "@/lib/catalog";
import { pageMetadata } from "@/lib/page-metadata";

const description = "Find on-site security guards, mobile patrols, event security, hazard watches, private protection, and CCTV and access control from Guardium Security.";

export const metadata = pageMetadata("Security services", description, "/services");

export default function ServicesPage() {
  return <CatalogueIndex section="services" description={description} entries={services} />;
}
