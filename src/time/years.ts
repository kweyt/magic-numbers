/** Number of years in one attosecond. */
export const YEARS_IN_ATTOSECOND = 3.1709791983764585e-26;
/** Number of years in one femtosecond. */
export const YEARS_IN_FEMTOSECOND = 3.1709791983764586e-23;
/** Number of years in one picosecond. */
export const YEARS_IN_PICOSECOND = 3.1709791983764586e-20;
/** Number of years in one nanosecond. */
export const YEARS_IN_NANOSECOND = 3.170979198376459e-17;
/** Number of years in one microsecond. */
export const YEARS_IN_MICROSECOND = 3.1709791983764584e-14;
/** Number of years in one millisecond. */
export const YEARS_IN_MILLISECOND = 3.1709791983764586e-11;
/** Number of years in one second. */
export const YEARS_IN_SECOND = 3.1709791983764586e-8;
/** Number of years in one minute. */
export const YEARS_IN_MINUTE = 0.000001902587519025875;
/** Number of years in one hour. */
export const YEARS_IN_HOUR = 0.00011415525114155251;
/** Number of years in one day (24 hours). */
export const YEARS_IN_DAY = 0.0027397260273972603;
/** Number of years in one week (7 days). */
export const YEARS_IN_WEEK = 0.019178082191780823;
/** Number of years in one fortnight (14 days). */
export const YEARS_IN_FORTNIGHT = 0.038356164383561646;
/** Number of years in one month (1/12 of a 365-day year). */
export const YEARS_IN_MONTH = 0.08333333333333333;
/** Number of years in one quarter (1/4 of a 365-day year). */
export const YEARS_IN_QUARTER = 0.25;
/** Number of years in one leap year (366 days). */
export const YEARS_IN_LEAP_YEAR = 1.0027397260273974;
/** Number of years in one decade (10 fixed years). */
export const YEARS_IN_DECADE = 10;
/** Number of years in one century (100 fixed years). */
export const YEARS_IN_CENTURY = 100;
/** Number of years in one millennium (1,000 fixed years). */
export const YEARS_IN_MILLENNIUM = 1000;

/**
 * Fixed durations expressed in years. One year is 365 days.
 *
 * @example
 * ```ts
 * import { Years } from "magic-numbers/time/years";
 *
 * const factor = Years.SECOND; // 3.1709791983764586e-8
 * ```
 */
export enum Years {
  /** One attosecond. */
  ATTOSECOND = YEARS_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = YEARS_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = YEARS_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = YEARS_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = YEARS_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = YEARS_IN_MILLISECOND,
  /** One second. */
  SECOND = YEARS_IN_SECOND,
  /** One minute. */
  MINUTE = YEARS_IN_MINUTE,
  /** One hour. */
  HOUR = YEARS_IN_HOUR,
  /** One day (24 hours). */
  DAY = YEARS_IN_DAY,
  /** One week (7 days). */
  WEEK = YEARS_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = YEARS_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = YEARS_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = YEARS_IN_QUARTER,
  /** One leap year (366 days). */
  LEAP_YEAR = YEARS_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = YEARS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = YEARS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = YEARS_IN_MILLENNIUM,
}
