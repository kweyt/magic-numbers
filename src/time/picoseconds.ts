/** Number of picoseconds in one attosecond. */
export const PICOSECONDS_IN_ATTOSECOND = 0.000001;
/** Number of picoseconds in one femtosecond. */
export const PICOSECONDS_IN_FEMTOSECOND = 0.001;
/** Number of picoseconds in one nanosecond. */
export const PICOSECONDS_IN_NANOSECOND = 1000;
/** Number of picoseconds in one microsecond. */
export const PICOSECONDS_IN_MICROSECOND = 1_000_000;
/** Number of picoseconds in one millisecond. */
export const PICOSECONDS_IN_MILLISECOND = 1_000_000_000;
/** Number of picoseconds in one second. */
export const PICOSECONDS_IN_SECOND = 1_000_000_000_000;
/** Number of picoseconds in one minute. */
export const PICOSECONDS_IN_MINUTE = 60_000_000_000_000;
/** Number of picoseconds in one hour. */
export const PICOSECONDS_IN_HOUR = 3_600_000_000_000_000;
/** Number of picoseconds in one day (24 hours). */
export const PICOSECONDS_IN_DAY = 8.64e16;
/** Number of picoseconds in one week (7 days). */
export const PICOSECONDS_IN_WEEK = 6.048e17;
/** Number of picoseconds in one fortnight (14 days). */
export const PICOSECONDS_IN_FORTNIGHT = 1.2096e18;
/** Number of picoseconds in one month (1/12 of a 365-day year). */
export const PICOSECONDS_IN_MONTH = 2.628e18;
/** Number of picoseconds in one quarter (1/4 of a 365-day year). */
export const PICOSECONDS_IN_QUARTER = 7.884e18;
/** Number of picoseconds in one year (365 days). */
export const PICOSECONDS_IN_YEAR = 3.1536e19;
/** Number of picoseconds in one leap year (366 days). */
export const PICOSECONDS_IN_LEAP_YEAR = 3.16224e19;
/** Number of picoseconds in one decade (10 fixed years). */
export const PICOSECONDS_IN_DECADE = 3.1536e20;
/** Number of picoseconds in one century (100 fixed years). */
export const PICOSECONDS_IN_CENTURY = 3.1536e21;
/** Number of picoseconds in one millennium (1,000 fixed years). */
export const PICOSECONDS_IN_MILLENNIUM = 3.1536e22;

/**
 * Fixed durations expressed in picoseconds.
 *
 * @example
 * ```ts
 * import { Picoseconds } from "magic-numbers/time/picoseconds";
 *
 * const factor = Picoseconds.SECOND; // 1_000_000_000_000
 * ```
 */
export enum Picoseconds {
  /** One attosecond. */
  ATTOSECOND = PICOSECONDS_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = PICOSECONDS_IN_FEMTOSECOND,
  /** One nanosecond. */
  NANOSECOND = PICOSECONDS_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = PICOSECONDS_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = PICOSECONDS_IN_MILLISECOND,
  /** One second. */
  SECOND = PICOSECONDS_IN_SECOND,
  /** One minute. */
  MINUTE = PICOSECONDS_IN_MINUTE,
  /** One hour. */
  HOUR = PICOSECONDS_IN_HOUR,
  /** One day (24 hours). */
  DAY = PICOSECONDS_IN_DAY,
  /** One week (7 days). */
  WEEK = PICOSECONDS_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = PICOSECONDS_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = PICOSECONDS_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = PICOSECONDS_IN_QUARTER,
  /** One year (365 days). */
  YEAR = PICOSECONDS_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = PICOSECONDS_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = PICOSECONDS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = PICOSECONDS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = PICOSECONDS_IN_MILLENNIUM,
}
