import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { Webhook } from "svix";

interface ClerkWebhookEvent {
  type: string;
  data: {
    id: string;
    email_addresses?: { email_address: string }[];
    first_name?: string | null;
    last_name?: string | null;
  };
}

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;
  if (!WEBHOOK_SECRET) {
    return new Response("Missing CLERK_WEBHOOK_SECRET", { status: 500 });
  }

  const headerPayload = await headers();
  const svixId = headerPayload.get("svix-id");
  const svixTimestamp = headerPayload.get("svix-timestamp");
  const svixSignature = headerPayload.get("svix-signature");

  if (!svixId || !svixTimestamp || !svixSignature) {
    return new Response("Missing svix headers", { status: 400 });
  }

  const payload = await req.json();
  const body = JSON.stringify(payload);

  const wh = new Webhook(WEBHOOK_SECRET);
  let event: ClerkWebhookEvent;

  try {
    event = wh.verify(body, {
      "svix-id": svixId,
      "svix-timestamp": svixTimestamp,
      "svix-signature": svixSignature,
    }) as ClerkWebhookEvent;
  } catch {
    return new Response("Invalid webhook signature", { status: 400 });
  }

  if (event.type === "user.created") {
    const email =
      event.data.email_addresses?.[0]?.email_address ?? "unknown@example.com";
    const displayName = [event.data.first_name, event.data.last_name]
      .filter(Boolean)
      .join(" ");

    await db.insert(users).values({
      clerkId: event.data.id,
      email,
      displayName: displayName || null,
    });
  }

  if (event.type === "user.updated") {
    const email = event.data.email_addresses?.[0]?.email_address;
    const displayName = [event.data.first_name, event.data.last_name]
      .filter(Boolean)
      .join(" ");

    await db
      .update(users)
      .set({
        ...(email ? { email } : {}),
        displayName: displayName || null,
      })
      .where(eq(users.clerkId, event.data.id));
  }

  if (event.type === "user.deleted") {
    await db.delete(users).where(eq(users.clerkId, event.data.id));
  }

  return new Response("OK", { status: 200 });
}
