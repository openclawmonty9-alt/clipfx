import Stripe from "stripe";

let _stripe: Stripe | null = null;

export function getStripe() {
  if (!_stripe) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error("STRIPE_SECRET_KEY is not set");
    }
    _stripe = new Stripe(key, {
      apiVersion: "2026-02-25.clover",
    });
  }
  return _stripe;
}

export const PLANS = {
  free: { name: "Free", price: 0, limit: 5, resolution: "720p" },
  creator: {
    name: "Creator",
    price: 1200,
    limit: 30,
    resolution: "1080p",
  },
  pro: { name: "Pro", price: 2900, limit: 100, resolution: "4K" },
} as const;

export type PlanTier = keyof typeof PLANS;
