import { describe, it, expect } from "vitest";

// We'll import the prompt constants once they're exported
// For now, test the module can be loaded
describe("SYSTEM_PROMPT", () => {
  it("should contain insert-specific instructions", async () => {
    const mod = await import("@/lib/prompts");
    expect(mod.SYSTEM_PROMPT).toContain("transparent");
    expect(mod.SYSTEM_PROMPT).toContain("insert");
    expect(mod.SYSTEM_PROMPT).not.toContain("ALWAYS set backgroundColor");
    expect(mod.SYSTEM_PROMPT).toContain("overlay");
  });

  it("should contain duration guidance", async () => {
    const mod = await import("@/lib/prompts");
    expect(mod.SYSTEM_PROMPT).toContain("90");
    expect(mod.SYSTEM_PROMPT).toContain("150");
    expect(mod.SYSTEM_PROMPT).toContain("30fps");
  });
});
