/** Number of milliseconds in one attosecond. */
export const MS_IN_ATTOSECOND = 1e-15;
/** Number of milliseconds in one femtosecond. */
export const MS_IN_FEMTOSECOND = 1e-12;
/** Number of milliseconds in one picosecond. */
export const MS_IN_PICOSECOND = 1e-9;
/** Number of milliseconds in one nanosecond. */
export const MS_IN_NANOSECOND = 0.000001;
/** Number of milliseconds in one microsecond. */
export const MS_IN_MICROSECOND = 0.001;
/** Number of milliseconds in one second. */
export const MS_IN_SECOND = 1000;
/** Number of milliseconds in one minute. */
export const MS_IN_MINUTE = 60_000;
/** Number of milliseconds in one hour. */
export const MS_IN_HOUR = 3_600_000;
/** Number of milliseconds in one day (24 hours). */
export const MS_IN_DAY = 86_400_000;
/** Number of milliseconds in one week (7 days). */
export const MS_IN_WEEK = 604_800_000;
/** Number of milliseconds in one fortnight (14 days). */
export const MS_IN_FORTNIGHT = 1_209_600_000;
/** Number of milliseconds in one month (1/12 of a 365-day year). */
export const MS_IN_MONTH = 2_628_000_000;
/** Number of milliseconds in one quarter (1/4 of a 365-day year). */
export const MS_IN_QUARTER = 7_884_000_000;
/** Number of milliseconds in one year (365 days). */
export const MS_IN_YEAR = 31_536_000_000;
/** Number of milliseconds in one leap year (366 days). */
export const MS_IN_LEAP_YEAR = 31_622_400_000;
/** Number of milliseconds in one decade (10 fixed years). */
export const MS_IN_DECADE = 315_360_000_000;
/** Number of milliseconds in one century (100 fixed years). */
export const MS_IN_CENTURY = 3_153_600_000_000;
/** Number of milliseconds in one millennium (1,000 fixed years). */
export const MS_IN_MILLENNIUM = 31_536_000_000_000;

export {
  MS_IN_ATTOSECOND as MILLISECONDS_IN_ATTOSECOND,
  MS_IN_FEMTOSECOND as MILLISECONDS_IN_FEMTOSECOND,
  MS_IN_PICOSECOND as MILLISECONDS_IN_PICOSECOND,
  MS_IN_NANOSECOND as MILLISECONDS_IN_NANOSECOND,
  MS_IN_MICROSECOND as MILLISECONDS_IN_MICROSECOND,
  MS_IN_SECOND as MILLISECONDS_IN_SECOND,
  MS_IN_MINUTE as MILLISECONDS_IN_MINUTE,
  MS_IN_HOUR as MILLISECONDS_IN_HOUR,
  MS_IN_DAY as MILLISECONDS_IN_DAY,
  MS_IN_WEEK as MILLISECONDS_IN_WEEK,
  MS_IN_FORTNIGHT as MILLISECONDS_IN_FORTNIGHT,
  MS_IN_MONTH as MILLISECONDS_IN_MONTH,
  MS_IN_QUARTER as MILLISECONDS_IN_QUARTER,
  MS_IN_YEAR as MILLISECONDS_IN_YEAR,
  MS_IN_LEAP_YEAR as MILLISECONDS_IN_LEAP_YEAR,
  MS_IN_DECADE as MILLISECONDS_IN_DECADE,
  MS_IN_CENTURY as MILLISECONDS_IN_CENTURY,
  MS_IN_MILLENNIUM as MILLISECONDS_IN_MILLENNIUM,
};

/**
 * Fixed durations expressed in milliseconds.
 *
 * @example
 * ```ts
 * import { Milliseconds } from "magic-numbers/time/milliseconds";
 *
 * const factor = Milliseconds.SECOND; // 1000
 * ```
 */
export enum Milliseconds {
  /** One attosecond. */
  ATTOSECOND = MS_IN_ATTOSECOND,
  /** One femtosecond. */
  FEMTOSECOND = MS_IN_FEMTOSECOND,
  /** One picosecond. */
  PICOSECOND = MS_IN_PICOSECOND,
  /** One nanosecond. */
  NANOSECOND = MS_IN_NANOSECOND,
  /** One microsecond. */
  MICROSECOND = MS_IN_MICROSECOND,
  /** One second. */
  SECOND = MS_IN_SECOND,
  /** One minute. */
  MINUTE = MS_IN_MINUTE,
  /** One hour. */
  HOUR = MS_IN_HOUR,
  /** One day (24 hours). */
  DAY = MS_IN_DAY,
  /** One week (7 days). */
  WEEK = MS_IN_WEEK,
  /** One fortnight (14 days). */
  FORTNIGHT = MS_IN_FORTNIGHT,
  /** One month (1/12 of a 365-day year). */
  MONTH = MS_IN_MONTH,
  /** One quarter (1/4 of a 365-day year). */
  QUARTER = MS_IN_QUARTER,
  /** One year (365 days). */
  YEAR = MS_IN_YEAR,
  /** One leap year (366 days). */
  LEAP_YEAR = MS_IN_LEAP_YEAR,
  /** One decade (10 fixed years). */
  DECADE = MS_IN_DECADE,
  /** One century (100 fixed years). */
  CENTURY = MS_IN_CENTURY,
  /** One millennium (1,000 fixed years). */
  MILLENNIUM = MS_IN_MILLENNIUM,
}
