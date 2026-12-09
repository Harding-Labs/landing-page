import { describe, expect, it } from "vitest";
import { EXAMPLE_LINKS } from "../exampleLinks";
import { allExamples } from "../examples";

describe("example links", () => {
  it("lists every example blueprint, under its real company name", () => {
    expect(EXAMPLE_LINKS.map((link) => [link.slug, link.name])).toEqual(
      allExamples().map((bp) => [bp.slug, bp.company.name]),
    );
  });

  it("gives every example a short label", () => {
    for (const link of EXAMPLE_LINKS) expect(link.label.length).toBeGreaterThan(3);
  });
});
