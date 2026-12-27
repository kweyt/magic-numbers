/**
 * Fixed durations expressed in milliseconds.
 *
 * A day is always 24 hours, even when a daylight saving transition makes
 * the local calendar day shorter or longer.
 *
 * @example
 * ```ts
 * import { Milliseconds } from "magic-numbers/time";
 *
 * const timeout = 5 * Milliseconds.MINUTE; // 300,000 milliseconds
 * ```
 */
export enum Milliseconds {
  /** One second, equal to 1,000 milliseconds. */
  SECOND = 1000,
  /** One minute, equal to 60 seconds. */
  MINUTE = 60_000,
  /** One hour, equal to 60 minutes. */
  HOUR = 3_600_000,
  /** One fixed day, equal to 24 hours. */
  DAY = 86_400_000,
  /** One fixed week, equal to 168 hours. */
  WEEK = 604_800_000,
}

/** One second equals 1,000 milliseconds. */
export const MS_IN_SECOND = Milliseconds.SECOND;
/** One minute equals 60,000 milliseconds. */
export const MS_IN_MINUTE = Milliseconds.MINUTE;
/** One hour equals 3,600,000 milliseconds. */
export const MS_IN_HOUR = Milliseconds.HOUR;
/** One fixed 24-hour day equals 86,400,000 milliseconds. */
export const MS_IN_DAY = Milliseconds.DAY;
/** One fixed seven-day week equals 604,800,000 milliseconds. */
export const MS_IN_WEEK = Milliseconds.WEEK;
