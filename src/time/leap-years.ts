/** Number of leap years in one attosecond. */
export const LEAP_YEARS_IN_ATTOSECOND = 3.1623153207852664e-26;
/** Number of leap years in one femtosecond. */
export const LEAP_YEARS_IN_FEMTOSECOND = 3.162315320785266e-23;
/** Number of leap years in one picosecond. */
export const LEAP_YEARS_IN_PICOSECOND = 3.162315320785266e-20;
/** Number of leap years in one nanosecond. */
export const LEAP_YEARS_IN_NANOSECOND = 3.1623153207852664e-17;
/** Number of leap years in one microsecond. */
export const LEAP_YEARS_IN_MICROSECOND = 3.1623153207852664e-14;
/** Number of leap years in one millisecond. */
export const LEAP_YEARS_IN_MILLISECOND = 3.162315320785266e-11;
/** Number of leap years in one second. */
export const LEAP_YEARS_IN_SECOND = 3.1623153207852664e-8;
/** Number of leap years in one minute. */
export const LEAP_YEARS_IN_MINUTE = 0.0000018973891924711598;
/** Number of leap years in one hour. */
export const LEAP_YEARS_IN_HOUR = 0.00011384335154826958;
/** Number of leap years in one day (24 hours). */
export const LEAP_YEARS_IN_DAY = 0.00273224043715847;
/** Number of leap years in one week (7 days). */
export const LEAP_YEARS_IN_WEEK = 0.01912568306010929;
/** Number of leap years in one fortnight (14 days). */
export const LEAP_YEARS_IN_FORTNIGHT = 0.03825136612021858;
/** Number of leap years in one month (1/12 of a 365-day year). */
export const LEAP_YEARS_IN_MONTH = 0.0831056466302368;
/** Number of leap years in one quarter (1/4 of a 365-day year). */
export const LEAP_YEARS_IN_QUARTER = 0.24931693989071038;
/** Number of leap years in one year (365 days). */
export const LEAP_YEARS_IN_YEAR = 0.9972677595628415;
/** Number of leap years in one decade (10 fixed years). */
export const LEAP_YEARS_IN_DECADE = 9.972677595628415;
/** Number of leap years in one century (100 fixed years). */
export const LEAP_YEARS_IN_CENTURY = 99.72677595628416;
/** Number of leap years in one millennium (1,000 fixed years). */
export const LEAP_YEARS_IN_MILLENNIUM = 997.2677595628415;

/**
 * Fixed durations expressed in leap years. One leap year is 366 days.
 *
 * @example
 * ```ts
 * import { LeapYears } from "magic-numbers/time/leap-years";
 *
 * const factor = LeapYears.SECOND; // 3.1623153207852664e-8
 * ```
 */
export enum LeapYears {
  /** One attosecond. */
  ATTOSECOND = LEAP_YEARS_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = LEAP_YEARS_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = LEAP_YEARS_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = LEAP_YEARS_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = LEAP_YEARS_IN_MICROSECOND,
  /** One millisecond. */
  MILLISECOND = LEAP_YEARS_IN_MILLISECOND,
  /** One second. */
  SECOND = LEAP_YEARS_IN_SECOND,
  /** One minute. */
  MINUTE = LEAP_YEARS_IN_MINUTE,
  /** One hour. */
  HOUR = LEAP_YEARS_IN_HOUR,
  /** One day (24 hours). */
  DAY = LEAP_YEARS_IN_DAY,
  /** One week (7 days). */
  WEEK = LEAP_YEARS_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = LEAP_YEARS_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = LEAP_YEARS_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = LEAP_YEARS_IN_QUARTER,
  /** One year (365 days). */
  YEAR = LEAP_YEARS_IN_YEAR,
  /** One decade (10 fixed years). */
  DECADE = LEAP_YEARS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = LEAP_YEARS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = LEAP_YEARS_IN_MILLENNIUM,
}
