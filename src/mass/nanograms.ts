/** One tonne (t) equals 1,000,000,000,000,000 nanograms. */
export const NANOGRAMS_IN_TONNE = 1_000_000_000_000_000;
/** One kilogram (kg) equals 1,000,000,000,000 nanograms. */
export const NANOGRAMS_IN_KILOGRAM = 1_000_000_000_000;
/** One hectogram (hg) equals 100,000,000,000 nanograms. */
export const NANOGRAMS_IN_HECTOGRAM = 100_000_000_000;
/** One decagram (dag) equals 10,000,000,000 nanograms. */
export const NANOGRAMS_IN_DECAGRAM = 10_000_000_000;
/** One gram (g) equals 1,000,000,000 nanograms. */
export const NANOGRAMS_IN_GRAM = 1_000_000_000;
/** One decigram (dg) equals 100,000,000 nanograms. */
export const NANOGRAMS_IN_DECIGRAM = 100_000_000;
/** One centigram (cg) equals 10,000,000 nanograms. */
export const NANOGRAMS_IN_CENTIGRAM = 10_000_000;
/** One milligram (mg) equals 1,000,000 nanograms. */
export const NANOGRAMS_IN_MILLIGRAM = 1_000_000;
/** One microgram (µg) equals 1,000 nanograms. */
export const NANOGRAMS_IN_MICROGRAM = 1000;
/** One picogram (pg) equals 0.001 nanograms. */
export const NANOGRAMS_IN_PICOGRAM = 0.001;
/** One femtogram (fg) equals 0.000001 nanograms. */
export const NANOGRAMS_IN_FEMTOGRAM = 0.000001;
/** One attogram (ag) equals 1e-9 nanograms. */
export const NANOGRAMS_IN_ATTOGRAM = 1e-9;
/** One long ton (UK) equals 1,016,046,908,800,000 nanograms. */
export const NANOGRAMS_IN_LONG_TON = 1_016_046_908_800_000;
/** One short ton (US) equals 907,184,740,000,000 nanograms. */
export const NANOGRAMS_IN_SHORT_TON = 907_184_740_000_000;
/** One stone (st) equals 6,350,293,180,000 nanograms. */
export const NANOGRAMS_IN_STONE = 6_350_293_180_000;
/** One pound (lb) equals 453,592,370,000 nanograms. */
export const NANOGRAMS_IN_POUND = 453_592_370_000;
/** One ounce (oz) equals 28,349,523,125 nanograms. */
export const NANOGRAMS_IN_OUNCE = 28_349_523_125;
/** One dram (dr) equals 1,771,845,195.3125 nanograms. */
export const NANOGRAMS_IN_DRAM = 1_771_845_195.3125;
/** One grain (gr) equals 64,798,910 nanograms. */
export const NANOGRAMS_IN_GRAIN = 64_798_910;
/** One carat (ct) equals 200,000,000 nanograms. */
export const NANOGRAMS_IN_CARAT = 200_000_000;
/** One troy ounce (oz t) equals 31,103,476,800 nanograms. */
export const NANOGRAMS_IN_TROY_OUNCE = 31_103_476_800;
/** One dalton (Da) is approximately 1.66053906892e-15 nanograms. */
export const NANOGRAMS_IN_DALTON = 1.66053906892e-15;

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
  TONNE = NANOGRAMS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = NANOGRAMS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = NANOGRAMS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = NANOGRAMS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = NANOGRAMS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = NANOGRAMS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = NANOGRAMS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = NANOGRAMS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = NANOGRAMS_IN_MICROGRAM,
  /** One picogram (pg). */
  PICOGRAM = NANOGRAMS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = NANOGRAMS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = NANOGRAMS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = NANOGRAMS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = NANOGRAMS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = NANOGRAMS_IN_STONE,
  /** One pound (lb). */
  POUND = NANOGRAMS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = NANOGRAMS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = NANOGRAMS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = NANOGRAMS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = NANOGRAMS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = NANOGRAMS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = NANOGRAMS_IN_DALTON,
}
