import { describe, expect, it } from "vitest";
import { addMessage, mergeMessages } from "./grouping";

const msg = (id: string, createdAt: string, deleted = false) => ({ id, createdAt, deleted });

describe("mergeMessages", () => {
  it("fills the gap between the history page and the realtime join, oldest first", () => {
    const shown = [msg("a", "2026-09-29T10:00:00Z"), msg("c", "2026-09-29T10:02:00Z")];
    const page = [msg("c", "2026-09-29T10:02:00Z"), msg("b", "2026-09-29T10:01:00Z")];
    expect(mergeMessages(shown, page).map((m) => m.id)).toEqual(["a", "b", "c"]);
  });

  it("prefers the fresh copy (e.g. a deletion)", () => {
    const merged = mergeMessages([msg("a", "2026-09-29T10:00:00Z")], [msg("a", "2026-09-29T10:00:00Z", true)]);
    expect(merged).toHaveLength(1);
    expect(merged[0]!.deleted).toBe(true);
  });
});

describe("addMessage", () => {
  const broadcast: { id: string; deleted: boolean; mine?: boolean } = { id: "a", deleted: false };
  const own = { ...broadcast, mine: true };

  it("recognises the sender's message when the broadcast arrives before the response", () => {
    expect(addMessage(addMessage([], broadcast), own)).toEqual([own]);
  });

  it("keeps the sender's copy when the broadcast arrives after the response", () => {
    expect(addMessage(addMessage([], own), broadcast)).toEqual([own]);
  });

  it("does not bring back a message deleted before the response arrived", () => {
    expect(addMessage([{ ...broadcast, deleted: true }], own)).toEqual([{ ...own, deleted: true }]);
  });

  it("returns the same list for a repeated broadcast", () => {
    const shown = [broadcast];
    expect(addMessage(shown, { ...broadcast })).toBe(shown);
  });
});
