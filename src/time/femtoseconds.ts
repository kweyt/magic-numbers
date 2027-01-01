/** Number of femtoseconds in one attosecond. */
export const FEMTOSECONDS_IN_ATTOSECOND = 0.001;
/** Number of femtoseconds in one picosecond. */
export const FEMTOSECONDS_IN_PICOSECOND = 1000;
/** Number of femtoseconds in one nanosecond. */
export const FEMTOSECONDS_IN_NANOSECOND = 1_000_000;
/** Number of femtoseconds in one microsecond. */
export const FEMTOSECONDS_IN_MICROSECOND = 1_000_000_000;
/** Number of femtoseconds in one millisecond. */
export const FEMTOSECONDS_IN_MILLISECOND = 1_000_000_000_000;
/** Number of femtoseconds in one second. */
export const FEMTOSECONDS_IN_SECOND = 1_000_000_000_000_000;
/** Number of femtoseconds in one minute. */
export const FEMTOSECONDS_IN_MINUTE = 6e16;
/** Number of femtoseconds in one hour. */
export const FEMTOSECONDS_IN_HOUR = 3.6e18;
/** Number of femtoseconds in one day (24 hours). */
export const FEMTOSECONDS_IN_DAY = 8.64e19;
/** Number of femtoseconds in one week (7 days). */
export const FEMTOSECONDS_IN_WEEK = 6.048e20;
/** Number of femtoseconds in one fortnight (14 days). */
export const FEMTOSECONDS_IN_FORTNIGHT = 1.2096e21;
/** Number of femtoseconds in one month (1/12 of a 365-day year). */
export const FEMTOSECONDS_IN_MONTH = 2.628e21;
/** Number of femtoseconds in one quarter (1/4 of a 365-day year). */
export const FEMTOSECONDS_IN_QUARTER = 7.884e21;
/** Number of femtoseconds in one year (365 days). */
export const FEMTOSECONDS_IN_YEAR = 3.1536e22;
/** Number of femtoseconds in one leap year (366 days). */
export const FEMTOSECONDS_IN_LEAP_YEAR = 3.16224e22;
/** Number of femtoseconds in one decade (10 fixed years). */
export const FEMTOSECONDS_IN_DECADE = 3.1536e23;
/** Number of femtoseconds in one century (100 fixed years). */
export const FEMTOSECONDS_IN_CENTURY = 3.1536e24;
/** Number of femtoseconds in one millennium (1,000 fixed years). */
export const FEMTOSECONDS_IN_MILLENNIUM = 3.1536e25;

/**
 * Fixed durations expressed in femtoseconds.
 *
 * @example
 * ```ts
 * import { Femtoseconds } from "magic-numbers/time/femtoseconds";
 *
 * const factor = Femtoseconds.SECOND; // 1_000_000_000_000_000
 * ```
 */
export enum Femtoseconds {
  /** One attosecond. */
  ATTOSECOND = FEMTOSECONDS_IN_ATTOSECOND,
  /** One picosecond. */
  PICOSECOND = FEMTOSECONDS_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = FEMTOSECONDS_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = FEMTOSECONDS_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = FEMTOSECONDS_IN_MILLISECOND,
  /** One second. */
  SECOND = FEMTOSECONDS_IN_SECOND,
  /** One minute. */
  MINUTE = FEMTOSECONDS_IN_MINUTE,
  /** One hour. */
  HOUR = FEMTOSECONDS_IN_HOUR,
  /** One day (24 hours). */
  DAY = FEMTOSECONDS_IN_DAY,
  /** One week (7 days). */
  WEEK = FEMTOSECONDS_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = FEMTOSECONDS_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = FEMTOSECONDS_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = FEMTOSECONDS_IN_QUARTER,
  /** One year (365 days). */
  YEAR = FEMTOSECONDS_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = FEMTOSECONDS_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = FEMTOSECONDS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = FEMTOSECONDS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = FEMTOSECONDS_IN_MILLENNIUM,
}
