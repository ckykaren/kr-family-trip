import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => {} } as unknown as TrpcContext["res"],
  };
}

describe("itinerary router", () => {
  it("getUserContent returns arrays", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const result = await caller.itinerary.getUserContent();
    expect(Array.isArray(result.attractions)).toBe(true);
    expect(Array.isArray(result.restaurants)).toBe(true);
    expect(Array.isArray(result.notes)).toBe(true);
  });

  it("addAttraction and deleteAttraction roundtrip", async () => {
    const caller = appRouter.createCaller(createPublicContext());

    // Add
    const addResult = await caller.itinerary.addAttraction({
      dayNumber: 1,
      nameCn: "測試景點",
      name: "Test Spot",
      time: "14:00",
      duration: "1小時",
      description: "測試用",
      mapUrl: "",
      tags: ["長者友善"],
      icon: "🧪",
      addedBy: "Vitest",
    });
    expect(addResult.success).toBe(true);

    // Verify it appears
    const content = await caller.itinerary.getUserContent();
    const added = content.attractions.find((a) => a.nameCn === "測試景點" && a.addedBy === "Vitest");
    expect(added).toBeDefined();

    // Delete
    const deleteResult = await caller.itinerary.deleteAttraction({ id: added!.id });
    expect(deleteResult.success).toBe(true);

    // Verify removed
    const content2 = await caller.itinerary.getUserContent();
    const stillThere = content2.attractions.find((a) => a.id === added!.id);
    expect(stillThere).toBeUndefined();
  });

  it("addRestaurant and deleteRestaurant roundtrip", async () => {
    const caller = appRouter.createCaller(createPublicContext());

    const addResult = await caller.itinerary.addRestaurant({
      dayNumber: 2,
      nameCn: "測試餐廳",
      name: "Test Restaurant",
      type: "韓式烤肉",
      priceRange: "₩30,000/人",
      note: "測試備注",
      mapUrl: "",
      addedBy: "Vitest",
    });
    expect(addResult.success).toBe(true);

    const content = await caller.itinerary.getUserContent();
    const added = content.restaurants.find((r) => r.nameCn === "測試餐廳" && r.addedBy === "Vitest");
    expect(added).toBeDefined();

    const deleteResult = await caller.itinerary.deleteRestaurant({ id: added!.id });
    expect(deleteResult.success).toBe(true);

    const content2 = await caller.itinerary.getUserContent();
    expect(content2.restaurants.find((r) => r.id === added!.id)).toBeUndefined();
  });

  it("vote and unvote roundtrip", async () => {
    const caller = appRouter.createCaller(createPublicContext());

    // Cast a thumbs-up vote
    const voteResult = await caller.itinerary.vote({
      attractionId: "gyeongbokgung",
      voteType: "up",
      voterName: "Vitest",
    });
    expect(voteResult.success).toBe(true);

    // Verify vote appears
    const votes = await caller.itinerary.getVotes();
    const myVote = votes.find((v) => v.attractionId === "gyeongbokgung" && v.voterName === "Vitest");
    expect(myVote).toBeDefined();
    expect(myVote?.voteType).toBe("up");

    // Change vote to thumbs-down (should replace)
    await caller.itinerary.vote({
      attractionId: "gyeongbokgung",
      voteType: "down",
      voterName: "Vitest",
    });
    const votes2 = await caller.itinerary.getVotes();
    const myVote2 = votes2.find((v) => v.attractionId === "gyeongbokgung" && v.voterName === "Vitest");
    expect(myVote2?.voteType).toBe("down");

    // Unvote
    const unvoteResult = await caller.itinerary.unvote({
      attractionId: "gyeongbokgung",
      voterName: "Vitest",
    });
    expect(unvoteResult.success).toBe(true);

    // Verify removed
    const votes3 = await caller.itinerary.getVotes();
    const gone = votes3.find((v) => v.attractionId === "gyeongbokgung" && v.voterName === "Vitest");
    expect(gone).toBeUndefined();
  });

  it("addNote and deleteNote roundtrip", async () => {
    const caller = appRouter.createCaller(createPublicContext());

    const addResult = await caller.itinerary.addNote({
      dayNumber: 3,
      note: "記得帶雨傘！",
      addedBy: "Vitest",
    });
    expect(addResult.success).toBe(true);

    const content = await caller.itinerary.getUserContent();
    const added = content.notes.find((n) => n.note === "記得帶雨傘！" && n.addedBy === "Vitest");
    expect(added).toBeDefined();

    const deleteResult = await caller.itinerary.deleteNote({ id: added!.id });
    expect(deleteResult.success).toBe(true);

    const content2 = await caller.itinerary.getUserContent();
    expect(content2.notes.find((n) => n.id === added!.id)).toBeUndefined();
  });
});
