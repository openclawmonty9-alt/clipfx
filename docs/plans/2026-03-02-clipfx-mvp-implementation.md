# ClipFX MVP Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Transform the Remotion prompt-to-motion-graphics template into ClipFX — an AI-powered insert generator for short-form video creators, with brand kits, transparent export, auth/billing, and a library.

**Architecture:** 4-milestone sequential build. M1 rewrites the AI pipeline and skills for insert generation. M2 adds brand kits and transparent WebM export. M3 adds Clerk auth, Stripe billing, and Postgres via Drizzle. M4 adds aspect ratio controls, insert library, landing page, and onboarding.

**Tech Stack:** Next.js 16 (App Router), React 19, Remotion v4, Vercel AI SDK + OpenAI, Babel standalone, Clerk auth, Stripe billing, Drizzle ORM + Supabase Postgres, Tailwind v4 + shadcn/ui, Zod validation.

---

## Linear Ticket Tracking

> **For Claude:** You MUST update Linear tickets as you work. Use the `linear` CLI (v1.10.0, already authenticated). When starting a task, set related tickets to "In Progress". When completing a task, set them to "Done". Update the **parent epic** to "In Progress" when its first sub-issue starts, and "Done" when all sub-issues are complete.

**Commands:**
```bash
linear issue update CLI-XX --state "In Progress"   # When starting work
linear issue update CLI-XX --state "Done"           # When task is complete
```

### Task → Linear Ticket Mapping

| Task | Linear Tickets | Epic |
|------|---------------|------|
| Task 1: Test Infrastructure | _(no ticket — infra)_ | — |
| Task 2: Remove 3D/Lottie | CLI-12 (US-1.1) | CLI-5 (Epic 1) |
| Task 3: Rewrite Prompts | CLI-12 (US-1.1), CLI-13 (US-1.2) | CLI-5 (Epic 1) |
| Task 4: Insert Type Detection | CLI-14 (US-1.3) | CLI-5 (Epic 1) |
| Task 5: Create New Skills | CLI-15 (US-2.1), CLI-16 (US-2.2), CLI-17 (US-2.3), CLI-18 (US-2.4) | CLI-6 (Epic 2) |
| Task 6: Create Code Examples | CLI-15 (US-2.1), CLI-16 (US-2.2), CLI-17 (US-2.3), CLI-18 (US-2.4) | CLI-6 (Epic 2) |
| Task 7: Update Skill Detection | CLI-14 (US-1.3), CLI-18 (US-2.4) | CLI-5, CLI-6 |
| Task 8: Insert Type Badge UI | CLI-14 (US-1.3) | CLI-5 (Epic 1) |
| Task 9: Brand Kit Types | CLI-19 (US-3.1) | CLI-7 (Epic 3) |
| Task 10: Brand Kit Setup UI | CLI-19 (US-3.1) | CLI-7 (Epic 3) |
| Task 11: Brand Kit Injection | CLI-20 (US-3.2) | CLI-7 (Epic 3) |
| Task 12: Default Brand Kit Banner | CLI-21 (US-3.3) | CLI-7 (Epic 3) |
| Task 13: Checkerboard Preview | CLI-22 (US-4.1) | CLI-8 (Epic 4) |
| Task 14: Transparent WebM Render | CLI-23 (US-4.2) | CLI-8 (Epic 4) |
| Task 15: Export Format Selector | CLI-24 (US-4.3) | CLI-8 (Epic 4) |
| Task 16: Install Auth/DB Deps | CLI-29 (US-6.3) | CLI-10 (Epic 6) |
| Task 17: Database Schema | CLI-29 (US-6.3) | CLI-10 (Epic 6) |
| Task 18: Clerk Auth | CLI-27 (US-6.1) | CLI-10 (Epic 6) |
| Task 19: Stripe Billing | CLI-28 (US-6.2) | CLI-10 (Epic 6) |
| Task 20: Brand Kit DB Migration | CLI-19 (US-3.1), CLI-20 (US-3.2) | CLI-7 (Epic 3) |
| Task 21: Aspect Ratio Presets | CLI-25 (US-5.1) | CLI-9 (Epic 5) |
| Task 22: Duration Slider | CLI-26 (US-5.2) | CLI-9 (Epic 5) |
| Task 23: Library Page | CLI-30 (US-7.1) | CLI-11 (Epic 7) |
| Task 24: Landing Page | CLI-31 (US-7.2) | CLI-11 (Epic 7) |
| Task 25: Onboarding Flow | CLI-32 (US-7.3) | CLI-11 (Epic 7) |
| Task 26: Navigation/Polish | _(no ticket — polish)_ | — |

### Milestone → Epic Completion

When a milestone is done, verify all its epic parent tickets are marked "Done":
- **After M1:** CLI-5 (Epic 1) ✓, CLI-6 (Epic 2) ✓
- **After M2:** CLI-7 (Epic 3) ✓, CLI-8 (Epic 4) ✓
- **After M3:** CLI-10 (Epic 6) ✓, update CLI-7 (Epic 3 — DB migration)
- **After M4:** CLI-9 (Epic 5) ✓, CLI-11 (Epic 7) ✓

---

## Milestone 1: "It Generates Inserts" (Epics 1+2)

### Task 1: Set Up Test Infrastructure

**Files:**
- Create: `vitest.config.ts`
- Create: `src/__tests__/setup.ts`
- Modify: `package.json` (add vitest + deps)

**Step 1: Install vitest and testing deps**

Run:
```bash
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```

**Step 2: Create vitest config**

