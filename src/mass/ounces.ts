/**
 * Masses expressed in ounces (oz).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Ounces } from "magic-numbers/mass/ounces";
 *
 * const factor = Ounces.GRAM; // 0.035273961949580414
 * ```
 */
export enum Ounces {
  /** One tonne (t). */
  TONNE = 35_273.961949580415,
  /** One kilogram (kg). */
  KILOGRAM = 35.27396194958041,
  /** One hectogram (hg). */
  HECTOGRAM = 3.5273961949580412,
  /** One decagram (dag). */
  DECAGRAM = 0.3527396194958041,
  /** One gram (g). */
  GRAM = 0.035273961949580414,
  /** One decigram (dg). */
  DECIGRAM = 0.0035273961949580414,
  /** One centigram (cg). */
  CENTIGRAM = 0.00035273961949580413,
  /** One milligram (mg). */
  MILLIGRAM = 0.000035273961949580415,
  /** One microgram (µg). */
  MICROGRAM = 3.5273961949580413e-8,
  /** One nanogram (ng). */
  NANOGRAM = 3.527396194958041e-11,
  /** One picogram (pg). */
  PICOGRAM = 3.5273961949580413e-14,
  /** One femtogram (fg). */
  FEMTOGRAM = 3.5273961949580413e-17,
  /** One attogram (ag). */
  ATTOGRAM = 3.527396194958041e-20,
  /** One long ton (UK). */
  LONG_TON = 35_840,
  /** One short ton (US). */
  SHORT_TON = 32_000,
  /** One stone (st). */
  STONE = 224,
  /** One pound (lb). */
  POUND = 16,
  /** One dram (dr). */
  DRAM = 0.0625,
  /** One grain (gr). */
  GRAIN = 0.002285714285714286,
  /** One carat (ct). */
  CARAT = 0.007054792389916083,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 1.0971428571428572,
  /** One dalton (Da). */
  DALTON = 5.857379193287576e-26,
}

/** One tonne (t) is approximately 35,273.961949580415 ounces. */
export const OUNCES_IN_TONNE = Ounces.TONNE;
/** One kilogram (kg) is approximately 35.27396194958041 ounces. */
export const OUNCES_IN_KILOGRAM = Ounces.KILOGRAM;
/** One hectogram (hg) is approximately 3.5273961949580412 ounces. */
export const OUNCES_IN_HECTOGRAM = Ounces.HECTOGRAM;
/** One decagram (dag) is approximately 0.3527396194958041 ounces. */
export const OUNCES_IN_DECAGRAM = Ounces.DECAGRAM;
/** One gram (g) is approximately 0.035273961949580414 ounces. */
export const OUNCES_IN_GRAM = Ounces.GRAM;
/** One decigram (dg) is approximately 0.0035273961949580414 ounces. */
export const OUNCES_IN_DECIGRAM = Ounces.DECIGRAM;
/** One centigram (cg) is approximately 0.00035273961949580413 ounces. */
export const OUNCES_IN_CENTIGRAM = Ounces.CENTIGRAM;
/** One milligram (mg) is approximately 0.000035273961949580415 ounces. */
export const OUNCES_IN_MILLIGRAM = Ounces.MILLIGRAM;
/** One microgram (µg) is approximately 3.5273961949580413e-8 ounces. */
export const OUNCES_IN_MICROGRAM = Ounces.MICROGRAM;
/** One nanogram (ng) is approximately 3.527396194958041e-11 ounces. */
export const OUNCES_IN_NANOGRAM = Ounces.NANOGRAM;
/** One picogram (pg) is approximately 3.5273961949580413e-14 ounces. */
export const OUNCES_IN_PICOGRAM = Ounces.PICOGRAM;
/** One femtogram (fg) is approximately 3.5273961949580413e-17 ounces. */
export const OUNCES_IN_FEMTOGRAM = Ounces.FEMTOGRAM;
/** One attogram (ag) is approximately 3.527396194958041e-20 ounces. */
export const OUNCES_IN_ATTOGRAM = Ounces.ATTOGRAM;
/** One long ton (UK) equals 35,840 ounces. */
export const OUNCES_IN_LONG_TON = Ounces.LONG_TON;
/** One short ton (US) equals 32,000 ounces. */
export const OUNCES_IN_SHORT_TON = Ounces.SHORT_TON;
/** One stone (st) equals 224 ounces. */
export const OUNCES_IN_STONE = Ounces.STONE;
/** One pound (lb) equals 16 ounces. */
export const OUNCES_IN_POUND = Ounces.POUND;
/** One dram (dr) equals 0.0625 ounces. */
export const OUNCES_IN_DRAM = Ounces.DRAM;
/** One grain (gr) is approximately 0.002285714285714286 ounces. */
export const OUNCES_IN_GRAIN = Ounces.GRAIN;
/** One carat (ct) is approximately 0.007054792389916083 ounces. */
export const OUNCES_IN_CARAT = Ounces.CARAT;
/** One troy ounce (oz t) is approximately 1.0971428571428572 ounces. */
export const OUNCES_IN_TROY_OUNCE = Ounces.TROY_OUNCE;
/** One dalton (Da) is approximately 5.857379193287576e-26 ounces. */
export const OUNCES_IN_DALTON = Ounces.DALTON;
