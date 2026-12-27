/** One tonne (t) equals 100,000 decagrams. */
export const DECAGRAMS_IN_TONNE = 100_000;
/** One kilogram (kg) equals 100 decagrams. */
export const DECAGRAMS_IN_KILOGRAM = 100;
/** One hectogram (hg) equals 10 decagrams. */
export const DECAGRAMS_IN_HECTOGRAM = 10;
/** One gram (g) equals 0.1 decagrams. */
export const DECAGRAMS_IN_GRAM = 0.1;
/** One decigram (dg) equals 0.01 decagrams. */
export const DECAGRAMS_IN_DECIGRAM = 0.01;
/** One centigram (cg) equals 0.001 decagrams. */
export const DECAGRAMS_IN_CENTIGRAM = 0.001;
/** One milligram (mg) equals 0.0001 decagrams. */
export const DECAGRAMS_IN_MILLIGRAM = 0.0001;
/** One microgram (µg) equals 1e-7 decagrams. */
export const DECAGRAMS_IN_MICROGRAM = 1e-7;
/** One nanogram (ng) equals 1e-10 decagrams. */
export const DECAGRAMS_IN_NANOGRAM = 1e-10;
/** One picogram (pg) equals 1e-13 decagrams. */
export const DECAGRAMS_IN_PICOGRAM = 1e-13;
/** One femtogram (fg) equals 1e-16 decagrams. */
export const DECAGRAMS_IN_FEMTOGRAM = 1e-16;
/** One attogram (ag) equals 1e-19 decagrams. */
export const DECAGRAMS_IN_ATTOGRAM = 1e-19;
/** One long ton (UK) equals 101,604.69088 decagrams. */
export const DECAGRAMS_IN_LONG_TON = 101_604.69088;
/** One short ton (US) equals 90,718.474 decagrams. */
export const DECAGRAMS_IN_SHORT_TON = 90_718.474;
/** One stone (st) equals 635.029318 decagrams. */
export const DECAGRAMS_IN_STONE = 635.029318;
/** One pound (lb) equals 45.359237 decagrams. */
export const DECAGRAMS_IN_POUND = 45.359237;
/** One ounce (oz) equals 2.8349523125 decagrams. */
export const DECAGRAMS_IN_OUNCE = 2.8349523125;
/** One dram (dr) equals 0.17718451953125 decagrams. */
export const DECAGRAMS_IN_DRAM = 0.17718451953125;
/** One grain (gr) equals 0.006479891 decagrams. */
export const DECAGRAMS_IN_GRAIN = 0.006479891;
/** One carat (ct) equals 0.02 decagrams. */
export const DECAGRAMS_IN_CARAT = 0.02;
/** One troy ounce (oz t) equals 3.11034768 decagrams. */
export const DECAGRAMS_IN_TROY_OUNCE = 3.11034768;
/** One dalton (Da) is approximately 1.66053906892e-25 decagrams. */
export const DECAGRAMS_IN_DALTON = 1.66053906892e-25;

/**
 * Masses expressed in decagrams (dag).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Decagrams } from "magic-numbers/mass/decagrams";
 *
 * const factor = Decagrams.GRAM; // 0.1
 * ```
 */
export enum Decagrams {
  /** One tonne (t). */
  TONNE = DECAGRAMS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = DECAGRAMS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = DECAGRAMS_IN_HECTOGRAM,
  /** One gram (g). */
  GRAM = DECAGRAMS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = DECAGRAMS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = DECAGRAMS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = DECAGRAMS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = DECAGRAMS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = DECAGRAMS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = DECAGRAMS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = DECAGRAMS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = DECAGRAMS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = DECAGRAMS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = DECAGRAMS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = DECAGRAMS_IN_STONE,
  /** One pound (lb). */
  POUND = DECAGRAMS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = DECAGRAMS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = DECAGRAMS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = DECAGRAMS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = DECAGRAMS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = DECAGRAMS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = DECAGRAMS_IN_DALTON,
}