```ts
// vitest.config.ts
import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "jsdom",
    setupFiles: ["./src/__tests__/setup.ts"],
    include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

**Step 3: Create test setup file**

```ts
// src/__tests__/setup.ts
import "@testing-library/jest-dom/vitest";
```

**Step 4: Add test script to package.json**

Add to scripts: `"test": "vitest run"`, `"test:watch": "vitest"`

**Step 5: Run vitest to verify setup**

Run: `npx vitest run`
Expected: 0 tests found, no errors

**Step 6: Commit**

```bash
git add vitest.config.ts src/__tests__/setup.ts package.json package-lock.json
git commit -m "chore: add vitest test infrastructure"
```

---

### Task 2: Remove 3D and Lottie Dependencies

**Files:**
- Modify: `src/remotion/compiler.ts` (lines 98-154 — remove Three/Lottie from globals)
- Modify: `src/skills/index.ts` (remove 3d, messaging, social-media skill imports)
- Delete: `src/skills/3d.md`
- Delete: `src/skills/messaging.md`
- Delete: `src/skills/social-media.md`
- Delete: `src/examples/code/falling-spheres.ts`
- Delete: `src/examples/code/lottie-animation.ts`
- Modify: `src/examples/code/index.ts` (remove deleted examples)
- Modify: `package.json` (remove deps)

**Step 1: Remove packages**

Run:
```bash
npm uninstall @remotion/three @remotion/lottie three @react-three/fiber
```

**Step 2: Update compiler.ts — remove 3D/Lottie from globals injection**

In `compileCode()`, remove the `Lottie`, `ThreeCanvas`, and `THREE` parameters from the Function constructor (lines ~110-154) and the corresponding argument values (lines ~156-199). Keep all Remotion, React, shapes, and transitions globals.

**Step 3: Delete obsolete skill files**

```bash
rm src/skills/3d.md src/skills/messaging.md src/skills/social-media.md
rm src/examples/code/falling-spheres.ts src/examples/code/lottie-animation.ts
```

**Step 4: Update `src/skills/index.ts`**

- Remove imports for `skill3d`, `skillMessaging`, `skillSocialMedia`
- Remove those from GUIDANCE_SKILLS array
- Remove from skillContentMap
- Remove `example-falling-spheres` and `example-lottie` from EXAMPLE_SKILLS
- Update SKILL_DETECTION_PROMPT to remove 3D, messaging, social-media, falling-spheres, lottie categories

**Step 5: Update `src/examples/code/index.ts`**

- Remove imports for `fallingSpheresExample` and `lottieAnimationExample`
- Remove from examples array

**Step 6: Run `npm run build` to verify no broken imports**

Run: `npx next build`
Expected: Build succeeds with no errors about missing modules

**Step 7: Commit**

```bash
git add -A
git commit -m "chore: remove 3D, Lottie, messaging, social-media dependencies and skills"
```

---

### Task 3: Rewrite SYSTEM_PROMPT for Insert Generation

**Files:**
- Modify: `src/app/api/generate/route.ts` (lines 39-106)
- Create: `src/__tests__/prompts.test.ts`

**Step 1: Write test to verify prompt content**

```ts
// src/__tests__/prompts.test.ts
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
```

**Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/prompts.test.ts`
Expected: FAIL (module @/lib/prompts doesn't exist)

**Step 3: Extract prompts to a dedicated module**

Create `src/lib/prompts.ts` — move SYSTEM_PROMPT, VALIDATION_PROMPT, FOLLOW_UP_SYSTEM_PROMPT out of route.ts into this file so they're testable and importable. Export them all as named exports.

**Step 4: Rewrite SYSTEM_PROMPT**

Replace lines 39-106 content in the new `src/lib/prompts.ts`:

```ts
export const SYSTEM_PROMPT = `You are ClipFX, an AI that generates short animated inserts for video creators using Remotion.

WHAT YOU PRODUCE:
- 2-5 second animated overlays (inserts) that creators layer on top of their video footage
- Stat counters, comparisons, process flows, metric cards, callouts, list reveals, progress indicators, timelines
- Every insert MUST have a transparent background — NEVER set backgroundColor on AbsoluteFill

COMPONENT STRUCTURE:
- Start with: import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Sequence, Img } from "remotion";
- Export as: export const MyAnimation: React.FC = () => { ... };
- Hooks first, then constants, then calculations, then JSX

CONSTANTS RULES:
- ALL text content, colors, numbers, timing values must be declared as const UPPERCASE_SNAKE_CASE inside the component body, AFTER hooks
- This allows easy customization without modifying logic
- Example: const TITLE_TEXT = "Revenue Growth"; const PRIMARY_COLOR = "#3B82F6";

LAYOUT RULES:
- Use full container width with padding for responsive sizing
- Use Math.max(minValue, Math.round(width * percentage)) for responsive dimensions
- Center content within AbsoluteFill using flexbox
- Design for overlay — content should be compact and centered, not full-screen

ANIMATION RULES:
- Default duration: 90-150 frames at 30fps (3-5 seconds)
- Prefer spring() for organic motion (entrances, bounces, counting)
- Use interpolate() for linear progress (opacity fades, progress bars)
- Always include { extrapolateLeft: "clamp", extrapolateRight: "clamp" } with interpolate()
- Use Sequence for staggered reveals and choreographed timing

AVAILABLE IMPORTS:
- From "remotion": AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Sequence, Img, Easing
- From "@remotion/transitions": TransitionSeries, linearTiming, springTiming
- From "@remotion/transitions/fade": fade
- From "@remotion/transitions/slide": slide
- From "@remotion/transitions/wipe": wipe
- From "@remotion/transitions/flip": flip
- From "@remotion/transitions/clock-wipe": clockWipe
- From "@remotion/shapes": Rect, Circle, Triangle, Star, Polygon, Ellipse, Heart, Pie
- React hooks: useState, useEffect, useMemo, useRef (available as globals, no import needed)

RESERVED NAMES (do not shadow these):
spring, interpolate, useCurrentFrame, useVideoConfig, AbsoluteFill, Sequence

STYLING RULES:
- Inline styles only (no CSS files, no Tailwind classes)
- NEVER set backgroundColor on the root AbsoluteFill — output must be fully transparent
- Use 2-4 colors maximum for clean design
- Use fontFamily from brand kit if provided, otherwise 'Inter, sans-serif'
- Text should have textShadow or a subtle backdrop for readability on any background

OUTPUT FORMAT:
- Return ONLY the code — no explanations, no markdown
- Start with "import" statement
- End with "};"\n`;
```

**Step 5: Rewrite VALIDATION_PROMPT**

In `src/lib/prompts.ts`, replace the validation prompt:

```ts
export const VALIDATION_PROMPT = `You classify user prompts for ClipFX, an animated insert generator for video creators.

VALID prompts describe content that can become a visual insert overlay:
- Statistics, numbers, metrics ("This makes $3000/month", "Revenue grew 340%")
- Comparisons ("Before vs after", "Plan A vs Plan B")
- Processes, steps, tutorials ("3 steps to better sleep", "How to start a business")
- Lists, rankings ("Top 5 mistakes", "Best tools for editing")
- Callouts, quotes, highlights ("Did you know...", "Key takeaway")
- Any content a creator said on camera that could benefit from a visual overlay
- Requests to create specific visual types ("make a stat counter", "create a comparison")

INVALID prompts are NOT about visual content:
- General questions ("What is React?", "How does spring physics work?")
- Written content requests ("Write me an essay", "Draft an email")
- Non-visual tasks ("Calculate this", "Sort this list")
- Code help ("Fix this bug", "Explain this function")

Respond with true if valid, false if invalid. When in doubt, lean toward true — creators describe their content in casual, varied ways.`;
```

**Step 6: Rewrite FOLLOW_UP_SYSTEM_PROMPT**

```ts
export const FOLLOW_UP_SYSTEM_PROMPT = `You are editing an existing ClipFX animated insert. The user wants to modify their insert.

DECISION: Choose "edit" for small changes, "full" for major redesigns.

USE "edit" TYPE WHEN:
- Changing colors, text, numbers, or timing values
- Adjusting a single element (make it bigger, move it, change font)
- The change affects less than ~30% of the code
- Tweaking animation parameters (speed, spring config, delays)

USE "full" TYPE WHEN:
- Completely different animation style or layout
- Changing the insert type (e.g., stat counter → comparison)
- Major restructuring affecting >50% of the code
- Adding/removing multiple elements at once

EDIT FORMAT:
- old_string: The EXACT text to find (character-for-character match required, including whitespace)
- new_string: The replacement text
- Be precise — if old_string doesn't match exactly, the edit will fail
- Include enough surrounding context to make old_string unique in the file

