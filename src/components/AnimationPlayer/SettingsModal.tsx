"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Settings } from "lucide-react";
import { useEffect, useState } from "react";
import { ASPECT_PRESETS } from "../../../types/constants";

const DURATION_OPTIONS = [2, 3, 4, 5, 7, 10];

interface SettingsModalProps {
  durationInFrames: number;
  onDurationChange: (duration: number) => void;
  fps: number;
  onFpsChange: (fps: number) => void;
  compositionWidth: number;
  compositionHeight: number;
  onDimensionsChange: (width: number, height: number) => void;
}

export function SettingsModal({
  durationInFrames,
  onDurationChange,
  fps,
  onFpsChange,
  compositionWidth,
  compositionHeight,
  onDimensionsChange,
}: SettingsModalProps) {
  const [open, setOpen] = useState(false);
  const [localFps, setLocalFps] = useState(String(fps));

  const durationSeconds = Math.round(durationInFrames / fps);

  useEffect(() => {
    setLocalFps(String(fps));
  }, [fps]);

  const handleFpsBlur = () => {
    const parsed = parseInt(localFps);
    if (isNaN(parsed) || parsed < 1) {
      setLocalFps(String(fps));
    } else {
      const clamped = Math.min(60, Math.max(1, parsed));
      setLocalFps(String(clamped));
      onFpsChange(clamped);
      // Re-calculate duration in frames to preserve seconds
      onDurationChange(durationSeconds * clamped);
    }
  };

  const activePreset = ASPECT_PRESETS.find(
    (p) => p.width === compositionWidth && p.height === compositionHeight,
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Settings className="w-4 h-4" />
          Settings
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-background-elevated border-border text-foreground">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Configure aspect ratio, duration, and framerate.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          {/* Aspect Ratio */}
          <div className="grid gap-3">
            <h3 className="text-sm font-medium text-foreground">
              Aspect Ratio
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {ASPECT_PRESETS.map((preset) => (
                <button
                  key={preset.ratio}
                  type="button"
                  onClick={() =>
                    onDimensionsChange(preset.width, preset.height)
                  }
                  className={cn(
                    "rounded-md border px-3 py-2 text-sm transition-colors",
                    activePreset?.ratio === preset.ratio
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border text-muted-foreground hover:border-primary/50",
                  )}
                >
                  <div className="font-medium">{preset.ratio}</div>
                  <div className="text-xs text-muted-foreground-dim">
                    {preset.width}×{preset.height}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div className="grid gap-3">
            <h3 className="text-sm font-medium text-foreground">Duration</h3>
            <div className="flex flex-wrap gap-2">
              {DURATION_OPTIONS.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => onDurationChange(sec * fps)}
                  className={cn(
                    "rounded-md border px-3 py-1.5 text-sm transition-colors",
                    durationSeconds === sec
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border text-muted-foreground hover:border-primary/50",
                  )}
                >
                  {sec}s
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground-dim">
              {durationInFrames} frames at {fps} FPS
            </p>
          </div>

          {/* FPS */}
          <div className="grid gap-2">
            <label htmlFor="fps" className="text-sm font-medium text-foreground">
              Framerate (FPS)
            </label>
            <input
              id="fps"
              type="number"
              min={1}
              max={60}
              value={localFps}
              onChange={(e) => setLocalFps(e.target.value)}
              onBlur={handleFpsBlur}
              className="w-24 px-3 py-2 rounded border border-border bg-input text-foreground text-sm font-sans focus:outline-none focus:border-primary"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
