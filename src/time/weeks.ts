/** Number of weeks in one attosecond. */
export const WEEKS_IN_ATTOSECOND = 1.6534391534391534e-24;
/** Number of weeks in one femtosecond. */
export const WEEKS_IN_FEMTOSECOND = 1.6534391534391535e-21;
/** Number of weeks in one picosecond. */
export const WEEKS_IN_PICOSECOND = 1.6534391534391534e-18;
/** Number of weeks in one nanosecond. */
export const WEEKS_IN_NANOSECOND = 1.6534391534391534e-15;
/** Number of weeks in one microsecond. */
export const WEEKS_IN_MICROSECOND = 1.6534391534391534e-12;
/** Number of weeks in one millisecond. */
export const WEEKS_IN_MILLISECOND = 1.6534391534391535e-9;
/** Number of weeks in one second. */
export const WEEKS_IN_SECOND = 0.0000016534391534391535;
/** Number of weeks in one minute. */
export const WEEKS_IN_MINUTE = 0.0000992063492063492;
/** Number of weeks in one hour. */
export const WEEKS_IN_HOUR = 0.005952380952380952;
/** Number of weeks in one day (24 hours). */
export const WEEKS_IN_DAY = 0.14285714285714285;
/** Number of weeks in one fortnight (14 days). */
export const WEEKS_IN_FORTNIGHT = 2;
/** Number of weeks in one month (1/12 of a 365-day year). */
export const WEEKS_IN_MONTH = 4.345238095238095;
/** Number of weeks in one quarter (1/4 of a 365-day year). */
export const WEEKS_IN_QUARTER = 13.035714285714286;
/** Number of weeks in one year (365 days). */
export const WEEKS_IN_YEAR = 52.142857142857146;
/** Number of weeks in one leap year (366 days). */
export const WEEKS_IN_LEAP_YEAR = 52.285714285714285;
/** Number of weeks in one decade (10 fixed years). */
export const WEEKS_IN_DECADE = 521.4285714285714;
/** Number of weeks in one century (100 fixed years). */
export const WEEKS_IN_CENTURY = 5214.285714285715;
/** Number of weeks in one millennium (1,000 fixed years). */
export const WEEKS_IN_MILLENNIUM = 52_142.857142857145;

/**
 * Fixed durations expressed in weeks. One week is 7 days.
 *
 * @example
 * ```ts
 * import { Weeks } from "magic-numbers/time/weeks";
 *
 * const factor = Weeks.SECOND; // 0.0000016534391534391535
 * ```
 */
export enum Weeks {
  /** One attosecond. */
  ATTOSECOND = WEEKS_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = WEEKS_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = WEEKS_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = WEEKS_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = WEEKS_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = WEEKS_IN_MILLISECOND,
  /** One second. */
  SECOND = WEEKS_IN_SECOND,
  /** One minute. */
  MINUTE = WEEKS_IN_MINUTE,
  /** One hour. */
  HOUR = WEEKS_IN_HOUR,
  /** One day (24 hours). */
  DAY = WEEKS_IN_DAY,
  /** One fortnight (14 days). */
  FORTNIGHT = WEEKS_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = WEEKS_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = WEEKS_IN_QUARTER,
  /** One year (365 days). */
  YEAR = WEEKS_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = WEEKS_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = WEEKS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = WEEKS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = WEEKS_IN_MILLENNIUM,
}
