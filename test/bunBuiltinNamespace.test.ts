import { describe, expect, it } from "vitest";
import { Database } from "bun:sqlite";

describe("Bun builtin namespaces", () => {
  it("Class should be defined", () => {
    // If this passes, importing namespaced bun modules is working
    expect(Database).toBeDefined();
  });
});
