/** Number of fortnights in one attosecond. */
export const FORTNIGHTS_IN_ATTOSECOND = 8.267195767195767e-25;
/** Number of fortnights in one femtosecond. */
export const FORTNIGHTS_IN_FEMTOSECOND = 8.2671957671957675e-22;
/** Number of fortnights in one picosecond. */
export const FORTNIGHTS_IN_PICOSECOND = 8.267195767195767e-19;
/** Number of fortnights in one nanosecond. */
export const FORTNIGHTS_IN_NANOSECOND = 8.267195767195767e-16;
/** Number of fortnights in one microsecond. */
export const FORTNIGHTS_IN_MICROSECOND = 8.267195767195767e-13;
/** Number of fortnights in one millisecond. */
export const FORTNIGHTS_IN_MILLISECOND = 8.267195767195767e-10;
/** Number of fortnights in one second. */
export const FORTNIGHTS_IN_SECOND = 8.267195767195768e-7;
/** Number of fortnights in one minute. */
export const FORTNIGHTS_IN_MINUTE = 0.0000496031746031746;
/** Number of fortnights in one hour. */
export const FORTNIGHTS_IN_HOUR = 0.002976190476190476;
/** Number of fortnights in one day (24 hours). */
export const FORTNIGHTS_IN_DAY = 0.07142857142857142;
/** Number of fortnights in one week (7 days). */
export const FORTNIGHTS_IN_WEEK = 0.5;
/** Number of fortnights in one month (1/12 of a 365-day year). */
export const FORTNIGHTS_IN_MONTH = 2.1726190476190474;
/** Number of fortnights in one quarter (1/4 of a 365-day year). */
export const FORTNIGHTS_IN_QUARTER = 6.517857142857143;
/** Number of fortnights in one year (365 days). */
export const FORTNIGHTS_IN_YEAR = 26.071428571428573;
/** Number of fortnights in one leap year (366 days). */
export const FORTNIGHTS_IN_LEAP_YEAR = 26.142857142857142;
/** Number of fortnights in one decade (10 fixed years). */
export const FORTNIGHTS_IN_DECADE = 260.7142857142857;
/** Number of fortnights in one century (100 fixed years). */
export const FORTNIGHTS_IN_CENTURY = 2607.1428571428573;
/** Number of fortnights in one millennium (1,000 fixed years). */
export const FORTNIGHTS_IN_MILLENNIUM = 26_071.428571428572;

/**
 * Fixed durations expressed in fortnights. One fortnight is 14 days.
 *
 * @example
 * ```ts
 * import { Fortnights } from "magic-numbers/time/fortnights";
 *
 * const factor = Fortnights.SECOND; // 8.267195767195768e-7
 * ```
 */
export enum Fortnights {
  /** One attosecond. */
  ATTOSECOND = FORTNIGHTS_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = FORTNIGHTS_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = FORTNIGHTS_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = FORTNIGHTS_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = FORTNIGHTS_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = FORTNIGHTS_IN_MILLISECOND,
  /** One second. */
  SECOND = FORTNIGHTS_IN_SECOND,
  /** One minute. */
  MINUTE = FORTNIGHTS_IN_MINUTE,
  /** One hour. */
  HOUR = FORTNIGHTS_IN_HOUR,
  /** One day (24 hours). */
  DAY = FORTNIGHTS_IN_DAY,
  /** One week (7 days). */
  WEEK = FORTNIGHTS_IN_WEEK,
  /** One month (1/12 of a 365-day year). */
  MONTH = FORTNIGHTS_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = FORTNIGHTS_IN_QUARTER,
  /** One year (365 days). */
  YEAR = FORTNIGHTS_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = FORTNIGHTS_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = FORTNIGHTS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = FORTNIGHTS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = FORTNIGHTS_IN_MILLENNIUM,
}
