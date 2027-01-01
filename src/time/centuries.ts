/** Number of centuries in one attosecond. */
export const CENTURIES_IN_ATTOSECOND = 3.1709791983764584e-28;
/** Number of centuries in one femtosecond. */
export const CENTURIES_IN_FEMTOSECOND = 3.1709791983764586e-25;
/** Number of centuries in one picosecond. */
export const CENTURIES_IN_PICOSECOND = 3.1709791983764587e-22;
/** Number of centuries in one nanosecond. */
export const CENTURIES_IN_NANOSECOND = 3.1709791983764587e-19;
/** Number of centuries in one microsecond. */
export const CENTURIES_IN_MICROSECOND = 3.1709791983764586e-16;
/** Number of centuries in one millisecond. */
export const CENTURIES_IN_MILLISECOND = 3.1709791983764587e-13;
/** Number of centuries in one second. */
export const CENTURIES_IN_SECOND = 3.1709791983764586e-10;
/** Number of centuries in one minute. */
export const CENTURIES_IN_MINUTE = 1.902587519025875e-8;
/** Number of centuries in one hour. */
export const CENTURIES_IN_HOUR = 0.0000011415525114155251;
/** Number of centuries in one day (24 hours). */
export const CENTURIES_IN_DAY = 0.000027397260273972603;
/** Number of centuries in one week (7 days). */
export const CENTURIES_IN_WEEK = 0.0001917808219178082;
/** Number of centuries in one fortnight (14 days). */
export const CENTURIES_IN_FORTNIGHT = 0.0003835616438356164;
/** Number of centuries in one month (1/12 of a 365-day year). */
export const CENTURIES_IN_MONTH = 0.0008333333333333334;
/** Number of centuries in one quarter (1/4 of a 365-day year). */
export const CENTURIES_IN_QUARTER = 0.0025;
/** Number of centuries in one year (365 days). */
export const CENTURIES_IN_YEAR = 0.01;
/** Number of centuries in one leap year (366 days). */
export const CENTURIES_IN_LEAP_YEAR = 0.010027397260273973;
/** Number of centuries in one decade (10 fixed years). */
export const CENTURIES_IN_DECADE = 0.1;
/** Number of centuries in one millennium (1,000 fixed years). */
export const CENTURIES_IN_MILLENNIUM = 10;

/**
 * Fixed durations expressed in centuries. One century is 100 fixed years.
 *
 * @example
 * ```ts
 * import { Centuries } from "magic-numbers/time/centuries";
 *
 * const factor = Centuries.SECOND; // 3.1709791983764586e-10
 * ```
 */
export enum Centuries {
  /** One attosecond. */
  ATTOSECOND = CENTURIES_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = CENTURIES_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = CENTURIES_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = CENTURIES_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = CENTURIES_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = CENTURIES_IN_MILLISECOND,
  /** One second. */
  SECOND = CENTURIES_IN_SECOND,
  /** One minute. */
  MINUTE = CENTURIES_IN_MINUTE,
  /** One hour. */
  HOUR = CENTURIES_IN_HOUR,
  /** One day (24 hours). */
  DAY = CENTURIES_IN_DAY,
  /** One week (7 days). */
  WEEK = CENTURIES_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = CENTURIES_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = CENTURIES_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = CENTURIES_IN_QUARTER,
  /** One year (365 days). */
  YEAR = CENTURIES_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = CENTURIES_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = CENTURIES_IN_DECADE,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = CENTURIES_IN_MILLENNIUM,
}
