/**
 * Masses expressed in decigrams (dg).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Decigrams } from "magic-numbers/mass/decigrams";
 *
 * const factor = Decigrams.GRAM; // 10
 * ```
 */
export enum Decigrams {
  /** One tonne (t). */
  TONNE = 10_000_000,
  /** One kilogram (kg). */
  KILOGRAM = 10_000,
  /** One hectogram (hg). */
  HECTOGRAM = 1000,
  /** One decagram (dag). */
  DECAGRAM = 100,
  /** One gram (g). */
  GRAM = 10,
  /** One centigram (cg). */
  CENTIGRAM = 0.1,
  /** One milligram (mg). */
  MILLIGRAM = 0.01,
  /** One microgram (µg). */
  MICROGRAM = 0.00001,
  /** One nanogram (ng). */
  NANOGRAM = 1e-8,
  /** One picogram (pg). */
  PICOGRAM = 1e-11,
  /** One femtogram (fg). */
  FEMTOGRAM = 1e-14,
  /** One attogram (ag). */
  ATTOGRAM = 1e-17,
  /** One long ton (UK). */
  LONG_TON = 10_160_469.088,
  /** One short ton (US). */
  SHORT_TON = 9_071_847.4,
  /** One stone (st). */
  STONE = 63_502.9318,
  /** One pound (lb). */
  POUND = 4535.9237,
  /** One ounce (oz). */
  OUNCE = 283.49523125,
  /** One dram (dr). */
  DRAM = 17.718451953125,
  /** One grain (gr). */
  GRAIN = 0.6479891,
  /** One carat (ct). */
  CARAT = 2,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 311.034768,
  /** One dalton (Da). */
  DALTON = 1.66053906892e-23,
}

/** One tonne (t) equals 10,000,000 decigrams. */
export const DECIGRAMS_IN_TONNE = Decigrams.TONNE;
/** One kilogram (kg) equals 10,000 decigrams. */
export const DECIGRAMS_IN_KILOGRAM = Decigrams.KILOGRAM;
/** One hectogram (hg) equals 1,000 decigrams. */
export const DECIGRAMS_IN_HECTOGRAM = Decigrams.HECTOGRAM;
/** One decagram (dag) equals 100 decigrams. */
export const DECIGRAMS_IN_DECAGRAM = Decigrams.DECAGRAM;
/** One gram (g) equals 10 decigrams. */
export const DECIGRAMS_IN_GRAM = Decigrams.GRAM;
/** One centigram (cg) equals 0.1 decigrams. */
export const DECIGRAMS_IN_CENTIGRAM = Decigrams.CENTIGRAM;
/** One milligram (mg) equals 0.01 decigrams. */
export const DECIGRAMS_IN_MILLIGRAM = Decigrams.MILLIGRAM;
/** One microgram (µg) equals 0.00001 decigrams. */
export const DECIGRAMS_IN_MICROGRAM = Decigrams.MICROGRAM;
/** One nanogram (ng) equals 1e-8 decigrams. */
export const DECIGRAMS_IN_NANOGRAM = Decigrams.NANOGRAM;
/** One picogram (pg) equals 1e-11 decigrams. */
export const DECIGRAMS_IN_PICOGRAM = Decigrams.PICOGRAM;
/** One femtogram (fg) equals 1e-14 decigrams. */
export const DECIGRAMS_IN_FEMTOGRAM = Decigrams.FEMTOGRAM;
/** One attogram (ag) equals 1e-17 decigrams. */
export const DECIGRAMS_IN_ATTOGRAM = Decigrams.ATTOGRAM;
/** One long ton (UK) equals 10,160,469.088 decigrams. */
export const DECIGRAMS_IN_LONG_TON = Decigrams.LONG_TON;
/** One short ton (US) equals 9,071,847.4 decigrams. */
export const DECIGRAMS_IN_SHORT_TON = Decigrams.SHORT_TON;
/** One stone (st) equals 63,502.9318 decigrams. */
export const DECIGRAMS_IN_STONE = Decigrams.STONE;
/** One pound (lb) equals 4,535.9237 decigrams. */
export const DECIGRAMS_IN_POUND = Decigrams.POUND;
/** One ounce (oz) equals 283.49523125 decigrams. */
export const DECIGRAMS_IN_OUNCE = Decigrams.OUNCE;
/** One dram (dr) equals 17.718451953125 decigrams. */
export const DECIGRAMS_IN_DRAM = Decigrams.DRAM;
/** One grain (gr) equals 0.6479891 decigrams. */
export const DECIGRAMS_IN_GRAIN = Decigrams.GRAIN;
/** One carat (ct) equals 2 decigrams. */
export const DECIGRAMS_IN_CARAT = Decigrams.CARAT;
/** One troy ounce (oz t) equals 311.034768 decigrams. */
export const DECIGRAMS_IN_TROY_OUNCE = Decigrams.TROY_OUNCE;
/** One dalton (Da) is approximately 1.66053906892e-23 decigrams. */
export const DECIGRAMS_IN_DALTON = Decigrams.DALTON;
