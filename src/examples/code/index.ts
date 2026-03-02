import { animatedShapesExample } from "./animated-shapes";
import { calloutExample } from "./callout";
import { comparisonExample } from "./comparison";
import { goldPriceChartExample } from "./gold-price-chart";
import { histogramExample } from "./histogram";
import { metricCardExample } from "./metric-card";
import { processFlowExample } from "./process-flow";
import { progressBarExample } from "./progress-bar";
import { statCounterExample } from "./stat-counter";
import { textRotationExample } from "./text-rotation";
import { typewriterHighlightExample } from "./typewriter-highlight";
import { wordCarouselExample } from "./word-carousel";

export interface RemotionExample {
  id: string;
  name: string;
  description: string;
  code: string;
  durationInFrames: number;
  fps: number;
  category: "Text" | "Charts" | "Animation" | "Other";
}

export const examples: RemotionExample[] = [
  statCounterExample,
  comparisonExample,
  processFlowExample,
  metricCardExample,
  calloutExample,
  textRotationExample,
  histogramExample,
  progressBarExample,
  animatedShapesExample,
  goldPriceChartExample,
  typewriterHighlightExample,
  wordCarouselExample,
];

export function getExampleById(id: string): RemotionExample | undefined {
  return examples.find((e) => e.id === id);
}

export function getExamplesByCategory(
  category: RemotionExample["category"],
): RemotionExample[] {
  return examples.filter((e) => e.category === category);
}
