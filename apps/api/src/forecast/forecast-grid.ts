import { fromZonedTime } from "date-fns-tz";
import { FORECAST_END_HOUR, FORECAST_START_HOUR, type ForecastData } from "@sala/contracts";
import { calculateSeatState, type SeatObservationInput } from "../rooms/seat-state-calculator.js";
import { weekdayOf } from "../study-history/streak.js";

export const FORECAST_SLOTS = FORECAST_END_HOUR - FORECAST_START_HOUR + 1;
/** An hour of a day counts as a sample only if at least this share of the seats had a known state. */
export const FORECAST_MIN_KNOWN_SHARE = 0.2;
/** A weekday-hour needs this many sampled days; one busy day is not a habit. */
export const FORECAST_MIN_SAMPLE_DAYS = 2;

export interface ForecastCheckIn {
  seatId: string;
  startedAt: Date;
  endAt: Date;
}

export interface ForecastObservation extends SeatObservationInput {
  seatId: string;
  /** Moved up to the replacement time when a newer report supersedes this one. */
  expiresAt: Date;
}

/** `weekdays` x `FORECAST_SLOTS` grid filled with `null`. */
export function emptyForecastGrid(): (number | null)[][] {
  return Array.from({ length: 7 }, () => Array.from({ length: FORECAST_SLOTS }, () => null as number | null));
}

function groupBySeat<T extends { seatId: string }>(rows: readonly T[]): Map<string, T[]> {
  const bySeat = new Map<string, T[]>();
  for (const row of rows) {
    const list = bySeat.get(row.seatId);
    if (list) list.push(row);
    else bySeat.set(row.seatId, [row]);
  }
  return bySeat;
}

/**
 * Typical occupancy ratio (0..1) per weekday and hour (07..23 local) over the given local days.
 * Each hour is read at its midpoint with the same rules as the live map: ratio = taken seats /
 * seats with a known state. Seats without data are left out instead of counted as free, and a
 * weekday-hour without enough evidence stays null.
 */
export function buildForecastGrid(
  checkIns: readonly ForecastCheckIn[],
  observations: readonly ForecastObservation[],
  seatIds: readonly string[],
  localDays: readonly string[],
  tz: string,
): ForecastData {
  const checkInsBySeat = groupBySeat(checkIns);
  const observationsBySeat = groupBySeat(observations);
  const samples = Array.from({ length: 7 }, () => Array.from({ length: FORECAST_SLOTS }, () => [] as number[]));
  const minKnown = Math.max(1, seatIds.length * FORECAST_MIN_KNOWN_SHARE);

  for (const day of localDays) {
    const weekday = weekdayOf(day);
    for (let slot = 0; slot < FORECAST_SLOTS; slot++) {
      const at = fromZonedTime(`${day}T${String(FORECAST_START_HOUR + slot).padStart(2, "0")}:30:00`, tz).getTime();
      let free = 0;
      let taken = 0;
      for (const seatId of seatIds) {
        const { status } = calculateSeatState({
          hasActiveCheckIn: (checkInsBySeat.get(seatId) ?? []).some((c) => c.startedAt.getTime() <= at && at < c.endAt.getTime()),
          observations: (observationsBySeat.get(seatId) ?? []).filter((o) => o.observedAt.getTime() <= at && at < o.expiresAt.getTime()),
        });
        if (status === "FREE") free += 1;
        else if (status === "OCCUPIED" || status === "SAVED") taken += 1;
      }
      const known = free + taken;
      if (known >= minKnown) samples[weekday]![slot]!.push(taken / known);
    }
  }

  const grid = samples.map((row) =>
    row.map((ratios) => (ratios.length < FORECAST_MIN_SAMPLE_DAYS ? null : Math.round((ratios.reduce((sum, r) => sum + r, 0) / ratios.length) * 100) / 100)),
  );
  return { sampleDays: localDays.length, grid };
}
