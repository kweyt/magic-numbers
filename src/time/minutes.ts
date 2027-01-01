/** Number of minutes in one attosecond. */
export const MINUTES_IN_ATTOSECOND = 1.6666666666666665e-20;
/** Number of minutes in one femtosecond. */
export const MINUTES_IN_FEMTOSECOND = 1.6666666666666667e-17;
/** Number of minutes in one picosecond. */
export const MINUTES_IN_PICOSECOND = 1.6666666666666667e-14;
/** Number of minutes in one nanosecond. */
export const MINUTES_IN_NANOSECOND = 1.6666666666666667e-11;
/** Number of minutes in one microsecond. */
export const MINUTES_IN_MICROSECOND = 1.6666666666666667e-8;
/** Number of minutes in one millisecond. */
export const MINUTES_IN_MILLISECOND = 0.000016666666666666667;
/** Number of minutes in one second. */
export const MINUTES_IN_SECOND = 0.016666666666666666;
/** Number of minutes in one hour. */
export const MINUTES_IN_HOUR = 60;
/** Number of minutes in one day (24 hours). */
export const MINUTES_IN_DAY = 1440;
/** Number of minutes in one week (7 days). */
export const MINUTES_IN_WEEK = 10_080;
/** Number of minutes in one fortnight (14 days). */
export const MINUTES_IN_FORTNIGHT = 20_160;
/** Number of minutes in one month (1/12 of a 365-day year). */
export const MINUTES_IN_MONTH = 43_800;
/** Number of minutes in one quarter (1/4 of a 365-day year). */
export const MINUTES_IN_QUARTER = 131_400;
/** Number of minutes in one year (365 days). */
export const MINUTES_IN_YEAR = 525_600;
/** Number of minutes in one leap year (366 days). */
export const MINUTES_IN_LEAP_YEAR = 527_040;
/** Number of minutes in one decade (10 fixed years). */
export const MINUTES_IN_DECADE = 5_256_000;
/** Number of minutes in one century (100 fixed years). */
export const MINUTES_IN_CENTURY = 52_560_000;
/** Number of minutes in one millennium (1,000 fixed years). */
export const MINUTES_IN_MILLENNIUM = 525_600_000;

/**
 * Fixed durations expressed in minutes.
 *
 * @example
 * ```ts
 * import { Minutes } from "magic-numbers/time/minutes";
 *
 * const factor = Minutes.SECOND; // 0.016666666666666666
 * ```
 */
export enum Minutes {
  /** One attosecond. */
  ATTOSECOND = MINUTES_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = MINUTES_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = MINUTES_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = MINUTES_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = MINUTES_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = MINUTES_IN_MILLISECOND,
  /** One second. */
  SECOND = MINUTES_IN_SECOND,
  /** One hour. */
  HOUR = MINUTES_IN_HOUR,
  /** One day (24 hours). */
  DAY = MINUTES_IN_DAY,
  /** One week (7 days). */
  WEEK = MINUTES_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = MINUTES_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = MINUTES_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = MINUTES_IN_QUARTER,
  /** One year (365 days). */
  YEAR = MINUTES_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = MINUTES_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = MINUTES_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = MINUTES_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = MINUTES_IN_MILLENNIUM,
}