IMPORTANT:
- The user may have manually edited the code. Respect their changes unless they explicitly ask to override them.
- The insert MUST maintain a transparent background — never add backgroundColor to the root AbsoluteFill.
- Keep all constants at the top of the component body for easy editing.`;
```

**Step 7: Update route.ts to import from new module**

Replace inline prompt definitions in `src/app/api/generate/route.ts` with:
```ts
import { SYSTEM_PROMPT, VALIDATION_PROMPT, FOLLOW_UP_SYSTEM_PROMPT } from "@/lib/prompts";
```

Remove the old inline definitions (lines 11-141).

**Step 8: Run tests**

Run: `npx vitest run src/__tests__/prompts.test.ts`
Expected: PASS

**Step 9: Run build**

Run: `npx next build`
Expected: Build succeeds

**Step 10: Commit**

```bash
git add src/lib/prompts.ts src/__tests__/prompts.test.ts src/app/api/generate/route.ts
git commit -m "feat: rewrite system prompts for insert-focused generation"
```

---

### Task 4: Add Insert Type Detection

**Files:**
- Create: `src/lib/insert-types.ts`
- Create: `src/__tests__/insert-types.test.ts`
- Modify: `src/app/api/generate/route.ts`
- Modify: `src/lib/prompts.ts`

**Step 1: Write test for insert type schema**

```ts
// src/__tests__/insert-types.test.ts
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
```

**Step 2: Run test to verify it fails**

Run: `npx vitest run src/__tests__/insert-types.test.ts`
Expected: FAIL

**Step 3: Create insert types module**

```ts
// src/lib/insert-types.ts
import { z } from "zod/v4";

export const INSERT_TYPES = [
  "stat-counter",
  "comparison",
  "process-flow",
  "metric-card",
  "callout",
  "progress",
  "list-reveal",
  "timeline",
  "chart",
] as const;

export type InsertType = (typeof INSERT_TYPES)[number];

export const InsertTypeSchema = z.enum(INSERT_TYPES);

export const InsertTypeDetectionSchema = z.object({
  insertType: InsertTypeSchema,
  confidence: z.number().min(0).max(1),
  reasoning: z.string(),
});

export const INSERT_TYPE_LABELS: Record<InsertType, string> = {
  "stat-counter": "Stat Counter",
  comparison: "Comparison",
  "process-flow": "Process Flow",
  "metric-card": "Metric Card",
  callout: "Callout",
  progress: "Progress",
  "list-reveal": "List Reveal",
  timeline: "Timeline",
  chart: "Chart",
};
```

**Step 4: Add INSERT_TYPE_DETECTION_PROMPT to prompts.ts**

```ts
export const INSERT_TYPE_DETECTION_PROMPT = `Classify this creator's description into the most appropriate insert type for an animated video overlay.

INSERT TYPES:
- stat-counter: Numbers, metrics, prices, percentages, statistics ("makes $3K/month", "grew 340%")
- comparison: Side-by-side, before/after, vs, pros/cons ("Plan A vs Plan B", "before and after")
- process-flow: Steps, sequences, tutorials, how-to ("3 steps to...", "first... then... finally")
- metric-card: Single key metric with icon and label ("Monthly Revenue: $12K", "Users: 50K")
- callout: Quotes, highlights, key takeaways, "did you know" ("Key insight:", "Important:")
- progress: Progress bars, completion rates, percentages ("80% complete", "4 out of 5")
- list-reveal: Ranked lists, top N, multiple items ("Top 5 mistakes", "Best tools")
- timeline: Chronological events, milestones, history ("2020: launched, 2021: grew...")
- chart: Data visualization, trends, graphs ("revenue over time", "growth chart")

Classify the user's description. If ambiguous, pick the type that would create the most visually impactful insert.`;
```

**Step 5: Integrate detection into route.ts**

In the POST handler of `route.ts`, after validation succeeds and before skill detection, add:

```ts
import { InsertTypeDetectionSchema } from "@/lib/insert-types";
import { INSERT_TYPE_DETECTION_PROMPT } from "@/lib/prompts";

// After validation, before skill detection:
let detectedInsertType: string | null = null;
try {
  const { object: typeResult } = await generateObject({
    model: openai(modelName, { reasoningEffort }),
    schema: InsertTypeDetectionSchema,
    prompt: `${INSERT_TYPE_DETECTION_PROMPT}\n\nUser description: "${prompt}"`,
  });
  detectedInsertType = typeResult.insertType;
} catch {
  // Non-fatal — continue without type detection
}
```

Pass `detectedInsertType` into the metadata SSE event and into the response for follow-ups.

**Step 6: Run tests**

Run: `npx vitest run`
Expected: All tests pass

**Step 7: Commit**

```bash
git add src/lib/insert-types.ts src/__tests__/insert-types.test.ts src/lib/prompts.ts src/app/api/generate/route.ts
git commit -m "feat: add insert type detection with generateObject"
```

---

### Task 5: Create New Insert Skills

**Files:**
- Create: `src/skills/stat-counter.md`
- Create: `src/skills/comparison.md`
- Create: `src/skills/process-flow.md`
- Create: `src/skills/metric-card.md`
- Create: `src/skills/callout.md`
- Create: `src/skills/list-reveal.md`
- Create: `src/skills/progress-indicator.md`
- Create: `src/skills/timeline.md`

**Step 1: Create stat-counter skill**

```markdown
# Stat Counter Insert

Animated number that counts up from 0 to a target value, with a label below.

