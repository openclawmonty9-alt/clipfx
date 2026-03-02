import { z } from "zod";

export const COMP_NAME = "DynamicComp";

export const CompositionProps = z.object({
  code: z.string(),
  durationInFrames: z.number(),
  fps: z.number(),
  transparent: z.boolean().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
});

export const ASPECT_PRESETS = [
  { label: "Landscape 16:9", width: 1920, height: 1080, ratio: "16:9" },
  { label: "Portrait 9:16", width: 1080, height: 1920, ratio: "9:16" },
  { label: "Square 1:1", width: 1080, height: 1080, ratio: "1:1" },
] as const;
