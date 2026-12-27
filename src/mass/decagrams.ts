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
  TONNE = 100_000,
  /** One kilogram (kg). */
  KILOGRAM = 100,
  /** One hectogram (hg). */
  HECTOGRAM = 10,
  /** One gram (g). */
  GRAM = 0.1,
  /** One decigram (dg). */
  DECIGRAM = 0.01,
  /** One centigram (cg). */
  CENTIGRAM = 0.001,
  /** One milligram (mg). */
  MILLIGRAM = 0.0001,
  /** One microgram (µg). */
  MICROGRAM = 1e-7,
  /** One nanogram (ng). */
  NANOGRAM = 1e-10,
  /** One picogram (pg). */
  PICOGRAM = 1e-13,
  /** One femtogram (fg). */
  FEMTOGRAM = 1e-16,
  /** One attogram (ag). */
  ATTOGRAM = 1e-19,
  /** One long ton (UK). */
  LONG_TON = 101_604.69088,
  /** One short ton (US). */
  SHORT_TON = 90_718.474,
  /** One stone (st). */
  STONE = 635.029318,
  /** One pound (lb). */
  POUND = 45.359237,
  /** One ounce (oz). */
  OUNCE = 2.8349523125,
  /** One dram (dr). */
  DRAM = 0.17718451953125,
  /** One grain (gr). */
  GRAIN = 0.006479891,
  /** One carat (ct). */
  CARAT = 0.02,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 3.11034768,
  /** One dalton (Da). */
  DALTON = 1.66053906892e-25,
}

/** One tonne (t) equals 100,000 decagrams. */
export const DECAGRAMS_IN_TONNE = Decagrams.TONNE;
/** One kilogram (kg) equals 100 decagrams. */
export const DECAGRAMS_IN_KILOGRAM = Decagrams.KILOGRAM;
/** One hectogram (hg) equals 10 decagrams. */
export const DECAGRAMS_IN_HECTOGRAM = Decagrams.HECTOGRAM;
/** One gram (g) equals 0.1 decagrams. */
export const DECAGRAMS_IN_GRAM = Decagrams.GRAM;
/** One decigram (dg) equals 0.01 decagrams. */
export const DECAGRAMS_IN_DECIGRAM = Decagrams.DECIGRAM;
/** One centigram (cg) equals 0.001 decagrams. */
export const DECAGRAMS_IN_CENTIGRAM = Decagrams.CENTIGRAM;
/** One milligram (mg) equals 0.0001 decagrams. */
export const DECAGRAMS_IN_MILLIGRAM = Decagrams.MILLIGRAM;
/** One microgram (µg) equals 1e-7 decagrams. */
export const DECAGRAMS_IN_MICROGRAM = Decagrams.MICROGRAM;
/** One nanogram (ng) equals 1e-10 decagrams. */
export const DECAGRAMS_IN_NANOGRAM = Decagrams.NANOGRAM;
/** One picogram (pg) equals 1e-13 decagrams. */
export const DECAGRAMS_IN_PICOGRAM = Decagrams.PICOGRAM;
/** One femtogram (fg) equals 1e-16 decagrams. */
export const DECAGRAMS_IN_FEMTOGRAM = Decagrams.FEMTOGRAM;
/** One attogram (ag) equals 1e-19 decagrams. */
export const DECAGRAMS_IN_ATTOGRAM = Decagrams.ATTOGRAM;
/** One long ton (UK) equals 101,604.69088 decagrams. */
export const DECAGRAMS_IN_LONG_TON = Decagrams.LONG_TON;
/** One short ton (US) equals 90,718.474 decagrams. */
export const DECAGRAMS_IN_SHORT_TON = Decagrams.SHORT_TON;
/** One stone (st) equals 635.029318 decagrams. */
export const DECAGRAMS_IN_STONE = Decagrams.STONE;
/** One pound (lb) equals 45.359237 decagrams. */
export const DECAGRAMS_IN_POUND = Decagrams.POUND;
/** One ounce (oz) equals 2.8349523125 decagrams. */
export const DECAGRAMS_IN_OUNCE = Decagrams.OUNCE;
/** One dram (dr) equals 0.17718451953125 decagrams. */
export const DECAGRAMS_IN_DRAM = Decagrams.DRAM;
/** One grain (gr) equals 0.006479891 decagrams. */
export const DECAGRAMS_IN_GRAIN = Decagrams.GRAIN;
/** One carat (ct) equals 0.02 decagrams. */
export const DECAGRAMS_IN_CARAT = Decagrams.CARAT;
/** One troy ounce (oz t) equals 3.11034768 decagrams. */
export const DECAGRAMS_IN_TROY_OUNCE = Decagrams.TROY_OUNCE;
/** One dalton (Da) is approximately 1.66053906892e-25 decagrams. */
export const DECAGRAMS_IN_DALTON = Decagrams.DALTON;
