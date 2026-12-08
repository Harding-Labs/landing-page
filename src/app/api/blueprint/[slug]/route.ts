import { BlueprintUnavailableError, loadBlueprint } from "@/lib/thirty/blueprints";
import { errorMessage } from "@/lib/thirty/errors";
import { isValidSlug } from "@/lib/thirty/slug";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const JSON_HEADERS = { "Content-Type": "application/json" };

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return Response.json(
      { error: { code: "not_found", message: "No blueprint with that address." } },
      { status: 404, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const blueprint = await loadBlueprint(slug);
    if (!blueprint) {
      return Response.json(
        { error: { code: "not_found", message: "That blueprint is no longer available." } },
        { status: 404, headers: { "Cache-Control": "no-store" } },
      );
    }
    const cache = blueprint.kind === "example" ? "public, max-age=86400" : "private, no-store";
    return new Response(JSON.stringify(blueprint), {
      status: 200,
      headers: { ...JSON_HEADERS, "Cache-Control": cache },
    });
  } catch (err) {
    if (err instanceof BlueprintUnavailableError) {
      return Response.json(
        { error: { code: "unavailable", message: errorMessage("unavailable") } },
        { status: 503, headers: { "Cache-Control": "no-store" } },
      );
    }
    console.error("[blueprint] read failed", slug, err);
    return Response.json(
      { error: { code: "internal", message: errorMessage("internal") } },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