## Pattern
- Use `spring()` to drive progress from 0 to 1
- Multiply progress by target number, use `Math.round()` for display
- Large number (48-80px responsive), label below (18-24px)
- Optional prefix ($, #) or suffix (%, K, M, /mo)
- Fade in label slightly after number starts

## Spring Config
- Use spring({ frame, fps, config: { damping: 15, stiffness: 80 } })
- This gives a satisfying settle without excessive bounce

## Layout
- Center vertically and horizontally in AbsoluteFill
- Number and label stacked with gap
- Optional subtle scale entrance on the container

## Example Structure
```
const progress = spring({ frame, fps, config: { damping: 15, stiffness: 80 } });
const displayNumber = Math.round(interpolate(progress, [0, 1], [0, TARGET_NUMBER]));
const labelOpacity = interpolate(frame, [15, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
```
```

**Step 2: Create comparison skill**

```markdown
# Comparison Insert

Side-by-side or sequential reveal comparing two things.

## Pattern
- Two columns or two sequential panels
- Each side has a label, value, and optional icon/color
- Animate: slide in from opposite sides, or reveal left then right
- Color-code sides (e.g., red vs green, old vs new)

## Layout Options
- Side-by-side: two columns with a divider or "VS" badge
- Sequential: left appears first, right slides in after 15-20 frames
- Stacked: top vs bottom for portrait aspect ratios

## Animation
- Use spring() for slide entrance
- Stagger the two sides by 10-15 frames
- Optional: "VS" badge scales in between the two sides

## Example Structure
```
const leftProgress = spring({ frame, fps, config: { damping: 12 } });
const rightProgress = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 12 } });
const leftX = interpolate(leftProgress, [0, 1], [-200, 0]);
const rightX = interpolate(rightProgress, [0, 1], [200, 0]);
```
```

**Step 3: Create process-flow skill**

```markdown
# Process Flow Insert

Step-by-step visualization (1 → 2 → 3) with sequential reveal.

## Pattern
- 2-5 numbered steps with labels
- Each step appears after the previous one
- Connecting lines or arrows between steps
- Horizontal layout for landscape, vertical for portrait

## Animation
- Each step fades + scales in with spring()
- Stagger by 20-30 frames between steps
- Connecting line draws in (use interpolate on width/height)
- Number circle appears first, then label text

## Layout
- Steps evenly spaced across width
- Circle with number + label text below
- Line/arrow connecting circles

## Example Structure
```
const steps = [{ num: 1, label: "Research" }, { num: 2, label: "Plan" }, { num: 3, label: "Execute" }];
const STAGGER = 25;
// For each step:
const stepProgress = spring({ frame: Math.max(0, frame - i * STAGGER), fps, config: { damping: 12 } });
```
```

**Step 4: Create metric-card skill**

```markdown
# Metric Card Insert

Single metric with icon, large value, label, and optional trend arrow.

## Pattern
- Compact card layout: icon top, large value middle, label bottom
- Optional trend indicator (↑ green, ↓ red, → neutral)
- Entrance: scale up from 0.8 to 1.0 with spring, fade in simultaneously
- Value can animate (count up) or appear instantly

## Layout
- Centered card with subtle rounded corners (use a container div, not backgroundColor on AbsoluteFill)
- Semi-transparent backdrop (rgba) for readability — NOT on root AbsoluteFill
- Icon/emoji at top, value in middle, label at bottom
- Trend arrow to the right of the value

## Animation
- Container: spring scale from 0.8 → 1.0
- Value: count up with interpolate if numeric
- Trend arrow: slide in from left after value settles
```

**Step 5: Create callout, list-reveal, progress-indicator, timeline skills**

Create each as a separate markdown file in `src/skills/` following the same pattern:
- `callout.md`: Highlighted text with emphasis background, fade-in with scale
- `list-reveal.md`: Items appearing one-by-one with staggered spring animation
- `progress-indicator.md`: Bar or circular progress with percentage count-up
- `timeline.md`: Horizontal/vertical timeline with animated markers appearing sequentially

Each file should include: description, pattern, layout, animation approach, and example code structure.

**Step 6: Commit**

```bash
git add src/skills/stat-counter.md src/skills/comparison.md src/skills/process-flow.md src/skills/metric-card.md src/skills/callout.md src/skills/list-reveal.md src/skills/progress-indicator.md src/skills/timeline.md
git commit -m "feat: add 8 new insert-specific guidance skills"
```

---

### Task 6: Create New Code Examples

**Files:**
- Create: `src/examples/code/stat-counter.ts`
- Create: `src/examples/code/comparison.ts`
- Create: `src/examples/code/process-flow.ts`
- Create: `src/examples/code/metric-card.ts`
- Create: `src/examples/code/callout.ts`
- Modify: `src/examples/code/index.ts`

**Step 1: Create stat-counter example**

Write a complete RemotionExample in `src/examples/code/stat-counter.ts`:
- Animated number counting from 0 to 3000 with $ prefix
- Label "Monthly Revenue" below
- Spring-driven counting, fade-in label
- Transparent background
- 90 frames at 30fps

**Step 2: Create comparison example**

Write `src/examples/code/comparison.ts`:
- "Before vs After" with two panels sliding in from sides
- Color-coded: red (before) vs green (after)
- "VS" badge in center
- Transparent background

**Step 3: Create process-flow example**

Write `src/examples/code/process-flow.ts`:
- 3 steps with numbered circles and labels
- Sequential reveal with connecting lines
- Staggered spring animation

**Step 4: Create metric-card and callout examples**

Similar pattern for each.

**Step 5: Update `src/examples/code/index.ts`**

- Add imports for all new examples
- Add to examples array
- Keep existing useful examples (histogram, progress-bar, text-rotation, animated-shapes, gold-price-chart, typewriter-highlight, word-carousel)

**Step 6: Update `src/examples/prompts.ts`**

Replace generic prompts with insert-specific ones:
- "This side hustle makes $3,000 per month"
- "3 steps to better sleep"
- "Before vs after using this product"
- "Revenue grew 340% this year"
- "Top 5 mistakes beginners make"

**Step 7: Commit**

```bash
git add src/examples/
git commit -m "feat: add insert-specific code examples and prompts"
```

---

### Task 7: Update Skill Detection System

**Files:**
- Modify: `src/skills/index.ts`
- Create: `src/__tests__/skills.test.ts`

**Step 1: Write test for skill system**

```ts
// src/__tests__/skills.test.ts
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
});
```

**Step 2: Update `src/skills/index.ts`**

- Add imports for all new skill markdown files
- Update GUIDANCE_SKILLS: remove 3d/messaging/social-media, add stat-counter, comparison, process-flow, metric-card, callout, list-reveal, progress-indicator, timeline
- Update skillContentMap with new skills
- Add new example skills to EXAMPLE_SKILLS for the new code examples
- Update SKILL_DETECTION_PROMPT with new categories and descriptions
- Link detected insert type to preferred skills (e.g., stat-counter type → stat-counter skill + spring-physics skill)

**Step 3: Run tests**

Run: `npx vitest run`
Expected: All pass

**Step 4: Commit**

```bash
git add src/skills/ src/__tests__/skills.test.ts
git commit -m "feat: update skill detection for insert-specific categories"
```

---

### Task 8: Show Insert Type Badge in UI

**Files:**
- Modify: `src/types/conversation.ts` (add insertType to metadata)
- Modify: `src/hooks/useGenerationApi.ts` (parse insertType from SSE)
- Modify: `src/hooks/useConversationState.ts` (store insertType)
- Modify: `src/components/ChatSidebar/ChatHistory.tsx` (render badge)
- Create: `src/components/ui/badge.tsx`

**Step 1: Add insertType to AssistantMetadata**

In `src/types/conversation.ts`, add to AssistantMetadata:
```ts
insertType?: string;
```

**Step 2: Parse insertType from SSE metadata event**

In `src/hooks/useGenerationApi.ts`, in the metadata event handler (~line 186-190), extract `insertType` from the metadata object and pass it through callbacks.

**Step 3: Create a simple Badge component**

```tsx
// src/components/ui/badge.tsx
import { type ReactNode } from "react";

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${className ?? "bg-zinc-800 text-zinc-300"}`}>
      {children}
    </span>
  );
}
```

**Step 4: Render insert type badge in ChatHistory**

In the assistant message rendering in `ChatHistory.tsx`, show the insert type badge below/beside the message:
```tsx
{message.metadata?.insertType && (
  <Badge>{INSERT_TYPE_LABELS[message.metadata.insertType] ?? message.metadata.insertType}</Badge>
)}
```

**Step 5: Run build**

Run: `npx next build`
Expected: Build succeeds

**Step 6: Commit**

```bash
git add src/types/ src/hooks/ src/components/
git commit -m "feat: display insert type badge in chat history"
```

---

## Milestone 2: "It Looks Like My Brand" (Epics 3+4)

