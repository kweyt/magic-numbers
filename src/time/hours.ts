/** Number of hours in one attosecond. */
export const HOURS_IN_ATTOSECOND = 2.777777777777778e-22;
/** Number of hours in one femtosecond. */
export const HOURS_IN_FEMTOSECOND = 2.777777777777778e-19;
/** Number of hours in one picosecond. */
export const HOURS_IN_PICOSECOND = 2.777777777777778e-16;
/** Number of hours in one nanosecond. */
export const HOURS_IN_NANOSECOND = 2.777777777777778e-13;
/** Number of hours in one microsecond. */
export const HOURS_IN_MICROSECOND = 2.7777777777777777e-10;
/** Number of hours in one millisecond. */
export const HOURS_IN_MILLISECOND = 2.7777777777777776e-7;
/** Number of hours in one second. */
export const HOURS_IN_SECOND = 0.0002777777777777778;
/** Number of hours in one minute. */
export const HOURS_IN_MINUTE = 0.016666666666666666;
/** Number of hours in one day (24 hours). */
export const HOURS_IN_DAY = 24;
/** Number of hours in one week (7 days). */
export const HOURS_IN_WEEK = 168;
/** Number of hours in one fortnight (14 days). */
export const HOURS_IN_FORTNIGHT = 336;
/** Number of hours in one month (1/12 of a 365-day year). */
export const HOURS_IN_MONTH = 730;
/** Number of hours in one quarter (1/4 of a 365-day year). */
export const HOURS_IN_QUARTER = 2190;
/** Number of hours in one year (365 days). */
export const HOURS_IN_YEAR = 8760;
/** Number of hours in one leap year (366 days). */
export const HOURS_IN_LEAP_YEAR = 8784;
/** Number of hours in one decade (10 fixed years). */
export const HOURS_IN_DECADE = 87_600;
/** Number of hours in one century (100 fixed years). */
export const HOURS_IN_CENTURY = 876_000;
/** Number of hours in one millennium (1,000 fixed years). */
export const HOURS_IN_MILLENNIUM = 8_760_000;

/**
 * Fixed durations expressed in hours.
 *
 * @example
 * ```ts
 * import { Hours } from "magic-numbers/time/hours";
 *
 * const factor = Hours.SECOND; // 0.0002777777777777778
 * ```
 */
export enum Hours {
  /** One attosecond. */
  ATTOSECOND = HOURS_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = HOURS_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = HOURS_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = HOURS_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = HOURS_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = HOURS_IN_MILLISECOND,
  /** One second. */
  SECOND = HOURS_IN_SECOND,
  /** One minute. */
  MINUTE = HOURS_IN_MINUTE,
  /** One day (24 hours). */
  DAY = HOURS_IN_DAY,
  /** One week (7 days). */
  WEEK = HOURS_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = HOURS_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = HOURS_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = HOURS_IN_QUARTER,
  /** One year (365 days). */
  YEAR = HOURS_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = HOURS_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = HOURS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = HOURS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = HOURS_IN_MILLENNIUM,
}
