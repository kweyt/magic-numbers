/** Number of nanoseconds in one attosecond. */
export const NANOSECONDS_IN_ATTOSECOND = 1e-9;
/** Number of nanoseconds in one femtosecond. */
export const NANOSECONDS_IN_FEMTOSECOND = 0.000001;
/** Number of nanoseconds in one picosecond. */
export const NANOSECONDS_IN_PICOSECOND = 0.001;
/** Number of nanoseconds in one microsecond. */
export const NANOSECONDS_IN_MICROSECOND = 1000;
/** Number of nanoseconds in one millisecond. */
export const NANOSECONDS_IN_MILLISECOND = 1_000_000;
/** Number of nanoseconds in one second. */
export const NANOSECONDS_IN_SECOND = 1_000_000_000;
/** Number of nanoseconds in one minute. */
export const NANOSECONDS_IN_MINUTE = 60_000_000_000;
/** Number of nanoseconds in one hour. */
export const NANOSECONDS_IN_HOUR = 3_600_000_000_000;
/** Number of nanoseconds in one day (24 hours). */
export const NANOSECONDS_IN_DAY = 86_400_000_000_000;
/** Number of nanoseconds in one week (7 days). */
export const NANOSECONDS_IN_WEEK = 604_800_000_000_000;
/** Number of nanoseconds in one fortnight (14 days). */
export const NANOSECONDS_IN_FORTNIGHT = 1_209_600_000_000_000;
/** Number of nanoseconds in one month (1/12 of a 365-day year). */
export const NANOSECONDS_IN_MONTH = 2_628_000_000_000_000;
/** Number of nanoseconds in one quarter (1/4 of a 365-day year). */
export const NANOSECONDS_IN_QUARTER = 7_884_000_000_000_000;
/** Number of nanoseconds in one year (365 days). */
export const NANOSECONDS_IN_YEAR = 3.1536e16;
/** Number of nanoseconds in one leap year (366 days). */
export const NANOSECONDS_IN_LEAP_YEAR = 3.16224e16;
/** Number of nanoseconds in one decade (10 fixed years). */
export const NANOSECONDS_IN_DECADE = 3.1536e17;
/** Number of nanoseconds in one century (100 fixed years). */
export const NANOSECONDS_IN_CENTURY = 3.1536e18;
/** Number of nanoseconds in one millennium (1,000 fixed years). */
export const NANOSECONDS_IN_MILLENNIUM = 3.1536e19;

/**
 * Fixed durations expressed in nanoseconds.
 *
 * @example
 * ```ts
 * import { Nanoseconds } from "magic-numbers/time/nanoseconds";
 *
 * const factor = Nanoseconds.SECOND; // 1_000_000_000
 * ```
 */
export enum Nanoseconds {
  /** One attosecond. */
  ATTOSECOND = NANOSECONDS_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = NANOSECONDS_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = NANOSECONDS_IN_PICOSECOND,
  /** One microsecond. */
  MICROSECOND = NANOSECONDS_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = NANOSECONDS_IN_MILLISECOND,
  /** One second. */
  SECOND = NANOSECONDS_IN_SECOND,
  /** One minute. */
  MINUTE = NANOSECONDS_IN_MINUTE,
  /** One hour. */
  HOUR = NANOSECONDS_IN_HOUR,
  /** One day (24 hours). */
  DAY = NANOSECONDS_IN_DAY,
  /** One week (7 days). */
  WEEK = NANOSECONDS_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = NANOSECONDS_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = NANOSECONDS_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = NANOSECONDS_IN_QUARTER,
  /** One year (365 days). */
  YEAR = NANOSECONDS_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = NANOSECONDS_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = NANOSECONDS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = NANOSECONDS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = NANOSECONDS_IN_MILLENNIUM,
}
