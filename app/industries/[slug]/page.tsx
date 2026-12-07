import { notFound } from "next/navigation";
import { CatalogueDetail } from "@/components/site/catalogue";
import { industries, services } from "@/lib/catalog";
import { pageMetadata } from "@/lib/page-metadata";

type RouteProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

async function getIndustry(params: RouteProps["params"]) {
  const { slug } = await params;
  const industry = industries.find((entry) => entry.slug === slug);
  if (!industry) notFound();
  return industry;
}

export async function generateMetadata({ params }: RouteProps) {
  const industry = await getIndustry(params);
  return pageMetadata(`${industry.name} security`, industry.detail, `/industries/${industry.slug}`);
}

export default async function IndustryPage({ params }: RouteProps) {
  const industry = await getIndustry(params);
  const related = services.filter((service) => industry.serviceKinds.includes(service.kind));
  return <CatalogueDetail section="industries" entry={industry} related={related} />;
}
