import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getStripe, PLANS } from "@/lib/stripe";
import type { PlanTier } from "@/lib/stripe";

export async function POST(req: Request) {
  const { userId: clerkId } = await auth();
  if (!clerkId) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { plan } = (await req.json()) as { plan: string };

  if (!plan || !(plan in PLANS) || plan === "free") {
    return new Response("Invalid plan", { status: 400 });
  }

  const tier = plan as Exclude<PlanTier, "free">;
  const planInfo = PLANS[tier];

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.clerkId, clerkId))
    .limit(1);

  if (!user) {
    return new Response("User not found", { status: 404 });
  }

  const stripe = getStripe();

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    metadata: { userId: user.id, plan: tier },
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: { name: `ClipFX ${planInfo.name}` },
          unit_amount: planInfo.price,
          recurring: { interval: "month" },
        },
        quantity: 1,
      },
    ],
    success_url: `${req.headers.get("origin")}/generate?upgraded=true`,
    cancel_url: `${req.headers.get("origin")}/pricing`,
  });

  return Response.json({ url: session.url });
}
