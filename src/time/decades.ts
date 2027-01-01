/** Number of decades in one attosecond. */
export const DECADES_IN_ATTOSECOND = 3.1709791983764587e-27;
/** Number of decades in one femtosecond. */
export const DECADES_IN_FEMTOSECOND = 3.1709791983764585e-24;
/** Number of decades in one picosecond. */
export const DECADES_IN_PICOSECOND = 3.1709791983764588e-21;
/** Number of decades in one nanosecond. */
export const DECADES_IN_NANOSECOND = 3.1709791983764586e-18;
/** Number of decades in one microsecond. */
export const DECADES_IN_MICROSECOND = 3.1709791983764586e-15;
/** Number of decades in one millisecond. */
export const DECADES_IN_MILLISECOND = 3.1709791983764588e-12;
/** Number of decades in one second. */
export const DECADES_IN_SECOND = 3.1709791983764586e-9;
/** Number of decades in one minute. */
export const DECADES_IN_MINUTE = 1.9025875190258752e-7;
/** Number of decades in one hour. */
export const DECADES_IN_HOUR = 0.000011415525114155251;
/** Number of decades in one day (24 hours). */
export const DECADES_IN_DAY = 0.000273972602739726;
/** Number of decades in one week (7 days). */
export const DECADES_IN_WEEK = 0.0019178082191780822;
/** Number of decades in one fortnight (14 days). */
export const DECADES_IN_FORTNIGHT = 0.0038356164383561643;
/** Number of decades in one month (1/12 of a 365-day year). */
export const DECADES_IN_MONTH = 0.008333333333333333;
/** Number of decades in one quarter (1/4 of a 365-day year). */
export const DECADES_IN_QUARTER = 0.025;
/** Number of decades in one year (365 days). */
export const DECADES_IN_YEAR = 0.1;
/** Number of decades in one leap year (366 days). */
export const DECADES_IN_LEAP_YEAR = 0.10027397260273972;
/** Number of decades in one century (100 fixed years). */
export const DECADES_IN_CENTURY = 10;
/** Number of decades in one millennium (1,000 fixed years). */
export const DECADES_IN_MILLENNIUM = 100;

/**
 * Fixed durations expressed in decades. One decade is 10 fixed years.
 *
 * @example
 * ```ts
 * import { Decades } from "magic-numbers/time/decades";
 *
 * const factor = Decades.SECOND; // 3.1709791983764586e-9
 * ```
 */
export enum Decades {
  /** One attosecond. */
  ATTOSECOND = DECADES_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = DECADES_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = DECADES_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = DECADES_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = DECADES_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = DECADES_IN_MILLISECOND,
  /** One second. */
  SECOND = DECADES_IN_SECOND,
  /** One minute. */
  MINUTE = DECADES_IN_MINUTE,
  /** One hour. */
  HOUR = DECADES_IN_HOUR,
  /** One day (24 hours). */
  DAY = DECADES_IN_DAY,
  /** One week (7 days). */
  WEEK = DECADES_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = DECADES_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = DECADES_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = DECADES_IN_QUARTER,
  /** One year (365 days). */
  YEAR = DECADES_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = DECADES_IN_LEAP_YEAR,
  /** One century (100 fixed years). */
  CENTURY = DECADES_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = DECADES_IN_MILLENNIUM,
}
