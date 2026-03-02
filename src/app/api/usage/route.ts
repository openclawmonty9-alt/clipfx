import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { PLANS } from "@/lib/stripe";
import type { PlanTier } from "@/lib/stripe";

export async function GET() {
  const { userId: clerkId } = await auth();
  if (!clerkId) {
    return new Response("Unauthorized", { status: 401 });
  }

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.clerkId, clerkId))
    .limit(1);

  if (!user) {
    return new Response("User not found", { status: 404 });
  }

  const tier = user.subscriptionTier as PlanTier;
  const plan = PLANS[tier];

  return Response.json({
    tier,
    generationCount: user.generationCount,
    limit: plan.limit,
    resolution: plan.resolution,
    planName: plan.name,
    onboardingCompleted: user.onboardingCompleted,
  });
}

export async function PATCH() {
  const { userId: clerkId } = await auth();
  if (!clerkId) {
    return new Response("Unauthorized", { status: 401 });
  }

  await db
    .update(users)
    .set({ onboardingCompleted: true })
    .where(eq(users.clerkId, clerkId));

  return Response.json({ ok: true });
}
