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
  TONNE = 1e24,
  /** One kilogram (kg). */
  KILOGRAM = 1e21,
  /** One hectogram (hg). */
  HECTOGRAM = 100_000_000_000_000_000_000,
  /** One decagram (dag). */
  DECAGRAM = 10_000_000_000_000_000_000,
  /** One gram (g). */
  GRAM = 1_000_000_000_000_000_000,
  /** One decigram (dg). */
  DECIGRAM = 100_000_000_000_000_000,
  /** One centigram (cg). */
  CENTIGRAM = 10_000_000_000_000_000,
  /** One milligram (mg). */
  MILLIGRAM = 1_000_000_000_000_000,
  /** One microgram (µg). */
  MICROGRAM = 1_000_000_000_000,
  /** One nanogram (ng). */
  NANOGRAM = 1_000_000_000,
  /** One picogram (pg). */
  PICOGRAM = 1_000_000,
  /** One femtogram (fg). */
  FEMTOGRAM = 1000,
  /** One long ton (UK). */
  LONG_TON = 1.0160469088e24,
  /** One short ton (US). */
  SHORT_TON = 9.0718474e23,
  /** One stone (st). */
  STONE = 6.35029318e21,
  /** One pound (lb). */
  POUND = 453_592_370_000_000_000_000,
  /** One ounce (oz). */
  OUNCE = 28_349_523_125_000_000_000,
  /** One dram (dr). */
  DRAM = 1_771_845_195_312_500_000,
  /** One grain (gr). */
  GRAIN = 64_798_910_000_000_000,
  /** One carat (ct). */
  CARAT = 200_000_000_000_000_000,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 31_103_476_800_000_000_000,
  /** One dalton (Da). */
  DALTON = 0.00000166053906892,
}

/** One tonne (t) equals 1e24 attograms. */
export const ATTOGRAMS_IN_TONNE = Attograms.TONNE;
/** One kilogram (kg) equals 1e21 attograms. */
export const ATTOGRAMS_IN_KILOGRAM = Attograms.KILOGRAM;
/** One hectogram (hg) equals 100,000,000,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_HECTOGRAM = Attograms.HECTOGRAM;
/** One decagram (dag) equals 10,000,000,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_DECAGRAM = Attograms.DECAGRAM;
/** One gram (g) equals 1,000,000,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_GRAM = Attograms.GRAM;
/** One decigram (dg) equals 100,000,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_DECIGRAM = Attograms.DECIGRAM;
/** One centigram (cg) equals 10,000,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_CENTIGRAM = Attograms.CENTIGRAM;
/** One milligram (mg) equals 1,000,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_MILLIGRAM = Attograms.MILLIGRAM;
/** One microgram (µg) equals 1,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_MICROGRAM = Attograms.MICROGRAM;
/** One nanogram (ng) equals 1,000,000,000 attograms. */
export const ATTOGRAMS_IN_NANOGRAM = Attograms.NANOGRAM;
/** One picogram (pg) equals 1,000,000 attograms. */
export const ATTOGRAMS_IN_PICOGRAM = Attograms.PICOGRAM;
/** One femtogram (fg) equals 1,000 attograms. */
export const ATTOGRAMS_IN_FEMTOGRAM = Attograms.FEMTOGRAM;
/** One long ton (UK) equals 1.0160469088e24 attograms. */
export const ATTOGRAMS_IN_LONG_TON = Attograms.LONG_TON;
/** One short ton (US) equals 9.0718474e23 attograms. */
export const ATTOGRAMS_IN_SHORT_TON = Attograms.SHORT_TON;
/** One stone (st) equals 6.35029318e21 attograms. */
export const ATTOGRAMS_IN_STONE = Attograms.STONE;
/** One pound (lb) equals 453,592,370,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_POUND = Attograms.POUND;
/** One ounce (oz) equals 28,349,523,125,000,000,000 attograms. */
export const ATTOGRAMS_IN_OUNCE = Attograms.OUNCE;
/** One dram (dr) equals 1,771,845,195,312,500,000 attograms. */
export const ATTOGRAMS_IN_DRAM = Attograms.DRAM;
/** One grain (gr) equals 64,798,910,000,000,000 attograms. */
export const ATTOGRAMS_IN_GRAIN = Attograms.GRAIN;
/** One carat (ct) equals 200,000,000,000,000,000 attograms. */
export const ATTOGRAMS_IN_CARAT = Attograms.CARAT;
/** One troy ounce (oz t) equals 31,103,476,800,000,000,000 attograms. */
export const ATTOGRAMS_IN_TROY_OUNCE = Attograms.TROY_OUNCE;
/** One dalton (Da) is approximately 0.00000166053906892 attograms. */
export const ATTOGRAMS_IN_DALTON = Attograms.DALTON;
