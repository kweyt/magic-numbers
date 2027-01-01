/** Number of millennia in one attosecond. */
export const MILLENNIA_IN_ATTOSECOND = 3.170979198376459e-29;
/** Number of millennia in one femtosecond. */
export const MILLENNIA_IN_FEMTOSECOND = 3.1709791983764585e-26;
/** Number of millennia in one picosecond. */
export const MILLENNIA_IN_PICOSECOND = 3.1709791983764586e-23;
/** Number of millennia in one nanosecond. */
export const MILLENNIA_IN_NANOSECOND = 3.1709791983764586e-20;
/** Number of millennia in one microsecond. */
export const MILLENNIA_IN_MICROSECOND = 3.170979198376459e-17;
/** Number of millennia in one millisecond. */
export const MILLENNIA_IN_MILLISECOND = 3.1709791983764584e-14;
/** Number of millennia in one second. */
export const MILLENNIA_IN_SECOND = 3.1709791983764586e-11;
/** Number of millennia in one minute. */
export const MILLENNIA_IN_MINUTE = 1.902587519025875e-9;
/** Number of millennia in one hour. */
export const MILLENNIA_IN_HOUR = 1.1415525114155251e-7;
/** Number of millennia in one day (24 hours). */
export const MILLENNIA_IN_DAY = 0.0000027397260273972604;
/** Number of millennia in one week (7 days). */
export const MILLENNIA_IN_WEEK = 0.000019178082191780822;
/** Number of millennia in one fortnight (14 days). */
export const MILLENNIA_IN_FORTNIGHT = 0.000038356164383561644;
/** Number of millennia in one month (1/12 of a 365-day year). */
export const MILLENNIA_IN_MONTH = 0.00008333333333333333;
/** Number of millennia in one quarter (1/4 of a 365-day year). */
export const MILLENNIA_IN_QUARTER = 0.00025;
/** Number of millennia in one year (365 days). */
export const MILLENNIA_IN_YEAR = 0.001;
/** Number of millennia in one leap year (366 days). */
export const MILLENNIA_IN_LEAP_YEAR = 0.0010027397260273972;
/** Number of millennia in one decade (10 fixed years). */
export const MILLENNIA_IN_DECADE = 0.01;
/** Number of millennia in one century (100 fixed years). */
export const MILLENNIA_IN_CENTURY = 0.1;

/**
 * Fixed durations expressed in millennia. One millennium is 1,000 fixed years.
 *
 * @example
 * ```ts
 * import { Millennia } from "magic-numbers/time/millennia";
 *
 * const factor = Millennia.SECOND; // 3.1709791983764586e-11
 * ```
 */
export enum Millennia {
  /** One attosecond. */
  ATTOSECOND = MILLENNIA_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = MILLENNIA_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = MILLENNIA_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = MILLENNIA_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = MILLENNIA_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = MILLENNIA_IN_MILLISECOND,
  /** One second. */
  SECOND = MILLENNIA_IN_SECOND,
  /** One minute. */
  MINUTE = MILLENNIA_IN_MINUTE,
  /** One hour. */
  HOUR = MILLENNIA_IN_HOUR,
  /** One day (24 hours). */
  DAY = MILLENNIA_IN_DAY,
  /** One week (7 days). */
  WEEK = MILLENNIA_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = MILLENNIA_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = MILLENNIA_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = MILLENNIA_IN_QUARTER,
  /** One year (365 days). */
  YEAR = MILLENNIA_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = MILLENNIA_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = MILLENNIA_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = MILLENNIA_IN_CENTURY,
}
