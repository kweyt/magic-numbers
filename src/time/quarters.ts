/** Number of quarters in one attosecond. */
export const QUARTERS_IN_ATTOSECOND = 1.2683916793505834e-25;
/** Number of quarters in one femtosecond. */
export const QUARTERS_IN_FEMTOSECOND = 1.2683916793505834e-22;
/** Number of quarters in one picosecond. */
export const QUARTERS_IN_PICOSECOND = 1.2683916793505834e-19;
/** Number of quarters in one nanosecond. */
export const QUARTERS_IN_NANOSECOND = 1.2683916793505835e-16;
/** Number of quarters in one microsecond. */
export const QUARTERS_IN_MICROSECOND = 1.2683916793505834e-13;
/** Number of quarters in one millisecond. */
export const QUARTERS_IN_MILLISECOND = 1.2683916793505834e-10;
/** Number of quarters in one second. */
export const QUARTERS_IN_SECOND = 1.2683916793505834e-7;
/** Number of quarters in one minute. */
export const QUARTERS_IN_MINUTE = 0.0000076103500761035;
/** Number of quarters in one hour. */
export const QUARTERS_IN_HOUR = 0.00045662100456621003;
/** Number of quarters in one day (24 hours). */
export const QUARTERS_IN_DAY = 0.010958904109589041;
/** Number of quarters in one week (7 days). */
export const QUARTERS_IN_WEEK = 0.07671232876712329;
/** Number of quarters in one fortnight (14 days). */
export const QUARTERS_IN_FORTNIGHT = 0.15342465753424658;
/** Number of quarters in one month (1/12 of a 365-day year). */
export const QUARTERS_IN_MONTH = 0.3333333333333333;
/** Number of quarters in one year (365 days). */
export const QUARTERS_IN_YEAR = 4;
/** Number of quarters in one leap year (366 days). */
export const QUARTERS_IN_LEAP_YEAR = 4.010958904109589;
/** Number of quarters in one decade (10 fixed years). */
export const QUARTERS_IN_DECADE = 40;
/** Number of quarters in one century (100 fixed years). */
export const QUARTERS_IN_CENTURY = 400;
/** Number of quarters in one millennium (1,000 fixed years). */
export const QUARTERS_IN_MILLENNIUM = 4000;

/**
 * Fixed durations expressed in quarters. One quarter is 1/4 of a 365-day year.
 *
 * @example
 * ```ts
 * import { Quarters } from "magic-numbers/time/quarters";
 *
 * const factor = Quarters.SECOND; // 1.2683916793505834e-7
 * ```
 */
export enum Quarters {
  /** One attosecond. */
  ATTOSECOND = QUARTERS_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = QUARTERS_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = QUARTERS_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = QUARTERS_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = QUARTERS_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = QUARTERS_IN_MILLISECOND,
  /** One second. */
  SECOND = QUARTERS_IN_SECOND,
  /** One minute. */
  MINUTE = QUARTERS_IN_MINUTE,
  /** One hour. */
  HOUR = QUARTERS_IN_HOUR,
  /** One day (24 hours). */
  DAY = QUARTERS_IN_DAY,
  /** One week (7 days). */
  WEEK = QUARTERS_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = QUARTERS_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = QUARTERS_IN_MONTH,
  /** One year (365 days). */
  YEAR = QUARTERS_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = QUARTERS_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = QUARTERS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = QUARTERS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = QUARTERS_IN_MILLENNIUM,
}
