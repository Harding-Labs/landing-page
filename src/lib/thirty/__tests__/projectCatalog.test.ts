import { describe, expect, it } from "vitest";
import { PROJECT_CATALOG, PROJECT_KEYS } from "../projectCatalog";

describe("project catalog", () => {
  it("has one entry per key with a summary and a relevance line", () => {
    expect(PROJECT_CATALOG.map((e) => e.key)).toEqual([...PROJECT_KEYS]);
    for (const e of PROJECT_CATALOG) {
      expect(e.summary.length).toBeGreaterThan(40);
      expect(e.relevance.length).toBeGreaterThan(20);
    }
  });
});
