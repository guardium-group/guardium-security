import { notFound } from "next/navigation";
import { CatalogueDetail } from "@/components/site/catalogue";
import { industries, services } from "@/lib/catalog";
import { pageMetadata } from "@/lib/page-metadata";

type RouteProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function getService(params: RouteProps["params"]) {
  const { slug } = await params;
  const service = services.find((entry) => entry.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: RouteProps) {
  const service = await getService(params);
  return pageMetadata(service.title ?? service.name, service.detail, `/services/${service.slug}`);
}

export default async function ServicePage({ params }: RouteProps) {
  const service = await getService(params);
  const related = industries.filter((industry) => industry.serviceKinds.includes(service.kind));
  return <CatalogueDetail section="services" entry={service} related={related} />;
}
