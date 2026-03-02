"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRendering } from "../../../helpers/use-rendering";
import { DownloadButton } from "./DownloadButton";
import { ErrorComp } from "./Error";
import { ProgressBar } from "./ProgressBar";

type ExportFormat = "webm" | "mov" | "mp4";
type Codec = "vp8" | "prores" | "h264";

const FORMAT_OPTIONS: {
  value: ExportFormat;
  label: string;
  codec: Codec;
}[] = [
  { value: "webm", label: "WebM (Transparent)", codec: "vp8" },
  { value: "mov", label: "MOV/ProRes (Transparent)", codec: "prores" },
  { value: "mp4", label: "MP4 (Opaque)", codec: "h264" },
];

export const RenderControls: React.FC<{
  code: string;
  durationInFrames: number;
  fps: number;
}> = ({ code, durationInFrames, fps }) => {
  const [format, setFormat] = useState<ExportFormat>("webm");
  const codec = FORMAT_OPTIONS.find((f) => f.value === format)?.codec ?? "vp8";

  const { renderMedia, state, undo } = useRendering(
    { code, durationInFrames, fps },
    codec,
  );
  const previousPropsRef = useRef({ code, durationInFrames, fps, format });

  // Reset rendering state when code, duration, fps, or format changes
  useEffect(() => {
    const prev = previousPropsRef.current;
    const hasChanged =
      prev.code !== code ||
      prev.durationInFrames !== durationInFrames ||
      prev.fps !== fps ||
      prev.format !== format;

    if (hasChanged && state.status !== "init") {
      undo();
    }
    previousPropsRef.current = { code, durationInFrames, fps, format };
  }, [code, durationInFrames, fps, format, state.status, undo]);

  if (
    state.status === "init" ||
    state.status === "invoking" ||
    state.status === "error"
  ) {
    return (
      <div className="flex items-center gap-2">
        <Select
          value={format}
          onValueChange={(v) => setFormat(v as ExportFormat)}
          disabled={state.status === "invoking"}
        >
          <SelectTrigger className="w-auto border border-border bg-background-elevated text-foreground text-xs h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-background-elevated border-border">
            {FORMAT_OPTIONS.map((opt) => (
              <SelectItem
                key={opt.value}
                value={opt.value}
                className="text-foreground text-xs focus:bg-secondary focus:text-foreground"
              >
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          disabled={state.status === "invoking" || !code}
          loading={state.status === "invoking"}
          onClick={renderMedia}
        >
          <Download className="w-4 h-4 mr-2" />
          {state.status === "invoking"
            ? "Starting render..."
            : "Render & Download"}
        </Button>
        {state.status === "error" && (
          <ErrorComp message={state.error.message} />
        )}
      </div>
    );
  }

  if (state.status === "rendering") {
    return <ProgressBar progress={state.progress} />;
  }

  if (state.status === "done") {
    return <DownloadButton state={state} undo={undo} />;
  }

  return null;
};
