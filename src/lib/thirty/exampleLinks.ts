// Kept apart from examples.ts so client components can list the examples
// without bundling the full example blueprints and the schema parser.
export type ExampleLink = { slug: string; name: string; label: string };

export const EXAMPLE_LINKS: readonly ExampleLink[] = [
  { slug: "example-allbirds", name: "Allbirds", label: "direct-to-consumer apparel" },
  { slug: "example-linear", name: "Linear", label: "B2B software" },
  { slug: "example-sweetgreen", name: "sweetgreen", label: "multi-location restaurants" },
];
