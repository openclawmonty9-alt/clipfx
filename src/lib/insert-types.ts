import { z } from "zod";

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
