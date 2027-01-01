/** Number of microseconds in one attosecond. */
export const MICROSECONDS_IN_ATTOSECOND = 1e-12;
/** Number of microseconds in one femtosecond. */
export const MICROSECONDS_IN_FEMTOSECOND = 1e-9;
/** Number of microseconds in one picosecond. */
export const MICROSECONDS_IN_PICOSECOND = 0.000001;
/** Number of microseconds in one nanosecond. */
export const MICROSECONDS_IN_NANOSECOND = 0.001;
/** Number of microseconds in one millisecond. */
export const MICROSECONDS_IN_MILLISECOND = 1000;
/** Number of microseconds in one second. */
export const MICROSECONDS_IN_SECOND = 1_000_000;
/** Number of microseconds in one minute. */
export const MICROSECONDS_IN_MINUTE = 60_000_000;
/** Number of microseconds in one hour. */
export const MICROSECONDS_IN_HOUR = 3_600_000_000;
/** Number of microseconds in one day (24 hours). */
export const MICROSECONDS_IN_DAY = 86_400_000_000;
/** Number of microseconds in one week (7 days). */
export const MICROSECONDS_IN_WEEK = 604_800_000_000;
/** Number of microseconds in one fortnight (14 days). */
export const MICROSECONDS_IN_FORTNIGHT = 1_209_600_000_000;
/** Number of microseconds in one month (1/12 of a 365-day year). */
export const MICROSECONDS_IN_MONTH = 2_628_000_000_000;
/** Number of microseconds in one quarter (1/4 of a 365-day year). */
export const MICROSECONDS_IN_QUARTER = 7_884_000_000_000;
/** Number of microseconds in one year (365 days). */
export const MICROSECONDS_IN_YEAR = 31_536_000_000_000;
/** Number of microseconds in one leap year (366 days). */
export const MICROSECONDS_IN_LEAP_YEAR = 31_622_400_000_000;
/** Number of microseconds in one decade (10 fixed years). */
export const MICROSECONDS_IN_DECADE = 315_360_000_000_000;
/** Number of microseconds in one century (100 fixed years). */
export const MICROSECONDS_IN_CENTURY = 3_153_600_000_000_000;
/** Number of microseconds in one millennium (1,000 fixed years). */
export const MICROSECONDS_IN_MILLENNIUM = 3.1536e16;

/**
 * Fixed durations expressed in microseconds.
 *
 * @example
 * ```ts
 * import { Microseconds } from "magic-numbers/time/microseconds";
 *
 * const factor = Microseconds.SECOND; // 1_000_000
 * ```
 */
export enum Microseconds {
  /** One attosecond. */
  ATTOSECOND = MICROSECONDS_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = MICROSECONDS_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = MICROSECONDS_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = MICROSECONDS_IN_NANOSECOND,
  /** One millisecond. */
  MILLISECOND = MICROSECONDS_IN_MILLISECOND,
  /** One second. */
  SECOND = MICROSECONDS_IN_SECOND,
  /** One minute. */
  MINUTE = MICROSECONDS_IN_MINUTE,
  /** One hour. */
  HOUR = MICROSECONDS_IN_HOUR,
  /** One day (24 hours). */
  DAY = MICROSECONDS_IN_DAY,
  /** One week (7 days). */
  WEEK = MICROSECONDS_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = MICROSECONDS_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = MICROSECONDS_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = MICROSECONDS_IN_QUARTER,
  /** One year (365 days). */
  YEAR = MICROSECONDS_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = MICROSECONDS_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = MICROSECONDS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = MICROSECONDS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = MICROSECONDS_IN_MILLENNIUM,
}
