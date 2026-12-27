/** One tonne (t) equals 1,000,000,000,000,000,000 picograms. */
export const PICOGRAMS_IN_TONNE = 1_000_000_000_000_000_000;
/** One kilogram (kg) equals 1,000,000,000,000,000 picograms. */
export const PICOGRAMS_IN_KILOGRAM = 1_000_000_000_000_000;
/** One hectogram (hg) equals 100,000,000,000,000 picograms. */
export const PICOGRAMS_IN_HECTOGRAM = 100_000_000_000_000;
/** One decagram (dag) equals 10,000,000,000,000 picograms. */
export const PICOGRAMS_IN_DECAGRAM = 10_000_000_000_000;
/** One gram (g) equals 1,000,000,000,000 picograms. */
export const PICOGRAMS_IN_GRAM = 1_000_000_000_000;
/** One decigram (dg) equals 100,000,000,000 picograms. */
export const PICOGRAMS_IN_DECIGRAM = 100_000_000_000;
/** One centigram (cg) equals 10,000,000,000 picograms. */
export const PICOGRAMS_IN_CENTIGRAM = 10_000_000_000;
/** One milligram (mg) equals 1,000,000,000 picograms. */
export const PICOGRAMS_IN_MILLIGRAM = 1_000_000_000;
/** One microgram (µg) equals 1,000,000 picograms. */
export const PICOGRAMS_IN_MICROGRAM = 1_000_000;
/** One nanogram (ng) equals 1,000 picograms. */
export const PICOGRAMS_IN_NANOGRAM = 1000;
/** One femtogram (fg) equals 0.001 picograms. */
export const PICOGRAMS_IN_FEMTOGRAM = 0.001;
/** One attogram (ag) equals 0.000001 picograms. */
export const PICOGRAMS_IN_ATTOGRAM = 0.000001;
/** One long ton (UK) equals 1,016,046,908,800,000,000 picograms. */
export const PICOGRAMS_IN_LONG_TON = 1_016_046_908_800_000_000;
/** One short ton (US) equals 907,184,740,000,000,000 picograms. */
export const PICOGRAMS_IN_SHORT_TON = 907_184_740_000_000_000;
/** One stone (st) equals 6,350,293,180,000,000 picograms. */
export const PICOGRAMS_IN_STONE = 6_350_293_180_000_000;
/** One pound (lb) equals 453,592,370,000,000 picograms. */
export const PICOGRAMS_IN_POUND = 453_592_370_000_000;
/** One ounce (oz) equals 28,349,523,125,000 picograms. */
export const PICOGRAMS_IN_OUNCE = 28_349_523_125_000;
/** One dram (dr) equals 1,771,845,195,312.5 picograms. */
export const PICOGRAMS_IN_DRAM = 1_771_845_195_312.5;
/** One grain (gr) equals 64,798,910,000 picograms. */
export const PICOGRAMS_IN_GRAIN = 64_798_910_000;
/** One carat (ct) equals 200,000,000,000 picograms. */
export const PICOGRAMS_IN_CARAT = 200_000_000_000;
/** One troy ounce (oz t) equals 31,103,476,800,000 picograms. */
export const PICOGRAMS_IN_TROY_OUNCE = 31_103_476_800_000;
/** One dalton (Da) is approximately 1.66053906892e-12 picograms. */
export const PICOGRAMS_IN_DALTON = 1.66053906892e-12;

/**
 * Masses expressed in picograms (pg).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Picograms } from "magic-numbers/mass/picograms";
 *
 * const factor = Picograms.GRAM; // 1_000_000_000_000
 * ```
 */
export enum Picograms {
  /** One tonne (t). */
  TONNE = PICOGRAMS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = PICOGRAMS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = PICOGRAMS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = PICOGRAMS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = PICOGRAMS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = PICOGRAMS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = PICOGRAMS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = PICOGRAMS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = PICOGRAMS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = PICOGRAMS_IN_NANOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = PICOGRAMS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = PICOGRAMS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = PICOGRAMS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = PICOGRAMS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = PICOGRAMS_IN_STONE,
  /** One pound (lb). */
  POUND = PICOGRAMS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = PICOGRAMS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = PICOGRAMS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = PICOGRAMS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = PICOGRAMS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = PICOGRAMS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = PICOGRAMS_IN_DALTON,
}