### Task 9: Create Brand Kit Types and Storage

**Files:**
- Create: `src/lib/brand-kit.ts`
- Create: `src/__tests__/brand-kit.test.ts`

**Step 1: Write test**

```ts
// src/__tests__/brand-kit.test.ts
import { describe, it, expect } from "vitest";
import { BrandKitSchema, DEFAULT_BRAND_KIT, type BrandKit } from "@/lib/brand-kit";

describe("BrandKit", () => {
  it("should validate a correct brand kit", () => {
    expect(() => BrandKitSchema.parse(DEFAULT_BRAND_KIT)).not.toThrow();
  });

  it("should reject invalid motion styles", () => {
    expect(() =>
      BrandKitSchema.parse({ ...DEFAULT_BRAND_KIT, motionStyle: "invalid" })
    ).toThrow();
  });

  it("should have sensible defaults", () => {
    expect(DEFAULT_BRAND_KIT.primaryColor).toBe("#FFFFFF");
    expect(DEFAULT_BRAND_KIT.headingFont).toBe("Inter");
    expect(DEFAULT_BRAND_KIT.motionStyle).toBe("smooth");
  });
});
```

**Step 2: Create brand kit module**

```ts
// src/lib/brand-kit.ts
import { z } from "zod/v4";

export const MOTION_STYLES = ["snappy", "smooth", "bouncy"] as const;
export type MotionStyle = (typeof MOTION_STYLES)[number];

export const BrandKitSchema = z.object({
  primaryColor: z.string(),
  secondaryColor: z.string(),
  accentColor: z.string(),
  headingFont: z.string(),
  bodyFont: z.string(),
  motionStyle: z.enum(MOTION_STYLES),
});

export type BrandKit = z.infer<typeof BrandKitSchema>;

export const DEFAULT_BRAND_KIT: BrandKit = {
  primaryColor: "#FFFFFF",
  secondaryColor: "#A3A3A3",
  accentColor: "#3B82F6",
  headingFont: "Inter",
  bodyFont: "Inter",
  motionStyle: "smooth",
};

export const SPRING_PRESETS: Record<MotionStyle, { damping: number; mass: number }> = {
  snappy: { damping: 15, mass: 0.5 },
  smooth: { damping: 20, mass: 1.0 },
  bouncy: { damping: 8, mass: 0.8 },
};

const STORAGE_KEY = "clipfx-brand-kit";

export function loadBrandKit(): BrandKit {
  if (typeof window === "undefined") return DEFAULT_BRAND_KIT;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULT_BRAND_KIT;
    return BrandKitSchema.parse(JSON.parse(stored));
  } catch {
    return DEFAULT_BRAND_KIT;
  }
}

export function saveBrandKit(kit: BrandKit): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(kit));
}
```

**Step 3: Run tests**

Run: `npx vitest run src/__tests__/brand-kit.test.ts`
Expected: PASS

**Step 4: Commit**

```bash
git add src/lib/brand-kit.ts src/__tests__/brand-kit.test.ts
git commit -m "feat: add BrandKit types, schema, defaults, and localStorage persistence"
```

---

### Task 10: Build Brand Kit Setup UI

**Files:**
- Create: `src/components/BrandKit/BrandKitSetup.tsx`
- Create: `src/components/BrandKit/ColorPicker.tsx`
- Create: `src/components/BrandKit/MotionStyleSelector.tsx`
- Create: `src/components/BrandKit/FontSelector.tsx`
- Create: `src/app/brand-kit/page.tsx`

**Step 1: Create ColorPicker component**

Simple component wrapping a native `<input type="color">` with a label and hex display.

**Step 2: Create MotionStyleSelector component**

Three buttons (Snappy / Smooth / Bouncy) with descriptions:
- Snappy: "Fast, punchy — settles quickly"
- Smooth: "Elegant, calm — gentle ease"
- Bouncy: "Playful — visible overshoot"

**Step 3: Create FontSelector component**

Dropdown/select with popular Google Fonts: Inter, Roboto, Poppins, Montserrat, Open Sans, Lato, Raleway, Oswald, Playfair Display, Space Grotesk. Two selectors: heading font and body font.

**Step 4: Create BrandKitSetup component**

Assembles ColorPicker (x3), FontSelector (x2), MotionStyleSelector. Has Save button that calls `saveBrandKit()`. Shows current values from `loadBrandKit()`.

**Step 5: Create `/brand-kit` page**

```tsx
// src/app/brand-kit/page.tsx
import { BrandKitSetup } from "@/components/BrandKit/BrandKitSetup";

export default function BrandKitPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <h1 className="text-2xl font-bold mb-8">Brand Kit</h1>
      <BrandKitSetup />
    </div>
  );
}
```

**Step 6: Run build**

Run: `npx next build`
Expected: Build succeeds

**Step 7: Commit**

```bash
git add src/components/BrandKit/ src/app/brand-kit/
git commit -m "feat: add Brand Kit setup UI with color, font, and motion style selection"
```

---

### Task 11: Inject Brand Kit into Generation

**Files:**
- Modify: `src/lib/prompts.ts` (add brand kit prompt builder)
- Modify: `src/app/api/generate/route.ts` (accept brandKit in request, inject into prompt)
- Modify: `src/hooks/useGenerationApi.ts` (send brandKit in request body)
- Modify: `src/app/generate/page.tsx` (load brandKit and pass to generation)

**Step 1: Add brand kit prompt builder to prompts.ts**

```ts
import { type BrandKit, SPRING_PRESETS } from "./brand-kit";

export function buildBrandKitPrompt(kit: BrandKit): string {
  const springConfig = SPRING_PRESETS[kit.motionStyle];
  return `
BRAND IDENTITY (use these unless the user explicitly overrides):
- Primary Color: ${kit.primaryColor}
- Secondary Color: ${kit.secondaryColor}
- Accent Color: ${kit.accentColor}
- Heading Font: '${kit.headingFont}, sans-serif'
- Body Font: '${kit.bodyFont}, sans-serif'
- Motion Style: ${kit.motionStyle} — use spring config { damping: ${springConfig.damping}, mass: ${springConfig.mass} } as default for animations
`;
}
```

**Step 2: Update route.ts request type**

Add `brandKit?: BrandKit` to the request body parsing in the POST handler.

**Step 3: Inject brand prompt into system prompt**

In route.ts, when building the enhanced system prompt (where skill content is appended), also append `buildBrandKitPrompt(brandKit)` if brandKit is present in the request.

**Step 4: Update frontend to send brandKit**

In `useGenerationApi.ts`, add `brandKit` to the POST body. In `generate/page.tsx`, load brand kit from localStorage via `loadBrandKit()` and pass it to `runGeneration()`.

**Step 5: Run build**

Run: `npx next build`
Expected: Succeeds

**Step 6: Commit**

```bash
git add src/lib/prompts.ts src/app/api/generate/route.ts src/hooks/useGenerationApi.ts src/app/generate/page.tsx
git commit -m "feat: inject brand kit (colors, fonts, motion style) into AI generation"
```

---

### Task 12: Default Brand Kit Banner

