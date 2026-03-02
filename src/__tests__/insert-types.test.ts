import { describe, it, expect } from "vitest";
import { InsertTypeSchema, INSERT_TYPES } from "@/lib/insert-types";

describe("InsertTypeSchema", () => {
  it("should accept valid insert types", () => {
    for (const type of INSERT_TYPES) {
      expect(() => InsertTypeSchema.parse(type)).not.toThrow();
    }
  });

  it("should reject invalid types", () => {
    expect(() => InsertTypeSchema.parse("invalid-type")).toThrow();
  });
});
