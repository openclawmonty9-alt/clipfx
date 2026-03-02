import { describe, it, expect } from "vitest";
import {
  BrandKitSchema,
  DEFAULT_BRAND_KIT,
  type BrandKit,
} from "@/lib/brand-kit";

describe("BrandKit", () => {
  it("should validate a correct brand kit", () => {
    expect(() => BrandKitSchema.parse(DEFAULT_BRAND_KIT)).not.toThrow();
  });

  it("should reject invalid motion styles", () => {
    expect(() =>
      BrandKitSchema.parse({ ...DEFAULT_BRAND_KIT, motionStyle: "invalid" }),
    ).toThrow();
  });

  it("should have sensible defaults", () => {
    expect(DEFAULT_BRAND_KIT.primaryColor).toBe("#FFFFFF");
    expect(DEFAULT_BRAND_KIT.headingFont).toBe("Inter");
    expect(DEFAULT_BRAND_KIT.motionStyle).toBe("smooth");
  });
});
