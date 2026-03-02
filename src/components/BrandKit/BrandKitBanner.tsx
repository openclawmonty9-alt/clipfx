"use client";

import { Paintbrush, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const DISMISS_KEY = "clipfx-brand-banner-dismissed";
const BRAND_KIT_KEY = "clipfx-brand-kit";

export function BrandKitBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hasBrandKit = localStorage.getItem(BRAND_KIT_KEY);
    const dismissed = localStorage.getItem(DISMISS_KEY);
    if (!hasBrandKit && !dismissed) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, "1");
    setVisible(false);
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-blue-500/20 bg-blue-500/5 px-4 py-2.5 text-sm">
      <div className="flex items-center gap-2 text-blue-400">
        <Paintbrush className="w-4 h-4 shrink-0" />
        <span>
          Set up your{" "}
          <Link href="/brand-kit" className="underline hover:text-blue-300">
            brand kit
          </Link>{" "}
          for personalized inserts
        </span>
      </div>
      <button
        onClick={dismiss}
        className="text-muted-foreground hover:text-foreground shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