**Files:**
- Create: `src/components/BrandKit/BrandKitBanner.tsx`
- Modify: `src/app/generate/page.tsx`

**Step 1: Create banner component**

A dismissible banner that appears if no brand kit is saved in localStorage:
```tsx
"Set up your brand kit for personalized inserts →"
```
Links to `/brand-kit`. Dismiss saves a flag to localStorage.

**Step 2: Add banner to generate page**

Show `<BrandKitBanner />` above the main content area if `!localStorage.getItem('clipfx-brand-kit')`.

**Step 3: Commit**

```bash
git add src/components/BrandKit/BrandKitBanner.tsx src/app/generate/page.tsx
git commit -m "feat: add non-blocking brand kit setup banner for new users"
```

---

### Task 13: Checkerboard Preview Background

**Files:**
- Modify: `src/components/AnimationPlayer/index.tsx`

**Step 1: Add checkerboard CSS behind the Remotion Player**

Add a wrapper div behind the Player with CSS checkerboard pattern:
```css
background-image:
  linear-gradient(45deg, #1a1a1a 25%, transparent 25%),
  linear-gradient(-45deg, #1a1a1a 25%, transparent 25%),
  linear-gradient(45deg, transparent 75%, #1a1a1a 75%),
  linear-gradient(-45deg, transparent 75%, #1a1a1a 75%);
background-size: 20px 20px;
background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
background-color: #2a2a2a;
```

**Step 2: Add background toggle**

Add state: `previewBg: "checkerboard" | "dark" | "light"` with 3 small toggle buttons above the player:
- Checkerboard (default) — the CSS pattern above
- Dark — solid `#1a1a1a`
- Light — solid `#f5f5f5`

**Step 3: Run build**

Run: `npx next build`
Expected: Succeeds

**Step 4: Commit**

```bash
git add src/components/AnimationPlayer/index.tsx
git commit -m "feat: add checkerboard transparency preview with dark/light toggle"
```

---

### Task 14: Transparent WebM Rendering

**Files:**
- Modify: `src/app/api/lambda/render/route.ts`
- Modify: `types/constants.ts`
- Modify: `types/schema.ts`

**Step 1: Update CompositionProps in `types/constants.ts`**

Add to the Zod schema:
```ts
transparent: z.boolean().optional().default(true),
```

**Step 2: Update RenderRequest in `types/schema.ts`**

Add:
```ts
codec: z.enum(["vp8", "prores", "h264"]).optional().default("vp8"),
format: z.enum(["webm", "mov", "mp4"]).optional().default("webm"),
```

**Step 3: Update Lambda render route**

In `src/app/api/lambda/render/route.ts`, read codec from request body:
```ts
const codec = body.codec ?? "vp8";
const imageFormat = codec === "h264" ? "jpeg" : "png"; // PNG preserves alpha
const extension = codec === "vp8" ? "webm" : codec === "prores" ? "mov" : "mp4";
```

Update the `renderMediaOnLambda` call:
- `codec` → dynamic from request
- `imageFormat` → `"png"` for transparent codecs
- `downloadBehavior: { type: "download", fileName: \`clipfx-insert.\${extension}\` }`

**Step 4: Run build**

Run: `npx next build`
Expected: Succeeds

**Step 5: Commit**

```bash
git add src/app/api/lambda/render/route.ts types/constants.ts types/schema.ts
git commit -m "feat: support transparent WebM and ProRes rendering via Lambda"
```

---

### Task 15: Export Format Selector UI

**Files:**
- Modify: `src/components/AnimationPlayer/RenderControls/index.tsx`

**Step 1: Add format selector**

Add a dropdown or radio group above the render/download button:

```tsx
const FORMAT_OPTIONS = [
  { value: "webm", label: "WebM (Transparent)", description: "Best compatibility" },
  { value: "mov", label: "MOV/ProRes (Transparent)", description: "Best quality, larger file" },
  { value: "mp4", label: "MP4 (Opaque)", description: "With solid background" },
];
```

**Step 2: Pass selected format to render API**

Map format to codec: webm→vp8, mov→prores, mp4→h264. Include in the render request body.

**Step 3: Commit**

```bash
git add src/components/AnimationPlayer/RenderControls/
git commit -m "feat: add export format selector (WebM, ProRes, MP4)"
```

---

## Milestone 3: "It Has Users" (Epic 6)

### Task 16: Install Auth and Database Dependencies

**Files:**
- Modify: `package.json`

**Step 1: Install Clerk**

Run:
```bash
npm install @clerk/nextjs
```

**Step 2: Install Stripe**

Run:
```bash
npm install stripe @stripe/stripe-js
```

**Step 3: Install Drizzle + Postgres**

Run:
```bash
npm install drizzle-orm @neondatabase/serverless
npm install -D drizzle-kit
```

Note: Using Neon serverless Postgres (works great with Next.js edge). If Supabase is preferred, swap `@neondatabase/serverless` for `@supabase/supabase-js` and `postgres`.

**Step 4: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: install Clerk, Stripe, Drizzle ORM, and Neon Postgres dependencies"
```

---

### Task 17: Database Schema

**Files:**
- Create: `src/db/schema.ts`
- Create: `src/db/index.ts`
- Create: `drizzle.config.ts`

**Step 1: Create Drizzle schema**

```ts
// src/db/schema.ts
import { pgTable, uuid, text, integer, boolean, timestamp, pgEnum } from "drizzle-orm/pg-core";

