import { eq, asc, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  customAttractions,
  customRestaurants,
  dayNotes,
  InsertCustomAttraction,
  InsertCustomRestaurant,
  InsertDayNote,
  votes,
  InsertVote,
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ── Custom Attractions ──────────────────────────────────────────────────────

export async function getAllCustomAttractions() {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(customAttractions)
    .orderBy(asc(customAttractions.dayNumber), asc(customAttractions.sortOrder));
}

export async function createCustomAttraction(data: InsertCustomAttraction) {
  const db = await getDb();
  if (!db) throw new Error("DB not available");
  const [result] = await db.insert(customAttractions).values(data);
  return result;
}

export async function deleteCustomAttraction(id: number) {
  const db = await getDb();
  if (!db) throw new Error("DB not available");
  await db.delete(customAttractions).where(eq(customAttractions.id, id));
}

// ── Custom Restaurants ──────────────────────────────────────────────────────

export async function getAllCustomRestaurants() {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(customRestaurants)
    .orderBy(asc(customRestaurants.dayNumber), asc(customRestaurants.createdAt));
}

export async function createCustomRestaurant(data: InsertCustomRestaurant) {
  const db = await getDb();
  if (!db) throw new Error("DB not available");
  const [result] = await db.insert(customRestaurants).values(data);
  return result;
}

export async function deleteCustomRestaurant(id: number) {
  const db = await getDb();
  if (!db) throw new Error("DB not available");
  await db.delete(customRestaurants).where(eq(customRestaurants.id, id));
}

// ── Day Notes ──────────────────────────────────────────────────────────────

export async function getDayNotes(dayNumber: number) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(dayNotes)
    .where(eq(dayNotes.dayNumber, dayNumber))
    .orderBy(asc(dayNotes.createdAt));
}

export async function getAllDayNotes() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(dayNotes).orderBy(asc(dayNotes.dayNumber), asc(dayNotes.createdAt));
}

export async function createDayNote(data: InsertDayNote) {
  const db = await getDb();
  if (!db) throw new Error("DB not available");
  const [result] = await db.insert(dayNotes).values(data);
  return result;
}

export async function deleteDayNote(id: number) {
  const db = await getDb();
  if (!db) throw new Error("DB not available");
  await db.delete(dayNotes).where(eq(dayNotes.id, id));
}

// ── Votes ──────────────────────────────────────────────────────────────────

export async function getAllVotes() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(votes).orderBy(asc(votes.createdAt));
}

export async function getVotesForAttraction(attractionId: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(votes).where(eq(votes.attractionId, attractionId));
}

export async function addVote(data: InsertVote) {
  const db = await getDb();
  if (!db) throw new Error("DB not available");
  // Remove existing vote from same person on same attraction before inserting
  await db
    .delete(votes)
    .where(and(eq(votes.attractionId, data.attractionId!), eq(votes.voterName, data.voterName)));
  const [result] = await db.insert(votes).values(data);
  return result;
}

export async function removeVote(attractionId: string, voterName: string) {
  const db = await getDb();
  if (!db) throw new Error("DB not available");
  await db
    .delete(votes)
    .where(and(eq(votes.attractionId, attractionId), eq(votes.voterName, voterName)));
}
