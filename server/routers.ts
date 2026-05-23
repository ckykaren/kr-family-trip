import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import {
  getAllCustomAttractions,
  createCustomAttraction,
  deleteCustomAttraction,
  getAllCustomRestaurants,
  createCustomRestaurant,
  deleteCustomRestaurant,
  getAllDayNotes,
  createDayNote,
  deleteDayNote,
  getAllVotes,
  addVote,
  removeVote,
} from "./db";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ── Itinerary editing ──────────────────────────────────────────────────────────────
  itinerary: router({
    getUserContent: publicProcedure.query(async () => {
      const [attractions, restaurants, notes] = await Promise.all([
        getAllCustomAttractions(),
        getAllCustomRestaurants(),
        getAllDayNotes(),
      ]);
      return { attractions, restaurants, notes };
    }),

    addAttraction: publicProcedure
      .input(z.object({
        dayNumber: z.number().min(1).max(9),
        name: z.string().min(1).max(255),
        nameCn: z.string().min(1).max(255),
        time: z.string().max(50).default(""),
        duration: z.string().max(100).default(""),
        description: z.string().optional(),
        tips: z.string().optional(),
        mapUrl: z.string().max(500).default(""),
        tags: z.array(z.string()).default([]),
        icon: z.string().max(10).default("📍"),
        addedBy: z.string().max(255).default("家族成員"),
      }))
      .mutation(async ({ input, ctx }) => {
        const addedBy = ctx.user?.name ?? input.addedBy;
        await createCustomAttraction({
          dayNumber: input.dayNumber,
          name: input.name,
          nameCn: input.nameCn,
          time: input.time,
          duration: input.duration,
          description: input.description ?? null,
          tips: input.tips ?? null,
          mapUrl: input.mapUrl,
          tags: JSON.stringify(input.tags),
          icon: input.icon,
          sortOrder: 999,
          addedBy,
        });
        return { success: true };
      }),

    deleteAttraction: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteCustomAttraction(input.id);
        return { success: true };
      }),

    addRestaurant: publicProcedure
      .input(z.object({
        dayNumber: z.number().min(1).max(9),
        attractionId: z.string().default(""),
        name: z.string().min(1).max(255),
        nameCn: z.string().min(1).max(255),
        type: z.string().max(100).default(""),
        priceRange: z.string().max(100).default(""),
        note: z.string().optional(),
        mapUrl: z.string().max(500).default(""),
        addedBy: z.string().max(255).default("家族成員"),
      }))
      .mutation(async ({ input, ctx }) => {
        const addedBy = ctx.user?.name ?? input.addedBy;
        await createCustomRestaurant({
          dayNumber: input.dayNumber,
          attractionId: input.attractionId,
          name: input.name,
          nameCn: input.nameCn,
          type: input.type,
          priceRange: input.priceRange,
          note: input.note ?? null,
          mapUrl: input.mapUrl,
          addedBy,
        });
        return { success: true };
      }),

    deleteRestaurant: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteCustomRestaurant(input.id);
        return { success: true };
      }),

    addNote: publicProcedure
      .input(z.object({
        dayNumber: z.number().min(1).max(9),
        note: z.string().min(1),
        addedBy: z.string().max(255).default("家族成員"),
      }))
      .mutation(async ({ input, ctx }) => {
        const addedBy = ctx.user?.name ?? input.addedBy;
        await createDayNote({ dayNumber: input.dayNumber, note: input.note, addedBy });
        return { success: true };
      }),

    deleteNote: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteDayNote(input.id);
        return { success: true };
      }),

    // ── Votes ────────────────────────────────────────────────────────────────
    getVotes: publicProcedure.query(async () => {
      return getAllVotes();
    }),

    vote: publicProcedure
      .input(z.object({
        attractionId: z.string().min(1).max(100),
        voteType: z.enum(["up", "down"]),
        voterName: z.string().min(1).max(255),
      }))
      .mutation(async ({ input }) => {
        await addVote({
          attractionId: input.attractionId,
          voteType: input.voteType,
          voterName: input.voterName,
        });
        return { success: true };
      }),

    unvote: publicProcedure
      .input(z.object({
        attractionId: z.string().min(1).max(100),
        voterName: z.string().min(1).max(255),
      }))
      .mutation(async ({ input }) => {
        await removeVote(input.attractionId, input.voterName);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
