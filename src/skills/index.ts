import { examples } from "@/examples/code";

// Import markdown files at build time
import calloutSkill from "./callout.md";
import chartsSkill from "./charts.md";
import comparisonSkill from "./comparison.md";
import listRevealSkill from "./list-reveal.md";
import metricCardSkill from "./metric-card.md";
import processFlowSkill from "./process-flow.md";
import progressIndicatorSkill from "./progress-indicator.md";
import sequencingSkill from "./sequencing.md";
import springPhysicsSkill from "./spring-physics.md";
import statCounterSkill from "./stat-counter.md";
import timelineSkill from "./timeline.md";
import transitionsSkill from "./transitions.md";
import typographySkill from "./typography.md";

// Guidance skills (markdown files with patterns/rules)
const GUIDANCE_SKILLS = [
  "stat-counter",
  "comparison",
  "process-flow",
  "metric-card",
  "callout",
  "list-reveal",
  "progress-indicator",
  "timeline",
  "charts",
  "typography",
  "transitions",
  "sequencing",
  "spring-physics",
] as const;

// Example skills (complete working code references)
const EXAMPLE_SKILLS = [
  "example-stat-counter",
  "example-comparison",
  "example-process-flow",
  "example-metric-card",
  "example-callout",
  "example-histogram",
  "example-progress-bar",
  "example-text-rotation",
  "example-animated-shapes",
  "example-gold-price-chart",
  "example-typewriter-highlight",
  "example-word-carousel",
] as const;

export const SKILL_NAMES = [...GUIDANCE_SKILLS, ...EXAMPLE_SKILLS] as const;

export type SkillName = (typeof SKILL_NAMES)[number];

// Map guidance skill names to imported content
const guidanceSkillContent: Record<(typeof GUIDANCE_SKILLS)[number], string> = {
  "stat-counter": statCounterSkill,
  comparison: comparisonSkill,
  "process-flow": processFlowSkill,
  "metric-card": metricCardSkill,
  callout: calloutSkill,
  "list-reveal": listRevealSkill,
  "progress-indicator": progressIndicatorSkill,
  timeline: timelineSkill,
  charts: chartsSkill,
  typography: typographySkill,
  transitions: transitionsSkill,
  sequencing: sequencingSkill,
  "spring-physics": springPhysicsSkill,
};

// Map example skill names to example IDs
const exampleIdMap: Record<(typeof EXAMPLE_SKILLS)[number], string> = {
  "example-stat-counter": "stat-counter",
  "example-comparison": "comparison",
  "example-process-flow": "process-flow",
  "example-metric-card": "metric-card",
  "example-callout": "callout",
  "example-histogram": "histogram",
  "example-progress-bar": "progress-bar",
  "example-text-rotation": "text-rotation",
  "example-animated-shapes": "animated-shapes",
  "example-gold-price-chart": "gold-price-chart",
  "example-typewriter-highlight": "typewriter-highlight",
  "example-word-carousel": "word-carousel",
};

export function getSkillContent(skillName: SkillName): string {
  // Handle example skills - return the code directly
  if (skillName.startsWith("example-")) {
    const exampleId =
      exampleIdMap[skillName as (typeof EXAMPLE_SKILLS)[number]];
    const example = examples.find((e) => e.id === exampleId);
    if (example) {
      return `## Example: ${example.name}\n${example.description}\n\n\`\`\`tsx\n${example.code}\n\`\`\``;
    }
    return "";
  }

  // Handle guidance skills - return imported markdown content
  return (
    guidanceSkillContent[skillName as (typeof GUIDANCE_SKILLS)[number]] || ""
  );
}

export function getCombinedSkillContent(skills: SkillName[]): string {
  if (skills.length === 0) {
    return "";
  }

  const contents = skills
    .map((skill) => getSkillContent(skill))
    .filter((content) => content.length > 0);

  return contents.join("\n\n---\n\n");
}

export const SKILL_DETECTION_PROMPT = `Classify this insert prompt into ALL applicable categories.
A prompt can match multiple categories. Only include categories that are clearly relevant.

Insert-specific guidance (patterns for overlay types):
- stat-counter: animated numbers, counting up, revenue, prices, percentages, statistics
- comparison: side-by-side, before/after, vs, pros/cons, two options compared
- process-flow: steps, sequences, tutorials, how-to, numbered processes
- metric-card: single key metric with icon, label, and trend indicator
- callout: quotes, highlights, key takeaways, "did you know", emphasized text
- list-reveal: ranked lists, top N, multiple items revealed one-by-one
- progress-indicator: progress bars, completion rates, percentage indicators
- timeline: chronological events, milestones, history, dated sequences

General guidance (patterns and rules):
- charts: data visualizations, graphs, histograms, bar charts, pie charts
- typography: kinetic text, typewriter effects, text animations, word carousels, animated titles
- transitions: scene changes, fades between clips, slide transitions, wipes
- sequencing: multiple elements appearing at different times, staggered animations
- spring-physics: bouncy animations, organic motion, elastic effects

Code examples (complete working references):
- example-stat-counter: animated $3K counter with spring counting and label fade-in
- example-comparison: before vs after panels sliding in from opposite sides with VS badge
- example-process-flow: 3-step sequential reveal with numbered circles and connecting lines
- example-metric-card: single metric card with icon, count-up value, and trend arrow
- example-callout: highlighted text with word-by-word reveal and accent bar
- example-histogram: animated bar chart with spring animations and @remotion/shapes
- example-progress-bar: loading bar animation from 0 to 100%
- example-text-rotation: rotating words with fade/blur transitions
- example-animated-shapes: bouncing/rotating SVG shapes (circle, triangle, rect, star)
- example-gold-price-chart: bar chart with Y-axis labels, monthly data, staggered animations
- example-typewriter-highlight: typewriter effect with cursor blink, pause, and word highlight
- example-word-carousel: rotating words with crossfade and blur transitions

Return an array of matching category names. Return an empty array if none apply.`;
