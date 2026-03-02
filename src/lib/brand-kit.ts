import { z } from "zod";

export const MOTION_STYLES = ["snappy", "smooth", "bouncy"] as const;
export type MotionStyle = (typeof MOTION_STYLES)[number];

export const BrandKitSchema = z.object({
  primaryColor: z.string(),
  secondaryColor: z.string(),
  accentColor: z.string(),
  headingFont: z.string(),
  bodyFont: z.string(),
  motionStyle: z.enum(MOTION_STYLES),
});

export type BrandKit = z.infer<typeof BrandKitSchema>;

export const DEFAULT_BRAND_KIT: BrandKit = {
  primaryColor: "#FFFFFF",
  secondaryColor: "#A3A3A3",
  accentColor: "#3B82F6",
  headingFont: "Inter",
  bodyFont: "Inter",
  motionStyle: "smooth",
};

export const SPRING_PRESETS: Record<
  MotionStyle,
  { damping: number; mass: number }
> = {
  snappy: { damping: 15, mass: 0.5 },
  smooth: { damping: 20, mass: 1.0 },
  bouncy: { damping: 8, mass: 0.8 },
};

const STORAGE_KEY = "clipfx-brand-kit";

export function loadBrandKit(): BrandKit {
  if (typeof window === "undefined") return DEFAULT_BRAND_KIT;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULT_BRAND_KIT;
    return BrandKitSchema.parse(JSON.parse(stored));
  } catch {
    return DEFAULT_BRAND_KIT;
  }
}

export function saveBrandKit(kit: BrandKit): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(kit));
}
