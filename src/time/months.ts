/** Number of months in one attosecond. */
export const MONTHS_IN_ATTOSECOND = 3.8051750380517504e-25;
/** Number of months in one femtosecond. */
export const MONTHS_IN_FEMTOSECOND = 3.8051750380517505e-22;
/** Number of months in one picosecond. */
export const MONTHS_IN_PICOSECOND = 3.8051750380517505e-19;
/** Number of months in one nanosecond. */
export const MONTHS_IN_NANOSECOND = 3.8051750380517503e-16;
/** Number of months in one microsecond. */
export const MONTHS_IN_MICROSECOND = 3.8051750380517506e-13;
/** Number of months in one millisecond. */
export const MONTHS_IN_MILLISECOND = 3.8051750380517503e-10;
/** Number of months in one second. */
export const MONTHS_IN_SECOND = 3.8051750380517503e-7;
/** Number of months in one minute. */
export const MONTHS_IN_MINUTE = 0.000022831050228310503;
/** Number of months in one hour. */
export const MONTHS_IN_HOUR = 0.0013698630136986301;
/** Number of months in one day (24 hours). */
export const MONTHS_IN_DAY = 0.03287671232876712;
/** Number of months in one week (7 days). */
export const MONTHS_IN_WEEK = 0.23013698630136986;
/** Number of months in one fortnight (14 days). */
export const MONTHS_IN_FORTNIGHT = 0.4602739726027397;
/** Number of months in one quarter (1/4 of a 365-day year). */
export const MONTHS_IN_QUARTER = 3;
/** Number of months in one year (365 days). */
export const MONTHS_IN_YEAR = 12;
/** Number of months in one leap year (366 days). */
export const MONTHS_IN_LEAP_YEAR = 12.032876712328767;
/** Number of months in one decade (10 fixed years). */
export const MONTHS_IN_DECADE = 120;
/** Number of months in one century (100 fixed years). */
export const MONTHS_IN_CENTURY = 1200;
/** Number of months in one millennium (1,000 fixed years). */
export const MONTHS_IN_MILLENNIUM = 12_000;

/**
 * Fixed durations expressed in months. One month is 1/12 of a 365-day year.
 *
 * @example
 * ```ts
 * import { Months } from "magic-numbers/time/months";
 *
 * const factor = Months.SECOND; // 3.8051750380517503e-7
 * ```
 */
export enum Months {
  /** One attosecond. */
  ATTOSECOND = MONTHS_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = MONTHS_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = MONTHS_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = MONTHS_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = MONTHS_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = MONTHS_IN_MILLISECOND,
  /** One second. */
  SECOND = MONTHS_IN_SECOND,
  /** One minute. */
  MINUTE = MONTHS_IN_MINUTE,
  /** One hour. */
  HOUR = MONTHS_IN_HOUR,
  /** One day (24 hours). */
  DAY = MONTHS_IN_DAY,
  /** One week (7 days). */
  WEEK = MONTHS_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = MONTHS_IN_FORTNIGHT,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = MONTHS_IN_QUARTER,
  /** One year (365 days). */
  YEAR = MONTHS_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = MONTHS_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = MONTHS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = MONTHS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = MONTHS_IN_MILLENNIUM,
}
