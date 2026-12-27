/** One tonne (t) equals 10,000,000 decigrams. */
export const DECIGRAMS_IN_TONNE = 10_000_000;
/** One kilogram (kg) equals 10,000 decigrams. */
export const DECIGRAMS_IN_KILOGRAM = 10_000;
/** One hectogram (hg) equals 1,000 decigrams. */
export const DECIGRAMS_IN_HECTOGRAM = 1000;
/** One decagram (dag) equals 100 decigrams. */
export const DECIGRAMS_IN_DECAGRAM = 100;
/** One gram (g) equals 10 decigrams. */
export const DECIGRAMS_IN_GRAM = 10;
/** One centigram (cg) equals 0.1 decigrams. */
export const DECIGRAMS_IN_CENTIGRAM = 0.1;
/** One milligram (mg) equals 0.01 decigrams. */
export const DECIGRAMS_IN_MILLIGRAM = 0.01;
/** One microgram (µg) equals 0.00001 decigrams. */
export const DECIGRAMS_IN_MICROGRAM = 0.00001;
/** One nanogram (ng) equals 1e-8 decigrams. */
export const DECIGRAMS_IN_NANOGRAM = 1e-8;
/** One picogram (pg) equals 1e-11 decigrams. */
export const DECIGRAMS_IN_PICOGRAM = 1e-11;
/** One femtogram (fg) equals 1e-14 decigrams. */
export const DECIGRAMS_IN_FEMTOGRAM = 1e-14;
/** One attogram (ag) equals 1e-17 decigrams. */
export const DECIGRAMS_IN_ATTOGRAM = 1e-17;
/** One long ton (UK) equals 10,160,469.088 decigrams. */
export const DECIGRAMS_IN_LONG_TON = 10_160_469.088;
/** One short ton (US) equals 9,071,847.4 decigrams. */
export const DECIGRAMS_IN_SHORT_TON = 9_071_847.4;
/** One stone (st) equals 63,502.9318 decigrams. */
export const DECIGRAMS_IN_STONE = 63_502.9318;
/** One pound (lb) equals 4,535.9237 decigrams. */
export const DECIGRAMS_IN_POUND = 4535.9237;
/** One ounce (oz) equals 283.49523125 decigrams. */
export const DECIGRAMS_IN_OUNCE = 283.49523125;
/** One dram (dr) equals 17.718451953125 decigrams. */
export const DECIGRAMS_IN_DRAM = 17.718451953125;
/** One grain (gr) equals 0.6479891 decigrams. */
export const DECIGRAMS_IN_GRAIN = 0.6479891;
/** One carat (ct) equals 2 decigrams. */
export const DECIGRAMS_IN_CARAT = 2;
/** One troy ounce (oz t) equals 311.034768 decigrams. */
export const DECIGRAMS_IN_TROY_OUNCE = 311.034768;
/** One dalton (Da) is approximately 1.66053906892e-23 decigrams. */
export const DECIGRAMS_IN_DALTON = 1.66053906892e-23;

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
  TONNE = DECIGRAMS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = DECIGRAMS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = DECIGRAMS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = DECIGRAMS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = DECIGRAMS_IN_GRAM,
  /** One centigram (cg). */
  CENTIGRAM = DECIGRAMS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = DECIGRAMS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = DECIGRAMS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = DECIGRAMS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = DECIGRAMS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = DECIGRAMS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = DECIGRAMS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = DECIGRAMS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = DECIGRAMS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = DECIGRAMS_IN_STONE,
  /** One pound (lb). */
  POUND = DECIGRAMS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = DECIGRAMS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = DECIGRAMS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = DECIGRAMS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = DECIGRAMS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = DECIGRAMS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = DECIGRAMS_IN_DALTON,
}
