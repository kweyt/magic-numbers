/** Number of seconds in one attosecond. */
export const SECONDS_IN_ATTOSECOND = 1e-18;
/** Number of seconds in one femtosecond. */
export const SECONDS_IN_FEMTOSECOND = 1e-15;
/** Number of seconds in one picosecond. */
export const SECONDS_IN_PICOSECOND = 1e-12;
/** Number of seconds in one nanosecond. */
export const SECONDS_IN_NANOSECOND = 1e-9;
/** Number of seconds in one microsecond. */
export const SECONDS_IN_MICROSECOND = 0.000001;
/** Number of seconds in one millisecond. */
export const SECONDS_IN_MILLISECOND = 0.001;
/** Number of seconds in one minute. */
export const SECONDS_IN_MINUTE = 60;
/** Number of seconds in one hour. */
export const SECONDS_IN_HOUR = 3600;
/** Number of seconds in one day (24 hours). */
export const SECONDS_IN_DAY = 86_400;
/** Number of seconds in one week (7 days). */
export const SECONDS_IN_WEEK = 604_800;
/** Number of seconds in one fortnight (14 days). */
export const SECONDS_IN_FORTNIGHT = 1_209_600;
/** Number of seconds in one month (1/12 of a 365-day year). */
export const SECONDS_IN_MONTH = 2_628_000;
/** Number of seconds in one quarter (1/4 of a 365-day year). */
export const SECONDS_IN_QUARTER = 7_884_000;
/** Number of seconds in one year (365 days). */
export const SECONDS_IN_YEAR = 31_536_000;
/** Number of seconds in one leap year (366 days). */
export const SECONDS_IN_LEAP_YEAR = 31_622_400;
/** Number of seconds in one decade (10 fixed years). */
export const SECONDS_IN_DECADE = 315_360_000;
/** Number of seconds in one century (100 fixed years). */
export const SECONDS_IN_CENTURY = 3_153_600_000;
/** Number of seconds in one millennium (1,000 fixed years). */
export const SECONDS_IN_MILLENNIUM = 31_536_000_000;

/**
 * Fixed durations expressed in seconds.
 *
 * @example
 * ```ts
 * import { Seconds } from "magic-numbers/time/seconds";
 *
 * const factor = Seconds.MINUTE; // 60
 * ```
 */
export enum Seconds {
  /** One attosecond. */
  ATTOSECOND = SECONDS_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = SECONDS_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = SECONDS_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = SECONDS_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = SECONDS_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = SECONDS_IN_MILLISECOND,
  /** One minute. */
  MINUTE = SECONDS_IN_MINUTE,
  /** One hour. */
  HOUR = SECONDS_IN_HOUR,
  /** One day (24 hours). */
  DAY = SECONDS_IN_DAY,
  /** One week (7 days). */
  WEEK = SECONDS_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = SECONDS_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = SECONDS_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = SECONDS_IN_QUARTER,
  /** One year (365 days). */
  YEAR = SECONDS_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = SECONDS_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = SECONDS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = SECONDS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = SECONDS_IN_MILLENNIUM,
}
