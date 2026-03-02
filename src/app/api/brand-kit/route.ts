import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { brandKits, users } from "@/db/schema";
import { eq } from "drizzle-orm";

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

  const kits = await db
    .select()
    .from(brandKits)
    .where(eq(brandKits.userId, user.id));

  return Response.json(kits);
}

export async function POST(req: Request) {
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

  const body = await req.json();

  // Check if user already has a default brand kit
  const [existing] = await db
    .select()
    .from(brandKits)
    .where(eq(brandKits.userId, user.id))
    .limit(1);

  if (existing) {
    // Update existing
    await db
      .update(brandKits)
      .set({
        primaryColor: body.primaryColor,
        secondaryColor: body.secondaryColor,
        accentColor: body.accentColor,
        headingFont: body.headingFont,
        bodyFont: body.bodyFont,
        motionStyle: body.motionStyle,
        updatedAt: new Date(),
      })
      .where(eq(brandKits.id, existing.id));

    return Response.json({ id: existing.id, updated: true });
  }

  // Create new
  const [kit] = await db
    .insert(brandKits)
    .values({
      userId: user.id,
      primaryColor: body.primaryColor,
      secondaryColor: body.secondaryColor,
      accentColor: body.accentColor,
      headingFont: body.headingFont,
      bodyFont: body.bodyFont,
      motionStyle: body.motionStyle,
    })
    .returning({ id: brandKits.id });

  return Response.json({ id: kit.id, created: true });
}
