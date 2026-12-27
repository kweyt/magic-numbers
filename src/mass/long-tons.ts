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
  TONNE = 0.9842065276110606,
  /** One kilogram (kg). */
  KILOGRAM = 0.0009842065276110606,
  /** One hectogram (hg). */
  HECTOGRAM = 0.00009842065276110607,
  /** One decagram (dag). */
  DECAGRAM = 0.000009842065276110606,
  /** One gram (g). */
  GRAM = 9.842065276110607e-7,
  /** One decigram (dg). */
  DECIGRAM = 9.842065276110606e-8,
  /** One centigram (cg). */
  CENTIGRAM = 9.842065276110606e-9,
  /** One milligram (mg). */
  MILLIGRAM = 9.842065276110607e-10,
  /** One microgram (µg). */
  MICROGRAM = 9.842065276110605e-13,
  /** One nanogram (ng). */
  NANOGRAM = 9.842065276110607e-16,
  /** One picogram (pg). */
  PICOGRAM = 9.842065276110606e-19,
  /** One femtogram (fg). */
  FEMTOGRAM = 9.842065276110606e-22,
  /** One attogram (ag). */
  ATTOGRAM = 9.842065276110606e-25,
  /** One short ton (US). */
  SHORT_TON = 0.8928571428571429,
  /** One stone (st). */
  STONE = 0.00625,
  /** One pound (lb). */
  POUND = 0.0004464285714285714,
  /** One ounce (oz). */
  OUNCE = 0.000027901785714285713,
  /** One dram (dr). */
  DRAM = 0.000001743861607142857,
  /** One grain (gr). */
  GRAIN = 6.377551020408163e-8,
  /** One carat (ct). */
  CARAT = 1.9684130552221212e-7,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 0.00003061224489795918,
  /** One dalton (Da). */
  DALTON = 1.634313390984257e-30,
}

/** One tonne (t) is approximately 0.9842065276110606 long tons. */
export const LONG_TONS_IN_TONNE = LongTons.TONNE;
/** One kilogram (kg) is approximately 0.0009842065276110606 long tons. */
export const LONG_TONS_IN_KILOGRAM = LongTons.KILOGRAM;
/** One hectogram (hg) is approximately 0.00009842065276110607 long tons. */
export const LONG_TONS_IN_HECTOGRAM = LongTons.HECTOGRAM;
/** One decagram (dag) is approximately 0.000009842065276110606 long tons. */
export const LONG_TONS_IN_DECAGRAM = LongTons.DECAGRAM;
/** One gram (g) is approximately 9.842065276110607e-7 long tons. */
export const LONG_TONS_IN_GRAM = LongTons.GRAM;
/** One decigram (dg) is approximately 9.842065276110606e-8 long tons. */
export const LONG_TONS_IN_DECIGRAM = LongTons.DECIGRAM;
/** One centigram (cg) is approximately 9.842065276110606e-9 long tons. */
export const LONG_TONS_IN_CENTIGRAM = LongTons.CENTIGRAM;
/** One milligram (mg) is approximately 9.842065276110607e-10 long tons. */
export const LONG_TONS_IN_MILLIGRAM = LongTons.MILLIGRAM;
/** One microgram (µg) is approximately 9.842065276110605e-13 long tons. */
export const LONG_TONS_IN_MICROGRAM = LongTons.MICROGRAM;
/** One nanogram (ng) is approximately 9.842065276110607e-16 long tons. */
export const LONG_TONS_IN_NANOGRAM = LongTons.NANOGRAM;
/** One picogram (pg) is approximately 9.842065276110606e-19 long tons. */
export const LONG_TONS_IN_PICOGRAM = LongTons.PICOGRAM;
/** One femtogram (fg) is approximately 9.842065276110606e-22 long tons. */
export const LONG_TONS_IN_FEMTOGRAM = LongTons.FEMTOGRAM;
/** One attogram (ag) is approximately 9.842065276110606e-25 long tons. */
export const LONG_TONS_IN_ATTOGRAM = LongTons.ATTOGRAM;
/** One short ton (US) is approximately 0.8928571428571429 long tons. */
export const LONG_TONS_IN_SHORT_TON = LongTons.SHORT_TON;
/** One stone (st) equals 0.00625 long tons. */
export const LONG_TONS_IN_STONE = LongTons.STONE;
/** One pound (lb) is approximately 0.0004464285714285714 long tons. */
export const LONG_TONS_IN_POUND = LongTons.POUND;
/** One ounce (oz) is approximately 0.000027901785714285713 long tons. */
export const LONG_TONS_IN_OUNCE = LongTons.OUNCE;
/** One dram (dr) is approximately 0.000001743861607142857 long tons. */
export const LONG_TONS_IN_DRAM = LongTons.DRAM;
/** One grain (gr) is approximately 6.377551020408163e-8 long tons. */
export const LONG_TONS_IN_GRAIN = LongTons.GRAIN;
/** One carat (ct) is approximately 1.9684130552221212e-7 long tons. */
export const LONG_TONS_IN_CARAT = LongTons.CARAT;
/** One troy ounce (oz t) is approximately 0.00003061224489795918 long tons. */
export const LONG_TONS_IN_TROY_OUNCE = LongTons.TROY_OUNCE;
/** One dalton (Da) is approximately 1.634313390984257e-30 long tons. */
export const LONG_TONS_IN_DALTON = LongTons.DALTON;
