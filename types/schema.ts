import { z } from "zod";
import { CompositionProps } from "./constants";

export const RenderRequest = z.object({
  inputProps: CompositionProps,
  codec: z.enum(["vp8", "prores", "h264"]).optional(),
});

export const ProgressRequest = z.object({
  bucketName: z.string(),
  id: z.string(),
});

export type ProgressResponse =
  | {
      type: "error";
      message: string;
    }
  | {
      type: "progress";
      progress: number;
    }
  | {
      type: "done";
      url: string;
      size: number;
    };
