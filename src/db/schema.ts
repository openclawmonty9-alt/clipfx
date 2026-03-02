import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const subscriptionTierEnum = pgEnum("subscription_tier", [
  "free",
  "creator",
  "pro",
]);
export const motionStyleEnum = pgEnum("motion_style", [
  "snappy",
  "smooth",
  "bouncy",
]);
export const renderStatusEnum = pgEnum("render_status", [
  "pending",
  "rendering",
  "done",
  "error",
]);
export const subscriptionStatusEnum = pgEnum("subscription_status", [
  "active",
  "past_due",
  "canceled",
]);

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkId: text("clerk_id").notNull().unique(),
  email: text("email").notNull(),
  displayName: text("display_name"),
  subscriptionTier: subscriptionTierEnum("subscription_tier")
    .notNull()
    .default("free"),
  generationCount: integer("generation_count").notNull().default(0),
  billingPeriodStart: timestamp("billing_period_start"),
  onboardingCompleted: boolean("onboarding_completed")
    .notNull()
    .default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const brandKits = pgTable("brand_kits", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),
  name: text("name").notNull().default("My Brand"),
  isDefault: boolean("is_default").notNull().default(true),
  primaryColor: text("primary_color").notNull().default("#FFFFFF"),
  secondaryColor: text("secondary_color").notNull().default("#A3A3A3"),
  accentColor: text("accent_color").notNull().default("#3B82F6"),
  headingFont: text("heading_font").notNull().default("Inter"),
  bodyFont: text("body_font").notNull().default("Inter"),
  motionStyle: motionStyleEnum("motion_style").notNull().default("smooth"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const generations = pgTable("generations", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),
  brandKitId: uuid("brand_kit_id").references(() => brandKits.id),
  prompt: text("prompt").notNull(),
  insertType: text("insert_type"),
  generatedCode: text("generated_code").notNull(),
  aspectRatio: text("aspect_ratio").notNull().default("16:9"),
  durationSeconds: integer("duration_seconds").notNull().default(3),
  fps: integer("fps").notNull().default(30),
  thumbnailUrl: text("thumbnail_url"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const renders = pgTable("renders", {
  id: uuid("id").primaryKey().defaultRandom(),
  generationId: uuid("generation_id")
    .notNull()
    .references(() => generations.id),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),
  codec: text("codec").notNull(),
  format: text("format").notNull(),
  status: renderStatusEnum("status").notNull().default("pending"),
  outputUrl: text("output_url"),
  fileSizeBytes: integer("file_size_bytes"),
  lambdaRenderId: text("lambda_render_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const subscriptions = pgTable("subscriptions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  planTier: subscriptionTierEnum("plan_tier").notNull().default("free"),
  status: subscriptionStatusEnum("status").notNull().default("active"),
  currentPeriodStart: timestamp("current_period_start"),
  currentPeriodEnd: timestamp("current_period_end"),
});
