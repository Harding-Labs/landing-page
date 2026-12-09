import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SitePage from "@/components/SitePage";
import BlueprintView from "@/components/demo/BlueprintView";
import { loadBlueprint } from "@/lib/thirty/blueprints";
import { isValidSlug } from "@/lib/thirty/slug";

type Params = Promise<{ slug: string }>;

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  if (!isValidSlug(slug)) return { title: "Blueprint not found", robots: { index: false } };
  const bp = await loadBlueprint(slug).catch(() => null);
  if (!bp) return { title: "Blueprint not found", robots: { index: false } };
  const title = `${bp.company.name} agent blueprint | Harding Labs`;
  const isExample = bp.kind === "example";
  return {
    title,
    description: bp.blueprint.headline,
    alternates: { canonical: `/b/${bp.slug}` },
    ...(isExample ? {} : { robots: { index: false, follow: false } }),
    openGraph: { type: "article", title, description: bp.blueprint.headline, url: `/b/${bp.slug}`, siteName: "Harding Labs" },
    twitter: { card: "summary_large_image", title, description: bp.blueprint.headline },
  };
}

export default async function BlueprintPage({ params }: { params: Params }) {
  const { slug } = await params;
  if (!isValidSlug(slug)) notFound();
  const blueprint = await loadBlueprint(slug);
  if (!blueprint) notFound();
  return (
    <SitePage>
      <div className="py-16 sm:py-20">
        <BlueprintView blueprint={blueprint} />
      </div>
    </SitePage>
  );
}
