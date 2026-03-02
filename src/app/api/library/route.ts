import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { generations } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { ensureUser } from "@/lib/ensure-user";

export async function GET(req: Request) {
  const { userId: clerkId } = await auth();
  if (!clerkId) {
    return new Response("Unauthorized", { status: 401 });
  }

  const user = await ensureUser(clerkId);
  if (!user) {
    return new Response("User not found", { status: 404 });
  }

  const url = new URL(req.url);
  const page = Math.max(1, parseInt(url.searchParams.get("page") ?? "1"));
  const limit = Math.min(50, Math.max(1, parseInt(url.searchParams.get("limit") ?? "20")));
  const offset = (page - 1) * limit;

  const items = await db
    .select()
    .from(generations)
    .where(eq(generations.userId, user.id))
    .orderBy(desc(generations.createdAt))
    .limit(limit)
    .offset(offset);

  return Response.json({ items, page, limit });
}
