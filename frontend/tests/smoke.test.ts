import { describe, expect, it } from "vitest";

describe("foundation sanity check", () => {
  it("verifies test environment runs", () => {
    expect("Vistarix Consulting Services").toContain("Vistarix");
  });
});
