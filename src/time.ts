/** Fixed durations, not calendar intervals. */
export enum Milliseconds {
  SECOND = 1000,
  MINUTE = 60_000,
  HOUR = 3_600_000,
  DAY = 86_400_000,
  WEEK = 604_800_000,
}

export const MS_IN_SECOND = Milliseconds.SECOND;
export const MS_IN_MINUTE = Milliseconds.MINUTE;
export const MS_IN_HOUR = Milliseconds.HOUR;
export const MS_IN_DAY = Milliseconds.DAY;
export const MS_IN_WEEK = Milliseconds.WEEK;
