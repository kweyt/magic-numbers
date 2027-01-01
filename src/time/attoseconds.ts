/** Number of attoseconds in one femtosecond. */
export const ATTOSECONDS_IN_FEMTOSECOND = 1000;
/** Number of attoseconds in one picosecond. */
export const ATTOSECONDS_IN_PICOSECOND = 1_000_000;
/** Number of attoseconds in one nanosecond. */
export const ATTOSECONDS_IN_NANOSECOND = 1_000_000_000;
/** Number of attoseconds in one microsecond. */
export const ATTOSECONDS_IN_MICROSECOND = 1_000_000_000_000;
/** Number of attoseconds in one millisecond. */
export const ATTOSECONDS_IN_MILLISECOND = 1_000_000_000_000_000;
/** Number of attoseconds in one second. */
export const ATTOSECONDS_IN_SECOND = 1e18;
/** Number of attoseconds in one minute. */
export const ATTOSECONDS_IN_MINUTE = 6e19;
/** Number of attoseconds in one hour. */
export const ATTOSECONDS_IN_HOUR = 3.6e21;
/** Number of attoseconds in one day (24 hours). */
export const ATTOSECONDS_IN_DAY = 8.64e22;
/** Number of attoseconds in one week (7 days). */
export const ATTOSECONDS_IN_WEEK = 6.048e23;
/** Number of attoseconds in one fortnight (14 days). */
export const ATTOSECONDS_IN_FORTNIGHT = 1.2096e24;
/** Number of attoseconds in one month (1/12 of a 365-day year). */
export const ATTOSECONDS_IN_MONTH = 2.628e24;
/** Number of attoseconds in one quarter (1/4 of a 365-day year). */
export const ATTOSECONDS_IN_QUARTER = 7.884e24;
/** Number of attoseconds in one year (365 days). */
export const ATTOSECONDS_IN_YEAR = 3.1536e25;
/** Number of attoseconds in one leap year (366 days). */
export const ATTOSECONDS_IN_LEAP_YEAR = 3.16224e25;
/** Number of attoseconds in one decade (10 fixed years). */
export const ATTOSECONDS_IN_DECADE = 3.1536e26;
/** Number of attoseconds in one century (100 fixed years). */
export const ATTOSECONDS_IN_CENTURY = 3.1536e27;
/** Number of attoseconds in one millennium (1,000 fixed years). */
export const ATTOSECONDS_IN_MILLENNIUM = 3.1536e28;

/**
 * Fixed durations expressed in attoseconds.
 *
 * @example
 * ```ts
 * import { Attoseconds } from "magic-numbers/time/attoseconds";
 *
 * const factor = Attoseconds.SECOND; // 1e18
 * ```
 */
export enum Attoseconds {
  /** One femtosecond. */
  FEMTOSECOND = ATTOSECONDS_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = ATTOSECONDS_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = ATTOSECONDS_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = ATTOSECONDS_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = ATTOSECONDS_IN_MILLISECOND,
  /** One second. */
  SECOND = ATTOSECONDS_IN_SECOND,
  /** One minute. */
  MINUTE = ATTOSECONDS_IN_MINUTE,
  /** One hour. */
  HOUR = ATTOSECONDS_IN_HOUR,
  /** One day (24 hours). */
  DAY = ATTOSECONDS_IN_DAY,
  /** One week (7 days). */
  WEEK = ATTOSECONDS_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = ATTOSECONDS_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = ATTOSECONDS_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = ATTOSECONDS_IN_QUARTER,
  /** One year (365 days). */
  YEAR = ATTOSECONDS_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = ATTOSECONDS_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = ATTOSECONDS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = ATTOSECONDS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = ATTOSECONDS_IN_MILLENNIUM,
}
