/** One tonne (t) equals 1e24 attograms. */
export const ATTOGRAMS_IN_TONNE = 1e24;
/** One kilogram (kg) equals 1e21 attograms. */
export const ATTOGRAMS_IN_KILOGRAM = 1e21;
/** One hectogram (hg) equals 100,000,000,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_HECTOGRAM = 100_000_000_000_000_000_000;
/** One decagram (dag) equals 10,000,000,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_DECAGRAM = 10_000_000_000_000_000_000;
/** One gram (g) equals 1,000,000,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_GRAM = 1_000_000_000_000_000_000;
/** One decigram (dg) equals 100,000,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_DECIGRAM = 100_000_000_000_000_000;
/** One centigram (cg) equals 10,000,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_CENTIGRAM = 10_000_000_000_000_000;
/** One milligram (mg) equals 1,000,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_MILLIGRAM = 1_000_000_000_000_000;
/** One microgram (µg) equals 1,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_MICROGRAM = 1_000_000_000_000;
/** One nanogram (ng) equals 1,000,000,000 attograms. */
export const ATTOGRAMS_IN_NANOGRAM = 1_000_000_000;
/** One picogram (pg) equals 1,000,000 attograms. */
export const ATTOGRAMS_IN_PICOGRAM = 1_000_000;
/** One femtogram (fg) equals 1,000 attograms. */
export const ATTOGRAMS_IN_FEMTOGRAM = 1000;
/** One long ton (UK) equals 1.0160469088e24 attograms. */
export const ATTOGRAMS_IN_LONG_TON = 1.0160469088e24;
/** One short ton (US) equals 9.0718474e23 attograms. */
export const ATTOGRAMS_IN_SHORT_TON = 9.0718474e23;
/** One stone (st) equals 6.35029318e21 attograms. */
export const ATTOGRAMS_IN_STONE = 6.35029318e21;
/** One pound (lb) equals 453,592,370,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_POUND = 453_592_370_000_000_000_000;
/** One ounce (oz) equals 28,349,523,125,000,000,000 attograms. */
export const ATTOGRAMS_IN_OUNCE = 28_349_523_125_000_000_000;
/** One dram (dr) equals 1,771,845,195,312,500,000 attograms. */
export const ATTOGRAMS_IN_DRAM = 1_771_845_195_312_500_000;
/** One grain (gr) equals 64,798,910,000,000,000 attograms. */
export const ATTOGRAMS_IN_GRAIN = 64_798_910_000_000_000;
/** One carat (ct) equals 200,000,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_CARAT = 200_000_000_000_000_000;
/** One troy ounce (oz t) equals 31,103,476,800,000,000,000 attograms. */
export const ATTOGRAMS_IN_TROY_OUNCE = 31_103_476_800_000_000_000;
/** One dalton (Da) is approximately 0.00000166053906892 attograms. */
export const ATTOGRAMS_IN_DALTON = 0.00000166053906892;

/**
 * Masses expressed in attograms (ag).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Attograms } from "magic-numbers/mass/attograms";
 *
 * const factor = Attograms.GRAM; // 1_000_000_000_000_000_000
 * ```
 */
export enum Attograms {
  /** One tonne (t). */
  TONNE = ATTOGRAMS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = ATTOGRAMS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = ATTOGRAMS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = ATTOGRAMS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = ATTOGRAMS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = ATTOGRAMS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = ATTOGRAMS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = ATTOGRAMS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = ATTOGRAMS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = ATTOGRAMS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = ATTOGRAMS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = ATTOGRAMS_IN_FEMTOGRAM,
  /** One long ton (UK). */
  LONG_TON = ATTOGRAMS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = ATTOGRAMS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = ATTOGRAMS_IN_STONE,
  /** One pound (lb). */
  POUND = ATTOGRAMS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = ATTOGRAMS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = ATTOGRAMS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = ATTOGRAMS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = ATTOGRAMS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = ATTOGRAMS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = ATTOGRAMS_IN_DALTON,
}
