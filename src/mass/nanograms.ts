/**
 * Masses expressed in nanograms (ng).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Nanograms } from "magic-numbers/mass/nanograms";
 *
 * const factor = Nanograms.GRAM; // 1_000_000_000
 * ```
 */
export enum Nanograms {
  /** One tonne (t). */
  TONNE = 1_000_000_000_000_000,
  /** One kilogram (kg). */
  KILOGRAM = 1_000_000_000_000,
  /** One hectogram (hg). */
  HECTOGRAM = 100_000_000_000,
  /** One decagram (dag). */
  DECAGRAM = 10_000_000_000,
  /** One gram (g). */
  GRAM = 1_000_000_000,
  /** One decigram (dg). */
  DECIGRAM = 100_000_000,
  /** One centigram (cg). */
  CENTIGRAM = 10_000_000,
  /** One milligram (mg). */
  MILLIGRAM = 1_000_000,
  /** One microgram (µg). */
  MICROGRAM = 1000,
  /** One picogram (pg). */
  PICOGRAM = 0.001,
  /** One femtogram (fg). */
  FEMTOGRAM = 0.000001,
  /** One attogram (ag). */
  ATTOGRAM = 1e-9,
  /** One long ton (UK). */
  LONG_TON = 1_016_046_908_800_000,
  /** One short ton (US). */
  SHORT_TON = 907_184_740_000_000,
  /** One stone (st). */
  STONE = 6_350_293_180_000,
  /** One pound (lb). */
  POUND = 453_592_370_000,
  /** One ounce (oz). */
  OUNCE = 28_349_523_125,
  /** One dram (dr). */
  DRAM = 1_771_845_195.3125,
  /** One grain (gr). */
  GRAIN = 64_798_910,
  /** One carat (ct). */
  CARAT = 200_000_000,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 31_103_476_800,
  /** One dalton (Da). */
  DALTON = 1.66053906892e-15,
}

/** One tonne (t) equals 1,000,000,000,000,000 nanograms. */
export const NANOGRAMS_IN_TONNE = Nanograms.TONNE;
/** One kilogram (kg) equals 1,000,000,000,000 nanograms. */
export const NANOGRAMS_IN_KILOGRAM = Nanograms.KILOGRAM;
/** One hectogram (hg) equals 100,000,000,000 nanograms. */
export const NANOGRAMS_IN_HECTOGRAM = Nanograms.HECTOGRAM;
/** One decagram (dag) equals 10,000,000,000 nanograms. */
export const NANOGRAMS_IN_DECAGRAM = Nanograms.DECAGRAM;
/** One gram (g) equals 1,000,000,000 nanograms. */
export const NANOGRAMS_IN_GRAM = Nanograms.GRAM;
/** One decigram (dg) equals 100,000,000 nanograms. */
export const NANOGRAMS_IN_DECIGRAM = Nanograms.DECIGRAM;
/** One centigram (cg) equals 10,000,000 nanograms. */
export const NANOGRAMS_IN_CENTIGRAM = Nanograms.CENTIGRAM;
/** One milligram (mg) equals 1,000,000 nanograms. */
export const NANOGRAMS_IN_MILLIGRAM = Nanograms.MILLIGRAM;
/** One microgram (µg) equals 1,000 nanograms. */
export const NANOGRAMS_IN_MICROGRAM = Nanograms.MICROGRAM;
/** One picogram (pg) equals 0.001 nanograms. */
export const NANOGRAMS_IN_PICOGRAM = Nanograms.PICOGRAM;
/** One femtogram (fg) equals 0.000001 nanograms. */
export const NANOGRAMS_IN_FEMTOGRAM = Nanograms.FEMTOGRAM;
/** One attogram (ag) equals 1e-9 nanograms. */
export const NANOGRAMS_IN_ATTOGRAM = Nanograms.ATTOGRAM;
/** One long ton (UK) equals 1,016,046,908,800,000 nanograms. */
export const NANOGRAMS_IN_LONG_TON = Nanograms.LONG_TON;
/** One short ton (US) equals 907,184,740,000,000 nanograms. */
export const NANOGRAMS_IN_SHORT_TON = Nanograms.SHORT_TON;
/** One stone (st) equals 6,350,293,180,000 nanograms. */
export const NANOGRAMS_IN_STONE = Nanograms.STONE;
/** One pound (lb) equals 453,592,370,000 nanograms. */
export const NANOGRAMS_IN_POUND = Nanograms.POUND;
/** One ounce (oz) equals 28,349,523,125 nanograms. */
export const NANOGRAMS_IN_OUNCE = Nanograms.OUNCE;
/** One dram (dr) equals 1,771,845,195.3125 nanograms. */
export const NANOGRAMS_IN_DRAM = Nanograms.DRAM;
/** One grain (gr) equals 64,798,910 nanograms. */
export const NANOGRAMS_IN_GRAIN = Nanograms.GRAIN;
/** One carat (ct) equals 200,000,000 nanograms. */
export const NANOGRAMS_IN_CARAT = Nanograms.CARAT;
/** One troy ounce (oz t) equals 31,103,476,800 nanograms. */
export const NANOGRAMS_IN_TROY_OUNCE = Nanograms.TROY_OUNCE;
/** One dalton (Da) is approximately 1.66053906892e-15 nanograms. */
export const NANOGRAMS_IN_DALTON = Nanograms.DALTON;
