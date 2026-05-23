import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Custom attractions added by family members
export const customAttractions = mysqlTable("custom_attractions", {
  id: int("id").autoincrement().primaryKey(),
  dayNumber: int("dayNumber").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  nameCn: varchar("nameCn", { length: 255 }).notNull(),
  time: varchar("time", { length: 50 }).notNull().default(""),
  duration: varchar("duration", { length: 100 }).notNull().default(""),
  description: text("description"),
  tips: text("tips"),
  mapUrl: varchar("mapUrl", { length: 500 }).notNull().default(""),
  tags: varchar("tags", { length: 1000 }).notNull().default("[]"),
  icon: varchar("icon", { length: 10 }).notNull().default("📍"),
  sortOrder: int("sortOrder").notNull().default(999),
  addedBy: varchar("addedBy", { length: 255 }).notNull().default(""),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CustomAttraction = typeof customAttractions.$inferSelect;
export type InsertCustomAttraction = typeof customAttractions.$inferInsert;

// Custom restaurants added by family members
export const customRestaurants = mysqlTable("custom_restaurants", {
  id: int("id").autoincrement().primaryKey(),
  dayNumber: int("dayNumber").notNull(),
  attractionId: varchar("attractionId", { length: 100 }).notNull().default(""),
  name: varchar("name", { length: 255 }).notNull(),
  nameCn: varchar("nameCn", { length: 255 }).notNull(),
  type: varchar("type", { length: 100 }).notNull().default(""),
  priceRange: varchar("priceRange", { length: 100 }).notNull().default(""),
  note: text("note"),
  mapUrl: varchar("mapUrl", { length: 500 }).notNull().default(""),
  addedBy: varchar("addedBy", { length: 255 }).notNull().default(""),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CustomRestaurant = typeof customRestaurants.$inferSelect;
export type InsertCustomRestaurant = typeof customRestaurants.$inferInsert;

// Notes / comments on any day
export const dayNotes = mysqlTable("day_notes", {
  id: int("id").autoincrement().primaryKey(),
  dayNumber: int("dayNumber").notNull(),
  note: text("note").notNull(),
  addedBy: varchar("addedBy", { length: 255 }).notNull().default(""),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type DayNote = typeof dayNotes.$inferSelect;
export type InsertDayNote = typeof dayNotes.$inferInsert;

// Votes on attractions (built-in or custom)
export const votes = mysqlTable("votes", {
  id: int("id").autoincrement().primaryKey(),
  // Either attractionId (string key from itinerary data) or customAttractionId (int)
  attractionId: varchar("attractionId", { length: 100 }).notNull().default(""),
  voteType: mysqlEnum("voteType", ["up", "down"]).notNull(),
  voterName: varchar("voterName", { length: 255 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Vote = typeof votes.$inferSelect;
export type InsertVote = typeof votes.$inferInsert;