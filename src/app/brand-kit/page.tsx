"use client";

import { BrandKitSetup } from "@/components/BrandKit/BrandKitSetup";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function BrandKitPage() {
  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Button variant="ghost" size="icon-sm" asChild>
            <Link href="/">
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Brand Kit</h1>
        </div>
        <p className="text-muted-foreground mb-8">
          Set your brand colors, fonts, and motion style. These will be applied
          to every insert you generate.
        </p>
        <BrandKitSetup />
      </div>
    </div>
  );
}
