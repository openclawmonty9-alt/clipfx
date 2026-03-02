export const examplePrompts = [
  {
    id: "stat-counter",
    headline: "Side hustle revenue",
    icon: "DollarSign",
    prompt: `This side hustle makes $3,000 per month`,
    color: "#86efac",
  },
  {
    id: "process-flow",
    headline: "Steps to better sleep",
    icon: "ListOrdered",
    prompt: `3 steps to better sleep`,
    color: "#fdba74",
  },
  {
    id: "comparison",
    headline: "Before vs after",
    icon: "ArrowLeftRight",
    prompt: `Before vs after using this product`,
    color: "#f9a8d4",
  },
  {
    id: "growth-stat",
    headline: "Revenue growth",
    icon: "TrendingUp",
    prompt: `Revenue grew 340% this year`,
    color: "#fde047",
  },
  {
    id: "list-reveal",
    headline: "Top 5 mistakes",
    icon: "Hash",
    prompt: `Top 5 mistakes beginners make`,
    color: "#a5b4fc",
  },
] as const;

export type ExamplePrompt = (typeof examplePrompts)[number];
