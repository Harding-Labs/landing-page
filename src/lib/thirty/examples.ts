import allbirds from "@/data/blueprints/example-allbirds.json";
import linear from "@/data/blueprints/example-linear.json";
import sweetgreen from "@/data/blueprints/example-sweetgreen.json";
import { parseStoredBlueprint, type StoredBlueprint } from "./schema";

const ALL: readonly StoredBlueprint[] = [allbirds, linear, sweetgreen].map((raw) =>
  parseStoredBlueprint(raw)
);

export { EXAMPLE_LINKS, type ExampleLink } from "./exampleLinks";

export function getExample(slug: string): StoredBlueprint | null {
  return ALL.find((bp) => bp.slug === slug) ?? null;
}

export function allExamples(): readonly StoredBlueprint[] {
  return ALL;
}
