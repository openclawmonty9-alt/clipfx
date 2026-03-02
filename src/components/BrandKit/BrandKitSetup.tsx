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

export function BrandKitSetup() {
  const [kit, setKit] = useState<BrandKit | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setKit(loadBrandKit());
  }, []);

  if (!kit) return null;

  const update = (patch: Partial<BrandKit>) => {
    setKit((prev) => (prev ? { ...prev, ...patch } : prev));
    setSaved(false);
  };

  const handleSave = () => {
    if (!kit) return;
    saveBrandKit(kit);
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
