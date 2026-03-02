import { describe, it, expect } from "vitest";
import { SKILL_NAMES, getSkillContent, getCombinedSkillContent } from "@/skills";

describe("Skills system", () => {
  it("should have insert-specific guidance skills", () => {
    expect(SKILL_NAMES).toContain("stat-counter");
    expect(SKILL_NAMES).toContain("comparison");
    expect(SKILL_NAMES).toContain("process-flow");
    expect(SKILL_NAMES).not.toContain("3d");
    expect(SKILL_NAMES).not.toContain("messaging");
    expect(SKILL_NAMES).not.toContain("social-media");
  });

  it("should return content for each skill", () => {
    for (const name of SKILL_NAMES) {
      const content = getSkillContent(name);
      expect(content).toBeTruthy();
      expect(content.length).toBeGreaterThan(10);
    }
  });

  it("should combine skill content with separators", () => {
    const combined = getCombinedSkillContent(["stat-counter", "comparison"]);
    expect(combined).toContain("Stat Counter");
    expect(combined).toContain("Comparison");
    expect(combined).toContain("---");
  });
});
