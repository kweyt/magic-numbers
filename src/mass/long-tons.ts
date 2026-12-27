/** One tonne (t) is approximately 0.9842065276110606 long tons. */
export const LONG_TONS_IN_TONNE = 0.9842065276110606;
/** One kilogram (kg) is approximately 0.0009842065276110606 long tons. */
export const LONG_TONS_IN_KILOGRAM = 0.0009842065276110606;
/** One hectogram (hg) is approximately 0.00009842065276110607 long tons. */
export const LONG_TONS_IN_HECTOGRAM = 0.00009842065276110607;
/** One decagram (dag) is approximately 0.000009842065276110606 long tons. */
export const LONG_TONS_IN_DECAGRAM = 0.000009842065276110606;
/** One gram (g) is approximately 9.842065276110607e-7 long tons. */
export const LONG_TONS_IN_GRAM = 9.842065276110607e-7;
/** One decigram (dg) is approximately 9.842065276110606e-8 long tons. */
export const LONG_TONS_IN_DECIGRAM = 9.842065276110606e-8;
/** One centigram (cg) is approximately 9.842065276110606e-9 long tons. */
export const LONG_TONS_IN_CENTIGRAM = 9.842065276110606e-9;
/** One milligram (mg) is approximately 9.842065276110607e-10 long tons. */
export const LONG_TONS_IN_MILLIGRAM = 9.842065276110607e-10;
/** One microgram (µg) is approximately 9.842065276110605e-13 long tons. */
export const LONG_TONS_IN_MICROGRAM = 9.842065276110605e-13;
/** One nanogram (ng) is approximately 9.842065276110607e-16 long tons. */
export const LONG_TONS_IN_NANOGRAM = 9.842065276110607e-16;
/** One picogram (pg) is approximately 9.842065276110606e-19 long tons. */
export const LONG_TONS_IN_PICOGRAM = 9.842065276110606e-19;
/** One femtogram (fg) is approximately 9.842065276110606e-22 long tons. */
export const LONG_TONS_IN_FEMTOGRAM = 9.842065276110606e-22;
/** One attogram (ag) is approximately 9.842065276110606e-25 long tons. */
export const LONG_TONS_IN_ATTOGRAM = 9.842065276110606e-25;
/** One short ton (US) is approximately 0.8928571428571429 long tons. */
export const LONG_TONS_IN_SHORT_TON = 0.8928571428571429;
/** One stone (st) equals 0.00625 long tons. */
export const LONG_TONS_IN_STONE = 0.00625;
/** One pound (lb) is approximately 0.0004464285714285714 long tons. */
export const LONG_TONS_IN_POUND = 0.0004464285714285714;
/** One ounce (oz) is approximately 0.000027901785714285713 long tons. */
export const LONG_TONS_IN_OUNCE = 0.000027901785714285713;
/** One dram (dr) is approximately 0.000001743861607142857 long tons. */
export const LONG_TONS_IN_DRAM = 0.000001743861607142857;
/** One grain (gr) is approximately 6.377551020408163e-8 long tons. */
export const LONG_TONS_IN_GRAIN = 6.377551020408163e-8;
/** One carat (ct) is approximately 1.9684130552221212e-7 long tons. */
export const LONG_TONS_IN_CARAT = 1.9684130552221212e-7;
/** One troy ounce (oz t) is approximately 0.00003061224489795918 long tons. */
export const LONG_TONS_IN_TROY_OUNCE = 0.00003061224489795918;
/** One dalton (Da) is approximately 1.634313390984257e-30 long tons. */
export const LONG_TONS_IN_DALTON = 1.634313390984257e-30;

/**
 * Masses expressed in long tons (UK).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { LongTons } from "magic-numbers/mass/long-tons";
 *
 * const factor = LongTons.GRAM; // 9.842065276110607e-7
 * ```
 */
export enum LongTons {
  /** One tonne (t). */
  TONNE = LONG_TONS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = LONG_TONS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = LONG_TONS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = LONG_TONS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = LONG_TONS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = LONG_TONS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = LONG_TONS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = LONG_TONS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = LONG_TONS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = LONG_TONS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = LONG_TONS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = LONG_TONS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = LONG_TONS_IN_ATTOGRAM,
  /** One short ton (US). */
  SHORT_TON = LONG_TONS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = LONG_TONS_IN_STONE,
  /** One pound (lb). */
  POUND = LONG_TONS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = LONG_TONS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = LONG_TONS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = LONG_TONS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = LONG_TONS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = LONG_TONS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = LONG_TONS_IN_DALTON,
}
