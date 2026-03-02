"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const FONTS = [
  "Inter",
  "Roboto",
  "Poppins",
  "Montserrat",
  "Open Sans",
  "Lato",
  "Raleway",
  "Oswald",
  "Playfair Display",
  "Space Grotesk",
];

interface FontSelectorProps {
  label: string;
  value: string;
  onChange: (font: string) => void;
}

export function FontSelector({ label, value, onChange }: FontSelectorProps) {
  return (
    <div className="space-y-1.5">
      <span className="text-sm text-foreground">{label}</span>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full border border-border bg-background-elevated text-foreground">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-background-elevated border-border">
          {FONTS.map((font) => (
            <SelectItem
              key={font}
              value={font}
              className="text-foreground focus:bg-secondary focus:text-foreground"
            >
              {font}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
