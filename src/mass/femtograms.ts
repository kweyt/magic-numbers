/** One tonne (t) equals 1e21 femtograms. */
export const FEMTOGRAMS_IN_TONNE = 1e21;
/** One kilogram (kg) equals 1,000,000,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_KILOGRAM = 1_000_000_000_000_000_000;
/** One hectogram (hg) equals 100,000,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_HECTOGRAM = 100_000_000_000_000_000;
/** One decagram (dag) equals 10,000,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_DECAGRAM = 10_000_000_000_000_000;
/** One gram (g) equals 1,000,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_GRAM = 1_000_000_000_000_000;
/** One decigram (dg) equals 100,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_DECIGRAM = 100_000_000_000_000;
/** One centigram (cg) equals 10,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_CENTIGRAM = 10_000_000_000_000;
/** One milligram (mg) equals 1,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_MILLIGRAM = 1_000_000_000_000;
/** One microgram (µg) equals 1,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_MICROGRAM = 1_000_000_000;
/** One nanogram (ng) equals 1,000,000 femtograms. */
export const FEMTOGRAMS_IN_NANOGRAM = 1_000_000;
/** One picogram (pg) equals 1,000 femtograms. */
export const FEMTOGRAMS_IN_PICOGRAM = 1000;
/** One attogram (ag) equals 0.001 femtograms. */
export const FEMTOGRAMS_IN_ATTOGRAM = 0.001;
/** One long ton (UK) equals 1.0160469088e21 femtograms. */
export const FEMTOGRAMS_IN_LONG_TON = 1.0160469088e21;
/** One short ton (US) equals 907,184,740,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_SHORT_TON = 907_184_740_000_000_000_000;
/** One stone (st) equals 6,350,293,180,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_STONE = 6_350_293_180_000_000_000;
/** One pound (lb) equals 453,592,370,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_POUND = 453_592_370_000_000_000;
/** One ounce (oz) equals 28,349,523,125,000,000 femtograms. */
export const FEMTOGRAMS_IN_OUNCE = 28_349_523_125_000_000;
/** One dram (dr) equals 1,771,845,195,312,500 femtograms. */
export const FEMTOGRAMS_IN_DRAM = 1_771_845_195_312_500;
/** One grain (gr) equals 64,798,910,000,000 femtograms. */
export const FEMTOGRAMS_IN_GRAIN = 64_798_910_000_000;
/** One carat (ct) equals 200,000,000,000,000 femtograms. */
export const FEMTOGRAMS_IN_CARAT = 200_000_000_000_000;
/** One troy ounce (oz t) equals 31,103,476,800,000,000 femtograms. */
export const FEMTOGRAMS_IN_TROY_OUNCE = 31_103_476_800_000_000;
/** One dalton (Da) is approximately 1.66053906892e-9 femtograms. */
export const FEMTOGRAMS_IN_DALTON = 1.66053906892e-9;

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
  TONNE = FEMTOGRAMS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = FEMTOGRAMS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = FEMTOGRAMS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = FEMTOGRAMS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = FEMTOGRAMS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = FEMTOGRAMS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = FEMTOGRAMS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = FEMTOGRAMS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = FEMTOGRAMS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = FEMTOGRAMS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = FEMTOGRAMS_IN_PICOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = FEMTOGRAMS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = FEMTOGRAMS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = FEMTOGRAMS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = FEMTOGRAMS_IN_STONE,
  /** One pound (lb). */
  POUND = FEMTOGRAMS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = FEMTOGRAMS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = FEMTOGRAMS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = FEMTOGRAMS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = FEMTOGRAMS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = FEMTOGRAMS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = FEMTOGRAMS_IN_DALTON,
}
