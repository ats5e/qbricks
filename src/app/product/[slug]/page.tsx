import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { FeaturePage } from "../FeaturePage";
import { FEATURES, featureBySlug, featureHref } from "../features";

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const feature = featureBySlug(slug);
  if (!feature) return {};
  return pageMeta({ title: feature.metaTitle, description: feature.metaDescription, path: featureHref(slug) });
}

export default async function ProductFeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const feature = featureBySlug(slug);
  if (!feature) notFound();
  return <FeaturePage feature={feature} />;
}
