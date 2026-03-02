"use client";

import { useRouter } from "next/navigation";

const SUGGESTED_PROMPTS = [
  "This side hustle makes $3,000 per month",
  "3 steps to better sleep",
  "Revenue grew 340% this year",
  "Before vs after using this product",
  "Top 5 mistakes beginners make",
];

interface StepFirstInsertProps {
  onSkip: () => void;
}

export function StepFirstInsert({ onSkip }: StepFirstInsertProps) {
  const router = useRouter();

  const handleSelect = (prompt: string) => {
    onSkip(); // Mark onboarding complete
    router.push(`/generate?prompt=${encodeURIComponent(prompt)}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-foreground">
          Try your first insert
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          Pick a prompt to generate your first animated insert.
        </p>
      </div>

      <div className="grid gap-2">
        {SUGGESTED_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => handleSelect(prompt)}
            className="rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-left text-sm text-zinc-300 transition-colors hover:border-zinc-600 hover:text-foreground"
          >
            {prompt}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onSkip}
        className="text-sm text-zinc-500 hover:text-zinc-300"
      >
        Skip &rarr;
      </button>
    </div>
  );
}
