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
  TONNE = 1_000_000_000_000_000_000,
  /** One kilogram (kg). */
  KILOGRAM = 1_000_000_000_000_000,
  /** One hectogram (hg). */
  HECTOGRAM = 100_000_000_000_000,
  /** One decagram (dag). */
  DECAGRAM = 10_000_000_000_000,
  /** One gram (g). */
  GRAM = 1_000_000_000_000,
  /** One decigram (dg). */
  DECIGRAM = 100_000_000_000,
  /** One centigram (cg). */
  CENTIGRAM = 10_000_000_000,
  /** One milligram (mg). */
  MILLIGRAM = 1_000_000_000,
  /** One microgram (µg). */
  MICROGRAM = 1_000_000,
  /** One nanogram (ng). */
  NANOGRAM = 1000,
  /** One femtogram (fg). */
  FEMTOGRAM = 0.001,
  /** One attogram (ag). */
  ATTOGRAM = 0.000001,
  /** One long ton (UK). */
  LONG_TON = 1_016_046_908_800_000_000,
  /** One short ton (US). */
  SHORT_TON = 907_184_740_000_000_000,
  /** One stone (st). */
  STONE = 6_350_293_180_000_000,
  /** One pound (lb). */
  POUND = 453_592_370_000_000,
  /** One ounce (oz). */
  OUNCE = 28_349_523_125_000,
  /** One dram (dr). */
  DRAM = 1_771_845_195_312.5,
  /** One grain (gr). */
  GRAIN = 64_798_910_000,
  /** One carat (ct). */
  CARAT = 200_000_000_000,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 31_103_476_800_000,
  /** One dalton (Da). */
  DALTON = 1.66053906892e-12,
}

/** One tonne (t) equals 1,000,000,000,000,000,000 picograms. */
export const PICOGRAMS_IN_TONNE = Picograms.TONNE;
/** One kilogram (kg) equals 1,000,000,000,000,000 picograms. */
export const PICOGRAMS_IN_KILOGRAM = Picograms.KILOGRAM;
/** One hectogram (hg) equals 100,000,000,000,000 picograms. */
export const PICOGRAMS_IN_HECTOGRAM = Picograms.HECTOGRAM;
/** One decagram (dag) equals 10,000,000,000,000 picograms. */
export const PICOGRAMS_IN_DECAGRAM = Picograms.DECAGRAM;
/** One gram (g) equals 1,000,000,000,000 picograms. */
export const PICOGRAMS_IN_GRAM = Picograms.GRAM;
/** One decigram (dg) equals 100,000,000,000 picograms. */
export const PICOGRAMS_IN_DECIGRAM = Picograms.DECIGRAM;
/** One centigram (cg) equals 10,000,000,000 picograms. */
export const PICOGRAMS_IN_CENTIGRAM = Picograms.CENTIGRAM;
/** One milligram (mg) equals 1,000,000,000 picograms. */
export const PICOGRAMS_IN_MILLIGRAM = Picograms.MILLIGRAM;
/** One microgram (µg) equals 1,000,000 picograms. */
export const PICOGRAMS_IN_MICROGRAM = Picograms.MICROGRAM;
/** One nanogram (ng) equals 1,000 picograms. */
export const PICOGRAMS_IN_NANOGRAM = Picograms.NANOGRAM;
/** One femtogram (fg) equals 0.001 picograms. */
export const PICOGRAMS_IN_FEMTOGRAM = Picograms.FEMTOGRAM;
/** One attogram (ag) equals 0.000001 picograms. */
export const PICOGRAMS_IN_ATTOGRAM = Picograms.ATTOGRAM;
/** One long ton (UK) equals 1,016,046,908,800,000,000 picograms. */
export const PICOGRAMS_IN_LONG_TON = Picograms.LONG_TON;
/** One short ton (US) equals 907,184,740,000,000,000 picograms. */
export const PICOGRAMS_IN_SHORT_TON = Picograms.SHORT_TON;
/** One stone (st) equals 6,350,293,180,000,000 picograms. */
export const PICOGRAMS_IN_STONE = Picograms.STONE;
/** One pound (lb) equals 453,592,370,000,000 picograms. */
export const PICOGRAMS_IN_POUND = Picograms.POUND;
/** One ounce (oz) equals 28,349,523,125,000 picograms. */
export const PICOGRAMS_IN_OUNCE = Picograms.OUNCE;
/** One dram (dr) equals 1,771,845,195,312.5 picograms. */
export const PICOGRAMS_IN_DRAM = Picograms.DRAM;
/** One grain (gr) equals 64,798,910,000 picograms. */
export const PICOGRAMS_IN_GRAIN = Picograms.GRAIN;
/** One carat (ct) equals 200,000,000,000 picograms. */
export const PICOGRAMS_IN_CARAT = Picograms.CARAT;
/** One troy ounce (oz t) equals 31,103,476,800,000 picograms. */
export const PICOGRAMS_IN_TROY_OUNCE = Picograms.TROY_OUNCE;
/** One dalton (Da) is approximately 1.66053906892e-12 picograms. */
export const PICOGRAMS_IN_DALTON = Picograms.DALTON;
