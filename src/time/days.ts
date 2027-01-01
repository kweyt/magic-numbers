/** Number of days in one attosecond. */
export const DAYS_IN_ATTOSECOND = 1.1574074074074074e-23;
/** Number of days in one femtosecond. */
export const DAYS_IN_FEMTOSECOND = 1.1574074074074075e-20;
/** Number of days in one picosecond. */
export const DAYS_IN_PICOSECOND = 1.1574074074074074e-17;
/** Number of days in one nanosecond. */
export const DAYS_IN_NANOSECOND = 1.1574074074074074e-14;
/** Number of days in one microsecond. */
export const DAYS_IN_MICROSECOND = 1.1574074074074074e-11;
/** Number of days in one millisecond. */
export const DAYS_IN_MILLISECOND = 1.1574074074074074e-8;
/** Number of days in one second. */
export const DAYS_IN_SECOND = 0.000011574074074074073;
/** Number of days in one minute. */
export const DAYS_IN_MINUTE = 0.0006944444444444445;
/** Number of days in one hour. */
export const DAYS_IN_HOUR = 0.041666666666666664;
/** Number of days in one week (7 days). */
export const DAYS_IN_WEEK = 7;
/** Number of days in one fortnight (14 days). */
export const DAYS_IN_FORTNIGHT = 14;
/** Number of days in one month (1/12 of a 365-day year). */
export const DAYS_IN_MONTH = 30.416666666666668;
/** Number of days in one quarter (1/4 of a 365-day year). */
export const DAYS_IN_QUARTER = 91.25;
/** Number of days in one year (365 days). */
export const DAYS_IN_YEAR = 365;
/** Number of days in one leap year (366 days). */
export const DAYS_IN_LEAP_YEAR = 366;
/** Number of days in one decade (10 fixed years). */
export const DAYS_IN_DECADE = 3650;
/** Number of days in one century (100 fixed years). */
export const DAYS_IN_CENTURY = 36_500;
/** Number of days in one millennium (1,000 fixed years). */
export const DAYS_IN_MILLENNIUM = 365_000;

/**
 * Fixed durations expressed in days. One day is 24 hours.
 *
 * @example
 * ```ts
 * import { Days } from "magic-numbers/time/days";
 *
 * const factor = Days.SECOND; // 0.000011574074074074073
 * ```
 */
export enum Days {
  /** One attosecond. */
  ATTOSECOND = DAYS_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = DAYS_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = DAYS_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = DAYS_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = DAYS_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = DAYS_IN_MILLISECOND,
  /** One second. */
  SECOND = DAYS_IN_SECOND,
  /** One minute. */
  MINUTE = DAYS_IN_MINUTE,
  /** One hour. */
  HOUR = DAYS_IN_HOUR,
  /** One week (7 days). */
  WEEK = DAYS_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = DAYS_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = DAYS_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = DAYS_IN_QUARTER,
  /** One year (365 days). */
  YEAR = DAYS_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = DAYS_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = DAYS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = DAYS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = DAYS_IN_MILLENNIUM,
}
