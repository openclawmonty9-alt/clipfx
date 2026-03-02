"use client";

import { useState } from "react";
import { StepBrandKit } from "./StepBrandKit";
import { StepFirstInsert } from "./StepFirstInsert";

interface OnboardingWizardProps {
  onComplete: () => void;
}

export function OnboardingWizard({ onComplete }: OnboardingWizardProps) {
  const [step, setStep] = useState(0);

  const handleComplete = () => {
    // Mark onboarding as done via API
    fetch("/api/usage", { method: "PATCH" }).catch(() => {});
    onComplete();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-xl border border-zinc-800 bg-zinc-950 p-8">
        {/* Step indicators */}
        <div className="mb-6 flex gap-2">
          {[0, 1].map((i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full ${
                i <= step ? "bg-primary" : "bg-zinc-800"
              }`}
            />
          ))}
        </div>

        {step === 0 && (
          <StepBrandKit
            onContinue={() => setStep(1)}
            onSkip={handleComplete}
          />
        )}
        {step === 1 && <StepFirstInsert onSkip={handleComplete} />}
      </div>
    </div>
  );
}
