import { PLANS, type PlanTier } from "@/lib/stripe";
import { Check } from "lucide-react";
import Link from "next/link";

const TIER_ORDER: PlanTier[] = ["free", "creator", "pro"];

const FEATURES: Record<PlanTier, string[]> = {
  free: ["5 inserts/month", "720p export", "WebM & MP4"],
  creator: [
    "30 inserts/month",
    "1080p export",
    "All formats",
    "Custom brand kit",
    "Insert library",
  ],
  pro: [
    "100 inserts/month",
    "4K export",
    "All formats",
    "Custom brand kit",
    "Insert library",
    "Priority support",
  ],
};

export function Pricing() {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-2 text-center text-2xl font-bold text-foreground">
          Simple pricing
        </h2>
        <p className="mb-10 text-center text-sm text-zinc-400">
          Start free, upgrade when you need more.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {TIER_ORDER.map((tier) => {
            const plan = PLANS[tier];
            const isPopular = tier === "creator";
            return (
              <div
                key={tier}
                className={`relative rounded-xl border p-5 ${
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
                <h3 className="font-semibold text-foreground">{plan.name}</h3>
                <div className="mt-1">
                  <span className="text-2xl font-bold text-foreground">
                    ${(plan.price / 100).toFixed(0)}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-sm text-zinc-400">/mo</span>
                  )}
                </div>
                <ul className="mt-4 space-y-2">
                  {FEATURES[tier].map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-zinc-300"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={tier === "free" ? "/generate" : "/pricing"}
                  className={`mt-6 block rounded-md py-2 text-center text-sm font-medium transition-colors ${
                    isPopular
                      ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                      : "border border-zinc-700 text-zinc-300 hover:border-zinc-500"
                  }`}
                >
                  {tier === "free" ? "Get started" : "Subscribe"}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
