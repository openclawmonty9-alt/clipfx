import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { brandKits } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { ensureUser } from "@/lib/ensure-user";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { userId: clerkId } = await auth();
  if (!clerkId) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { id } = await params;

  const user = await ensureUser(clerkId);
  if (!user) {
    return new Response("User not found", { status: 404 });
  }

  await db
    .delete(brandKits)
    .where(and(eq(brandKits.id, id), eq(brandKits.userId, user.id)));

  return new Response("OK", { status: 200 });
}
