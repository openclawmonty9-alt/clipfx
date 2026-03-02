import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

/**
 * Ensures a user record exists in the DB for the given Clerk ID.
 * Auto-creates the row if missing (covers local dev without webhooks).
 */
export async function ensureUser(clerkId: string) {
  const [existing] = await db
    .select()
    .from(users)
    .where(eq(users.clerkId, clerkId))
    .limit(1);

  if (existing) return existing;

  // Auto-provision user (webhook may not have fired yet)
  const [created] = await db
    .insert(users)
    .values({ clerkId, email: "unknown@local.dev" })
    .onConflictDoNothing()
    .returning();

  // If onConflictDoNothing hit, re-fetch
  if (!created) {
    const [refetched] = await db
      .select()
      .from(users)
      .where(eq(users.clerkId, clerkId))
      .limit(1);
    return refetched;
  }

  return created;
}