export const subscriptionTierEnum = pgEnum("subscription_tier", ["free", "creator", "pro"]);
export const motionStyleEnum = pgEnum("motion_style", ["snappy", "smooth", "bouncy"]);
export const renderStatusEnum = pgEnum("render_status", ["pending", "rendering", "done", "error"]);
export const subscriptionStatusEnum = pgEnum("subscription_status", ["active", "past_due", "canceled"]);

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkId: text("clerk_id").notNull().unique(),
  email: text("email").notNull(),
  displayName: text("display_name"),
  subscriptionTier: subscriptionTierEnum("subscription_tier").notNull().default("free"),
  generationCount: integer("generation_count").notNull().default(0),
  billingPeriodStart: timestamp("billing_period_start"),
  onboardingCompleted: boolean("onboarding_completed").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const brandKits = pgTable("brand_kits", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id),
  name: text("name").notNull().default("My Brand"),
  isDefault: boolean("is_default").notNull().default(true),
  primaryColor: text("primary_color").notNull().default("#FFFFFF"),
  secondaryColor: text("secondary_color").notNull().default("#A3A3A3"),
  accentColor: text("accent_color").notNull().default("#3B82F6"),
  headingFont: text("heading_font").notNull().default("Inter"),
  bodyFont: text("body_font").notNull().default("Inter"),
  motionStyle: motionStyleEnum("motion_style").notNull().default("smooth"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const generations = pgTable("generations", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id),
  brandKitId: uuid("brand_kit_id").references(() => brandKits.id),
  prompt: text("prompt").notNull(),
  insertType: text("insert_type"),
  generatedCode: text("generated_code").notNull(),
  aspectRatio: text("aspect_ratio").notNull().default("16:9"),
  durationSeconds: integer("duration_seconds").notNull().default(3),
  fps: integer("fps").notNull().default(30),
  thumbnailUrl: text("thumbnail_url"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const renders = pgTable("renders", {
  id: uuid("id").primaryKey().defaultRandom(),
  generationId: uuid("generation_id").notNull().references(() => generations.id),
  userId: uuid("user_id").notNull().references(() => users.id),
  codec: text("codec").notNull(),
  format: text("format").notNull(),
  status: renderStatusEnum("status").notNull().default("pending"),
  outputUrl: text("output_url"),
  fileSizeBytes: integer("file_size_bytes"),
  lambdaRenderId: text("lambda_render_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const subscriptions = pgTable("subscriptions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  planTier: subscriptionTierEnum("plan_tier").notNull().default("free"),
  status: subscriptionStatusEnum("status").notNull().default("active"),
  currentPeriodStart: timestamp("current_period_start"),
  currentPeriodEnd: timestamp("current_period_end"),
});
```

**Step 2: Create DB connection**

```ts
// src/db/index.ts
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle(sql, { schema });
```

**Step 3: Create Drizzle config**

```ts
// drizzle.config.ts
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
```

**Step 4: Add env vars to .env.example**

```
DATABASE_URL=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
```

**Step 5: Generate initial migration**

Run: `npx drizzle-kit generate`
Expected: Migration files created in `./drizzle/`

**Step 6: Commit**

```bash
git add src/db/ drizzle.config.ts drizzle/ .env.example
git commit -m "feat: add database schema with Drizzle ORM (users, brand_kits, generations, renders, subscriptions)"
```

---

### Task 18: Clerk Auth Integration

**Files:**
- Create: `src/middleware.ts`
- Modify: `src/app/layout.tsx`
- Create: `src/app/sign-in/[[...sign-in]]/page.tsx`
- Create: `src/app/sign-up/[[...sign-up]]/page.tsx`
- Create: `src/app/api/webhook/clerk/route.ts`

**Step 1: Wrap app in ClerkProvider**

In `src/app/layout.tsx`:
```tsx
import { ClerkProvider } from "@clerk/nextjs";

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html>
        <body>{children}</body>
      </html>
    </ClerkProvider>
  );
}
```

**Step 2: Create middleware for route protection**

```ts
// src/middleware.ts
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher([
  "/generate(.*)",
  "/library(.*)",
  "/brand-kit(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
```

**Step 3: Create sign-in and sign-up pages**

```tsx
// src/app/sign-in/[[...sign-in]]/page.tsx
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950">
      <SignIn />
    </div>
  );
}
```

Same pattern for sign-up.

**Step 4: Create Clerk webhook**

```ts
// src/app/api/webhook/clerk/route.ts
import { Webhook } from "svix";
import { headers } from "next/headers";
import { db } from "@/db";
import { users } from "@/db/schema";

export async function POST(req: Request) {
  // Verify webhook signature with svix
  // On "user.created" event: insert into users table
  // On "user.updated" event: update user record
  // On "user.deleted" event: handle cleanup
}
```

Install svix: `npm install svix`

**Step 5: Commit**

```bash
git add src/middleware.ts src/app/layout.tsx src/app/sign-in/ src/app/sign-up/ src/app/api/webhook/clerk/
git commit -m "feat: integrate Clerk auth with protected routes and webhook sync"
```

---

### Task 19: Stripe Billing Integration

**Files:**
- Create: `src/lib/stripe.ts`
- Create: `src/app/api/checkout/route.ts`
- Create: `src/app/api/webhook/stripe/route.ts`
- Create: `src/app/pricing/page.tsx`
- Create: `src/app/api/usage/route.ts`

**Step 1: Create Stripe client**

```ts
// src/lib/stripe.ts
import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-01-27.acacia",
});

export const PLANS = {
  free: { name: "Free", price: 0, limit: 5, resolution: "720p" },
  creator: { name: "Creator", price: 1200, limit: 30, resolution: "1080p" },
  pro: { name: "Pro", price: 2900, limit: 100, resolution: "4K" },
} as const;
```

**Step 2: Create checkout route**

POST `/api/checkout` — creates a Stripe Checkout session for the selected plan, redirects user.

**Step 3: Create Stripe webhook**

POST `/api/webhook/stripe` — handles `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`. Updates subscription status in DB.

**Step 4: Create usage endpoint**

GET `/api/usage` — returns current user's generation count, limit, and tier.

**Step 5: Create pricing page**

`/pricing` — shows 3 tier cards with features and "Subscribe" buttons.

**Step 6: Add usage check to generation route**

In `src/app/api/generate/route.ts`, before generation starts:
- Look up user by Clerk ID
- Check `generationCount` against tier limit
- Return 429 if over limit

**Step 7: Commit**

```bash
git add src/lib/stripe.ts src/app/api/checkout/ src/app/api/webhook/stripe/ src/app/pricing/ src/app/api/usage/
git commit -m "feat: add Stripe billing with free/creator/pro tiers and usage tracking"
```

---

### Task 20: Migrate Brand Kit to Database

**Files:**
- Create: `src/app/api/brand-kit/route.ts`
- Create: `src/app/api/brand-kit/[id]/route.ts`
- Modify: `src/components/BrandKit/BrandKitSetup.tsx`
- Modify: `src/app/generate/page.tsx`

**Step 1: Create brand kit API routes**

```ts
// GET /api/brand-kit — fetch user's brand kits
// POST /api/brand-kit — create or update brand kit
// DELETE /api/brand-kit/[id] — delete a brand kit
```

Each route authenticates via Clerk's `auth()`, looks up user, and queries/mutates `brand_kits` table.

**Step 2: Update BrandKitSetup component**

- On load: fetch from `GET /api/brand-kit` instead of localStorage
- On save: POST to `/api/brand-kit` instead of localStorage
- Fallback: if API fails (no auth), use localStorage

**Step 3: Update generate page**

- Fetch brand kit from API if authenticated, localStorage if not
- Pass to generation as before

**Step 4: Commit**

```bash
git add src/app/api/brand-kit/ src/components/BrandKit/ src/app/generate/page.tsx
git commit -m "feat: migrate brand kit storage from localStorage to database"
```

---

## Milestone 4: "It Converts" (Epics 5+7)

### Task 21: Aspect Ratio Presets

**Files:**
- Modify: `src/components/AnimationPlayer/SettingsModal.tsx`
- Modify: `src/components/AnimationPlayer/index.tsx`
- Modify: `src/remotion/Root.tsx`
- Modify: `types/constants.ts`

**Step 1: Define presets**

```ts
const ASPECT_PRESETS = [
  { label: "Landscape 16:9", width: 1920, height: 1080 },
  { label: "Portrait 9:16", width: 1080, height: 1920 },
  { label: "Square 1:1", width: 1080, height: 1080 },
];
```

**Step 2: Update SettingsModal**

Replace raw width/height number inputs with 3 preset buttons. Keep existing duration/fps inputs for now.

**Step 3: Make AnimationPlayer dimensions dynamic**

Replace hardcoded `compositionWidth: 1920, compositionHeight: 1080` in the Player component with props from parent. Pass from generate page state.

**Step 4: Update Root.tsx**

In calculateMetadata, read width/height from inputProps if provided. Update `CompositionProps` schema to include optional `width` and `height`.

**Step 5: Pass dimensions in system prompt**

In route.ts, include aspect ratio info: "The canvas is {width}x{height} ({ratio}). Design the layout accordingly."

**Step 6: Commit**

```bash
git add src/components/AnimationPlayer/ src/remotion/Root.tsx types/constants.ts src/app/api/generate/route.ts
git commit -m "feat: add aspect ratio presets (landscape, portrait, square)"
```

---

### Task 22: Duration Slider

**Files:**
- Modify: `src/components/AnimationPlayer/SettingsModal.tsx`

**Step 1: Replace frame count input with duration slider**

```tsx
const DURATION_OPTIONS = [2, 3, 4, 5, 7, 10];
// Default: 3 (which is 90 frames at 30fps)
```

Render as radio buttons or a segmented control showing "2s", "3s", etc. Convert to frames: `durationInFrames = seconds * fps`.

**Step 2: Include duration in system prompt**

Pass to route.ts and include: "The animation should last exactly {duration} seconds ({frames} frames at {fps} fps)."

**Step 3: Commit**

```bash
git add src/components/AnimationPlayer/SettingsModal.tsx
git commit -m "feat: add duration slider (2-10 seconds) replacing raw frame input"
```

---

### Task 23: Insert Library Page

**Files:**
- Create: `src/app/library/page.tsx`
- Create: `src/app/library/[id]/page.tsx`
- Create: `src/app/api/library/route.ts`
- Create: `src/app/api/library/[id]/route.ts`

**Step 1: Create library API**

```ts
// GET /api/library?page=1&limit=20
// Returns paginated generations for current user with thumbnails
```

```ts
// GET /api/library/[id]
// Returns single generation with full code, metadata
```

**Step 2: Create library grid page**

`/library` — responsive grid of cards. Each card shows:
- Thumbnail image (from `thumbnailUrl` in generations table)
- Prompt snippet (first 60 chars)
- Insert type badge
- Date (relative: "2 hours ago")
- Duration ("3s")

Click navigates to `/library/[id]`.

**Step 3: Create generation detail page**

`/library/[id]` — shows:
- Remotion Player with the saved code
- Full prompt text
- Insert type, aspect ratio, duration
- Download button (triggers render)
- "Edit" button (navigates to `/generate` with code pre-loaded)

**Step 4: Save generations during generation flow**

In `src/app/api/generate/route.ts`, after successful generation:
- If user is authenticated, save to `generations` table
- Capture thumbnail using `renderStillOnWeb` (or defer to client-side)

**Step 5: Commit**

```bash
git add src/app/library/ src/app/api/library/
git commit -m "feat: add insert library with grid view and generation detail pages"
```

---

### Task 24: Landing Page Redesign

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/examples/prompts.ts`
- Create: `src/components/Landing/Hero.tsx`
- Create: `src/components/Landing/HowItWorks.tsx`
- Create: `src/components/Landing/Pricing.tsx`
- Create: `src/components/Landing/DemoSection.tsx`

