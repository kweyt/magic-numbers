/**
 * Masses expressed in femtograms (fg).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Femtograms } from "magic-numbers/mass/femtograms";
 *
 * const factor = Femtograms.GRAM; // 1_000_000_000_000_000
 * ```
 */
export enum Femtograms {
  /** One tonne (t). */
  TONNE = 1e21,
  /** One kilogram (kg). */
  KILOGRAM = 1_000_000_000_000_000_000,
  /** One hectogram (hg). */
  HECTOGRAM = 100_000_000_000_000_000,
  /** One decagram (dag). */
  DECAGRAM = 10_000_000_000_000_000,
  /** One gram (g). */
  GRAM = 1_000_000_000_000_000,
  /** One decigram (dg). */
  DECIGRAM = 100_000_000_000_000,
  /** One centigram (cg). */
  CENTIGRAM = 10_000_000_000_000,
  /** One milligram (mg). */
  MILLIGRAM = 1_000_000_000_000,
  /** One microgram (µg). */
  MICROGRAM = 1_000_000_000,
  /** One nanogram (ng). */
  NANOGRAM = 1_000_000,
  /** One picogram (pg). */
  PICOGRAM = 1000,
  /** One attogram (ag). */
  ATTOGRAM = 0.001,
  /** One long ton (UK). */
  LONG_TON = 1.0160469088e21,
  /** One short ton (US). */
  SHORT_TON = 907_184_740_000_000_000_000,
  /** One stone (st). */
  STONE = 6_350_293_180_000_000_000,
  /** One pound (lb). */
  POUND = 453_592_370_000_000_000,
  /** One ounce (oz). */
  OUNCE = 28_349_523_125_000_000,
  /** One dram (dr). */
  DRAM = 1_771_845_195_312_500,
  /** One grain (gr). */
  GRAIN = 64_798_910_000_000,
  /** One carat (ct). */
  CARAT = 200_000_000_000_000,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 31_103_476_800_000_000,
  /** One dalton (Da). */
  DALTON = 1.66053906892e-9,
}

/** One tonne (t) equals 1e21 femtograms. */
export const FEMTOGRAMS_IN_TONNE = Femtograms.TONNE;
/** One kilogram (kg) equals 1,000,000,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_KILOGRAM = Femtograms.KILOGRAM;
/** One hectogram (hg) equals 100,000,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_HECTOGRAM = Femtograms.HECTOGRAM;
/** One decagram (dag) equals 10,000,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_DECAGRAM = Femtograms.DECAGRAM;
/** One gram (g) equals 1,000,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_GRAM = Femtograms.GRAM;
/** One decigram (dg) equals 100,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_DECIGRAM = Femtograms.DECIGRAM;
/** One centigram (cg) equals 10,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_CENTIGRAM = Femtograms.CENTIGRAM;
/** One milligram (mg) equals 1,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_MILLIGRAM = Femtograms.MILLIGRAM;
/** One microgram (µg) equals 1,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_MICROGRAM = Femtograms.MICROGRAM;
/** One nanogram (ng) equals 1,000,000 femtograms. */
export const FEMTOGRAMS_IN_NANOGRAM = Femtograms.NANOGRAM;
/** One picogram (pg) equals 1,000 femtograms. */
export const FEMTOGRAMS_IN_PICOGRAM = Femtograms.PICOGRAM;
/** One attogram (ag) equals 0.001 femtograms. */
export const FEMTOGRAMS_IN_ATTOGRAM = Femtograms.ATTOGRAM;
/** One long ton (UK) equals 1.0160469088e21 femtograms. */
export const FEMTOGRAMS_IN_LONG_TON = Femtograms.LONG_TON;
/** One short ton (US) equals 907,184,740,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_SHORT_TON = Femtograms.SHORT_TON;
/** One stone (st) equals 6,350,293,180,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_STONE = Femtograms.STONE;
/** One pound (lb) equals 453,592,370,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_POUND = Femtograms.POUND;
/** One ounce (oz) equals 28,349,523,125,000,000 femtograms. */
export const FEMTOGRAMS_IN_OUNCE = Femtograms.OUNCE;
/** One dram (dr) equals 1,771,845,195,312,500 femtograms. */
export const FEMTOGRAMS_IN_DRAM = Femtograms.DRAM;
/** One grain (gr) equals 64,798,910,000,000 femtograms. */
export const FEMTOGRAMS_IN_GRAIN = Femtograms.GRAIN;
/** One carat (ct) equals 200,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_CARAT = Femtograms.CARAT;
/** One troy ounce (oz t) equals 31,103,476,800,000,000 femtograms. */
export const FEMTOGRAMS_IN_TROY_OUNCE = Femtograms.TROY_OUNCE;
/** One dalton (Da) is approximately 1.66053906892e-9 femtograms. */
export const FEMTOGRAMS_IN_DALTON = Femtograms.DALTON;
