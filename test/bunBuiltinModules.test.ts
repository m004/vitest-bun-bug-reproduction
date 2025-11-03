import { describe, expect, it } from "vitest";
import { randomUUIDv7 } from "bun";

describe("Bun builtin modules", () => {
  it("Should generate a random uuid", () => {
    const uuid = randomUUIDv7();

    // If this passes, importing the bun module is working
    expect(uuid).toBeDefined();
  });
});
