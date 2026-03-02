"use client";

import { Button } from "@/components/ui/button";
import {
  type BrandKit,
  type MotionStyle,
  loadBrandKit,
  saveBrandKit,
} from "@/lib/brand-kit";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { ColorPicker } from "./ColorPicker";
import { FontSelector } from "./FontSelector";
import { MotionStyleSelector } from "./MotionStyleSelector";

async function fetchBrandKitFromApi(): Promise<BrandKit | null> {
  try {
    const res = await fetch("/api/brand-kit");
    if (!res.ok) return null;
    const kits = await res.json();
    if (kits.length === 0) return null;
    const k = kits[0];
    return {
      primaryColor: k.primaryColor,
      secondaryColor: k.secondaryColor,
      accentColor: k.accentColor,
      headingFont: k.headingFont,
      bodyFont: k.bodyFont,
      motionStyle: k.motionStyle,
    };
  } catch {
    return null;
  }
}

async function saveBrandKitToApi(kit: BrandKit): Promise<boolean> {
  try {
    const res = await fetch("/api/brand-kit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(kit),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function BrandKitSetup() {
  const [kit, setKit] = useState<BrandKit | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function load() {
      // Try API first, fall back to localStorage
      const apiKit = await fetchBrandKitFromApi();
      setKit(apiKit ?? loadBrandKit());
    }
    load();
  }, []);

  if (!kit) return null;

  const update = (patch: Partial<BrandKit>) => {
    setKit((prev) => (prev ? { ...prev, ...patch } : prev));
    setSaved(false);
  };

  const handleSave = async () => {
    if (!kit) return;
    // Save to both API and localStorage for offline fallback
    const apiSaved = await saveBrandKitToApi(kit);
    if (!apiSaved) {
      saveBrandKit(kit);
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-lg">
      {/* Colors */}
      <div className="space-y-4">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Colors
        </h2>
        <ColorPicker
          label="Primary"
          value={kit.primaryColor}
          onChange={(c) => update({ primaryColor: c })}
        />
        <ColorPicker
          label="Secondary"
          value={kit.secondaryColor}
          onChange={(c) => update({ secondaryColor: c })}
        />
        <ColorPicker
          label="Accent"
          value={kit.accentColor}
          onChange={(c) => update({ accentColor: c })}
        />
      </div>

      {/* Fonts */}
      <div className="space-y-4">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Typography
        </h2>
        <FontSelector
          label="Heading Font"
          value={kit.headingFont}
          onChange={(f) => update({ headingFont: f })}
        />
        <FontSelector
          label="Body Font"
          value={kit.bodyFont}
          onChange={(f) => update({ bodyFont: f })}
        />
      </div>

      {/* Motion Style */}
      <div className="space-y-4">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Motion
        </h2>
        <MotionStyleSelector
          value={kit.motionStyle}
          onChange={(s: MotionStyle) => update({ motionStyle: s })}
        />
      </div>

      {/* Save */}
      <Button onClick={handleSave} className="w-full">
        {saved ? (
          <>
            <Check className="w-4 h-4" />
            Saved
          </>
        ) : (
          "Save Brand Kit"
        )}
      </Button>
    </div>
  );
}
