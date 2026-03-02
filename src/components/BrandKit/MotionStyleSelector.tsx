"use client";

import { cn } from "@/lib/utils";
import type { MotionStyle } from "@/lib/brand-kit";

const STYLES: { value: MotionStyle; label: string; description: string }[] = [
  { value: "snappy", label: "Snappy", description: "Fast, punchy — settles quickly" },
  { value: "smooth", label: "Smooth", description: "Elegant, calm — gentle ease" },
  { value: "bouncy", label: "Bouncy", description: "Playful — visible overshoot" },
];

interface MotionStyleSelectorProps {
  value: MotionStyle;
  onChange: (style: MotionStyle) => void;
}

export function MotionStyleSelector({ value, onChange }: MotionStyleSelectorProps) {
  return (
    <div className="space-y-2">
      <span className="text-sm text-foreground">Motion Style</span>
      <div className="grid grid-cols-3 gap-2">
        {STYLES.map((style) => (
          <button
            key={style.value}
            type="button"
            onClick={() => onChange(style.value)}
            className={cn(
              "rounded-lg border px-3 py-2.5 text-left transition-colors",
              value === style.value
                ? "border-blue-500 bg-blue-500/10 text-foreground"
                : "border-border bg-background-elevated text-muted-foreground hover:border-muted-foreground/50",
            )}
          >
            <div className="text-sm font-medium">{style.label}</div>
            <div className="text-[11px] mt-0.5 leading-tight opacity-70">
              {style.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
