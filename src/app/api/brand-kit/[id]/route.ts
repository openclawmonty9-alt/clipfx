import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { brandKits, users } from "@/db/schema";
import { and, eq } from "drizzle-orm";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { userId: clerkId } = await auth();
  if (!clerkId) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { id } = await params;

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.clerkId, clerkId))
    .limit(1);

  if (!user) {
    return new Response("User not found", { status: 404 });
  }

  await db
    .delete(brandKits)
    .where(and(eq(brandKits.id, id), eq(brandKits.userId, user.id)));

  return new Response("OK", { status: 200 });
}
