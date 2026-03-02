"use client";

import { BrandKitSetup } from "@/components/BrandKit/BrandKitSetup";

interface StepBrandKitProps {
  onContinue: () => void;
  onSkip: () => void;
}

export function StepBrandKit({ onContinue, onSkip }: StepBrandKitProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-foreground">
          Set up your brand
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          Choose your colors, fonts, and motion style. You can change these
          later.
        </p>
      </div>

      <BrandKitSetup />

      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={onSkip}
          className="text-sm text-zinc-500 hover:text-zinc-300"
        >
          Skip &rarr;
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
