import { describe, expect, it } from "vitest";
import { buildForecastGrid, type ForecastCheckIn, type ForecastObservation } from "./forecast-grid.js";

const TZ = "America/Argentina/Buenos_Aires";
// ART = UTC-3. Both are Mondays.
const MONDAYS = ["2026-10-12", "2026-10-19"];
const SEATS = Array.from({ length: 10 }, (_, i) => `s${i}`);
const at = (day: string, hhmm: string) => new Date(`${day}T${hhmm}:00-03:00`);

const obs = (day: string, seat: number, status: ForecastObservation["status"], from = "10:00", to = "12:00", userId = "u1"): ForecastObservation => ({
  seatId: `s${seat}`, userId, status, weight: 1, observedAt: at(day, from), expiresAt: at(day, to),
});
const checkIn = (day: string, seat: number, from = "10:00", to = "11:00"): ForecastCheckIn => ({ seatId: `s${seat}`, startedAt: at(day, from), endAt: at(day, to) });
const build = (checkIns: ForecastCheckIn[], observations: ForecastObservation[], days = MONDAYS, seats = SEATS) => buildForecastGrid(checkIns, observations, seats, days, TZ);

describe("buildForecastGrid", () => {
  it("is the share of taken seats among those with a known state", () => {
    const observations = MONDAYS.flatMap((d) => [obs(d, 0, "OCCUPIED"), obs(d, 1, "SAVED"), obs(d, 2, "OCCUPIED"), obs(d, 3, "FREE")]);
    const { grid, sampleDays } = build([], observations);
    expect(sampleDays).toBe(2);
    expect(grid[0]![3]).toBe(0.75);
    expect(grid[0]![4]).toBe(0.75);
    expect(grid[0]![5]).toBeNull(); // reports expired at 12:00: no data, not "empty"
    expect(grid[0]).toHaveLength(17);
    expect(grid[1]!.every((v) => v === null)).toBe(true);
  });

  it("reports 0 only when seats were actually seen free", () => {
    expect(build([], MONDAYS.flatMap((d) => [obs(d, 0, "FREE"), obs(d, 1, "FREE")])).grid[0]![3]).toBe(0);
    expect(build([], []).grid.flat().every((v) => v === null)).toBe(true);
  });

  it("lets a check-in override a free report on the same seat", () => {
    const { grid } = build(MONDAYS.map((d) => checkIn(d, 0)), MONDAYS.flatMap((d) => [obs(d, 0, "FREE"), obs(d, 1, "FREE")]));
    expect(grid[0]![3]).toBe(0.5);
    expect(grid[0]![4]).toBe(0); // the check-in ended at 11:00
  });

  it("needs enough known seats in the hour", () => {
    expect(build(MONDAYS.map((d) => checkIn(d, 0)), []).grid[0]![3]).toBeNull(); // 1 of 10 seats
    expect(build(MONDAYS.flatMap((d) => [checkIn(d, 0), checkIn(d, 1)]), []).grid[0]![3]).toBe(1); // 2 of 10
  });

  it("leaves out seats whose reports contradict each other", () => {
    const { grid } = build([], MONDAYS.flatMap((d) => [obs(d, 0, "FREE"), obs(d, 0, "OCCUPIED", "10:05", "12:00", "u2"), obs(d, 1, "OCCUPIED"), obs(d, 2, "FREE")]));
    expect(grid[0]![3]).toBe(0.5);
  });

  it("needs two sampled days and averages only those", () => {
    const first = [obs(MONDAYS[0]!, 0, "OCCUPIED"), obs(MONDAYS[0]!, 1, "OCCUPIED")];
    expect(build([], first).grid[0]![3]).toBeNull();
    const second = [obs(MONDAYS[1]!, 0, "OCCUPIED"), obs(MONDAYS[1]!, 1, "FREE")];
    expect(build([], [...first, ...second], [...MONDAYS, "2026-10-26"]).grid[0]![3]).toBe(0.75);
  });

  it("handles a room without seats", () => {
    expect(build([], [], MONDAYS, []).grid.flat().every((v) => v === null)).toBe(true);
  });
});
