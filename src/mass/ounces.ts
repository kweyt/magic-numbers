/** One tonne (t) is approximately 35,273.961949580415 ounces. */
export const OUNCES_IN_TONNE = 35_273.961949580415;
/** One kilogram (kg) is approximately 35.27396194958041 ounces. */
export const OUNCES_IN_KILOGRAM = 35.27396194958041;
/** One hectogram (hg) is approximately 3.5273961949580412 ounces. */
export const OUNCES_IN_HECTOGRAM = 3.5273961949580412;
/** One decagram (dag) is approximately 0.3527396194958041 ounces. */
export const OUNCES_IN_DECAGRAM = 0.3527396194958041;
/** One gram (g) is approximately 0.035273961949580414 ounces. */
export const OUNCES_IN_GRAM = 0.035273961949580414;
/** One decigram (dg) is approximately 0.0035273961949580414 ounces. */
export const OUNCES_IN_DECIGRAM = 0.0035273961949580414;
/** One centigram (cg) is approximately 0.00035273961949580413 ounces. */
export const OUNCES_IN_CENTIGRAM = 0.00035273961949580413;
/** One milligram (mg) is approximately 0.000035273961949580415 ounces. */
export const OUNCES_IN_MILLIGRAM = 0.000035273961949580415;
/** One microgram (µg) is approximately 3.5273961949580413e-8 ounces. */
export const OUNCES_IN_MICROGRAM = 3.5273961949580413e-8;
/** One nanogram (ng) is approximately 3.527396194958041e-11 ounces. */
export const OUNCES_IN_NANOGRAM = 3.527396194958041e-11;
/** One picogram (pg) is approximately 3.5273961949580413e-14 ounces. */
export const OUNCES_IN_PICOGRAM = 3.5273961949580413e-14;
/** One femtogram (fg) is approximately 3.5273961949580413e-17 ounces. */
export const OUNCES_IN_FEMTOGRAM = 3.5273961949580413e-17;
/** One attogram (ag) is approximately 3.527396194958041e-20 ounces. */
export const OUNCES_IN_ATTOGRAM = 3.527396194958041e-20;
/** One long ton (UK) equals 35,840 ounces. */
export const OUNCES_IN_LONG_TON = 35_840;
/** One short ton (US) equals 32,000 ounces. */
export const OUNCES_IN_SHORT_TON = 32_000;
/** One stone (st) equals 224 ounces. */
export const OUNCES_IN_STONE = 224;
/** One pound (lb) equals 16 ounces. */
export const OUNCES_IN_POUND = 16;
/** One dram (dr) equals 0.0625 ounces. */
export const OUNCES_IN_DRAM = 0.0625;
/** One grain (gr) is approximately 0.002285714285714286 ounces. */
export const OUNCES_IN_GRAIN = 0.002285714285714286;
/** One carat (ct) is approximately 0.007054792389916083 ounces. */
export const OUNCES_IN_CARAT = 0.007054792389916083;
/** One troy ounce (oz t) is approximately 1.0971428571428572 ounces. */
export const OUNCES_IN_TROY_OUNCE = 1.0971428571428572;
/** One dalton (Da) is approximately 5.857379193287576e-26 ounces. */
export const OUNCES_IN_DALTON = 5.857379193287576e-26;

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
  TONNE = OUNCES_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = OUNCES_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = OUNCES_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = OUNCES_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = OUNCES_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = OUNCES_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = OUNCES_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = OUNCES_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = OUNCES_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = OUNCES_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = OUNCES_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = OUNCES_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = OUNCES_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = OUNCES_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = OUNCES_IN_SHORT_TON,
  /** One stone (st). */
  STONE = OUNCES_IN_STONE,
  /** One pound (lb). */
  POUND = OUNCES_IN_POUND,
  /** One dram (dr). */
  DRAM = OUNCES_IN_DRAM,
  /** One grain (gr). */
  GRAIN = OUNCES_IN_GRAIN,
  /** One carat (ct). */
  CARAT = OUNCES_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = OUNCES_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = OUNCES_IN_DALTON,
}
