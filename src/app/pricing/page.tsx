"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PLANS, type PlanTier } from "@/lib/stripe";
import { Check } from "lucide-react";
import Link from "next/link";

const TIER_ORDER: PlanTier[] = ["free", "creator", "pro"];

const FEATURES: Record<PlanTier, string[]> = {
  free: [
    "5 generations per month",
    "720p export",
    "WebM & MP4 formats",
    "Basic brand kit",
  ],
  creator: [
    "30 generations per month",
    "1080p export",
    "All export formats",
    "Custom brand kit",
    "Insert library",
  ],
  pro: [
    "100 generations per month",
    "4K export",
    "All export formats",
    "Custom brand kit",
    "Insert library",
    "Priority support",
  ],
};

export default function PricingPage() {
  const [loading, setLoading] = useState<PlanTier | null>(null);

  async function handleSubscribe(plan: PlanTier) {
    setLoading(plan);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="min-h-screen bg-background px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <Link
            href="/generate"
            className="mb-4 inline-block text-sm text-zinc-400 hover:text-zinc-300"
          >
            &larr; Back to editor
          </Link>
          <h1 className="text-3xl font-bold text-foreground">
            Choose your plan
          </h1>
          <p className="mt-2 text-zinc-400">
            Start free, upgrade when you need more.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TIER_ORDER.map((tier) => {
            const plan = PLANS[tier];
            const isPopular = tier === "creator";

            return (
              <div
                key={tier}
                className={`relative rounded-xl border p-6 ${
                  isPopular
                    ? "border-blue-500 bg-zinc-900"
                    : "border-zinc-800 bg-zinc-950"
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-500 px-3 py-0.5 text-xs font-medium text-white">
                    Popular
                  </span>
                )}

                <h2 className="text-lg font-semibold text-foreground">
                  {plan.name}
                </h2>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-foreground">
                    ${(plan.price / 100).toFixed(0)}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-sm text-zinc-400">/month</span>
                  )}
                </div>

                <ul className="mt-6 space-y-3">
                  {FEATURES[tier].map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-zinc-300"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-blue-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  {tier === "free" ? (
                    <Button variant="outline" className="w-full" asChild>
                      <Link href="/generate">Get started</Link>
                    </Button>
                  ) : (
                    <Button
                      className="w-full"
                      loading={loading === tier}
                      onClick={() => handleSubscribe(tier)}
                    >
                      Subscribe
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