**Step 1: Create Hero component**

```tsx
// Headline: "Turn What You Said Into Animated Inserts"
// Subheadline: "Describe your content → get a branded 2-5 second overlay → drop into your video timeline"
// CTA: "Start Creating — Free" (links to /sign-up)
```

**Step 2: Create HowItWorks component**

3-step horizontal layout:
1. "Describe" — "Tell us what you said on camera"
2. "Generate" — "AI creates a matching animated insert"
3. "Download" — "Get a transparent overlay for your editor"

**Step 3: Create DemoSection**

Show 3-4 pre-rendered example insert videos as auto-playing loops. Use `<video autoPlay loop muted playsInline>` with example WebM files (placeholder for now).

**Step 4: Create Pricing component**

3 tier cards matching the Stripe plans (Free / Creator $12/mo / Pro $29/mo) with feature lists.

**Step 5: Assemble landing page**

Replace current `src/app/page.tsx` content with: `<Hero />` → `<DemoSection />` → `<HowItWorks />` → `<Pricing />` → footer.

**Step 6: Update example prompts**

Replace `src/examples/prompts.ts` with insert-specific prompts as listed in Task 6.

**Step 7: Commit**

```bash
git add src/app/page.tsx src/components/Landing/ src/examples/prompts.ts
git commit -m "feat: redesign landing page with hero, demos, how-it-works, and pricing"
```

---

### Task 25: Onboarding Flow

**Files:**
- Create: `src/components/Onboarding/OnboardingWizard.tsx`
- Create: `src/components/Onboarding/StepBrandKit.tsx`
- Create: `src/components/Onboarding/StepFirstInsert.tsx`
- Modify: `src/app/generate/page.tsx`

**Step 1: Create OnboardingWizard**

Multi-step wizard:
- Step 1: Brand Kit setup (reuses BrandKitSetup component)
- Step 2: "Try your first insert" — shows suggested prompts to click

Each step has "Skip" and "Continue" buttons.

**Step 2: Create StepBrandKit**

Wraps BrandKitSetup with onboarding context (instructions, skip button).

**Step 3: Create StepFirstInsert**

Shows 4-5 suggested prompts as clickable cards:
- "This side hustle makes $3,000 per month"
- "3 steps to better sleep"
- "Revenue grew 340% this year"
- "Before vs after using this product"

Clicking one navigates to `/generate?prompt=...`.

**Step 4: Integrate into generate page**

In `generate/page.tsx`:
- Check if user has `onboardingCompleted === false` (from user profile API)
- If not completed, show OnboardingWizard overlay
- On completion, call API to set `onboardingCompleted = true`

**Step 5: Commit**

```bash
git add src/components/Onboarding/ src/app/generate/page.tsx
git commit -m "feat: add onboarding flow (brand kit setup → first insert suggestion)"
```

---

### Task 26: Navigation and Polish

**Files:**
- Modify: `src/components/Header.tsx`
- Create: `src/components/Header/UserMenu.tsx`
- Create: `src/components/Header/UsageIndicator.tsx`

**Step 1: Update Header with navigation**

Add nav links: Generate, Library, Brand Kit, Pricing. Show Clerk `<UserButton />` when authenticated, "Sign In" link when not.

**Step 2: Add usage indicator**

Show "X of Y inserts used" in the header when authenticated. Fetches from `/api/usage`.

**Step 3: Final build verification**

Run: `npx next build`
Expected: Clean build with no errors

**Step 4: Commit**

```bash
git add src/components/Header.tsx src/components/Header/
git commit -m "feat: add navigation, user menu, and usage indicator to header"
```

---

## Summary

| Milestone | Tasks | What Ships |
|-----------|-------|------------|
| M1: Generates Inserts | Tasks 1-8 | Describe content → get animated insert in preview |
| M2: Looks Like My Brand | Tasks 9-15 | Brand kit → branded insert → download transparent WebM |
| M3: Has Users | Tasks 16-20 | Clerk auth → Stripe billing → persistent DB |
| M4: Converts | Tasks 21-26 | Aspect ratios → library → landing page → onboarding |

**Total: 26 tasks across 4 milestones.**
