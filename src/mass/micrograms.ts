/**
 * Masses expressed in micrograms (µg).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Micrograms } from "magic-numbers/mass/micrograms";
 *
 * const factor = Micrograms.GRAM; // 1_000_000
 * ```
 */
export enum Micrograms {
  /** One tonne (t). */
  TONNE = 1_000_000_000_000,
  /** One kilogram (kg). */
  KILOGRAM = 1_000_000_000,
  /** One hectogram (hg). */
  HECTOGRAM = 100_000_000,
  /** One decagram (dag). */
  DECAGRAM = 10_000_000,
  /** One gram (g). */
  GRAM = 1_000_000,
  /** One decigram (dg). */
  DECIGRAM = 100_000,
  /** One centigram (cg). */
  CENTIGRAM = 10_000,
  /** One milligram (mg). */
  MILLIGRAM = 1000,
  /** One nanogram (ng). */
  NANOGRAM = 0.001,
  /** One picogram (pg). */
  PICOGRAM = 0.000001,
  /** One femtogram (fg). */
  FEMTOGRAM = 1e-9,
  /** One attogram (ag). */
  ATTOGRAM = 1e-12,
  /** One long ton (UK). */
  LONG_TON = 1_016_046_908_800,
  /** One short ton (US). */
  SHORT_TON = 907_184_740_000,
  /** One stone (st). */
  STONE = 6_350_293_180,
  /** One pound (lb). */
  POUND = 453_592_370,
  /** One ounce (oz). */
  OUNCE = 28_349_523.125,
  /** One dram (dr). */
  DRAM = 1_771_845.1953125,
  /** One grain (gr). */
  GRAIN = 64_798.91,
  /** One carat (ct). */
  CARAT = 200_000,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 31_103_476.8,
  /** One dalton (Da). */
  DALTON = 1.66053906892e-18,
}

/** One tonne (t) equals 1,000,000,000,000 micrograms. */
export const MICROGRAMS_IN_TONNE = Micrograms.TONNE;
/** One kilogram (kg) equals 1,000,000,000 micrograms. */
export const MICROGRAMS_IN_KILOGRAM = Micrograms.KILOGRAM;
/** One hectogram (hg) equals 100,000,000 micrograms. */
export const MICROGRAMS_IN_HECTOGRAM = Micrograms.HECTOGRAM;
/** One decagram (dag) equals 10,000,000 micrograms. */
export const MICROGRAMS_IN_DECAGRAM = Micrograms.DECAGRAM;
/** One gram (g) equals 1,000,000 micrograms. */
export const MICROGRAMS_IN_GRAM = Micrograms.GRAM;
/** One decigram (dg) equals 100,000 micrograms. */
export const MICROGRAMS_IN_DECIGRAM = Micrograms.DECIGRAM;
/** One centigram (cg) equals 10,000 micrograms. */
export const MICROGRAMS_IN_CENTIGRAM = Micrograms.CENTIGRAM;
/** One milligram (mg) equals 1,000 micrograms. */
export const MICROGRAMS_IN_MILLIGRAM = Micrograms.MILLIGRAM;
/** One nanogram (ng) equals 0.001 micrograms. */
export const MICROGRAMS_IN_NANOGRAM = Micrograms.NANOGRAM;
/** One picogram (pg) equals 0.000001 micrograms. */
export const MICROGRAMS_IN_PICOGRAM = Micrograms.PICOGRAM;
/** One femtogram (fg) equals 1e-9 micrograms. */
export const MICROGRAMS_IN_FEMTOGRAM = Micrograms.FEMTOGRAM;
/** One attogram (ag) equals 1e-12 micrograms. */
export const MICROGRAMS_IN_ATTOGRAM = Micrograms.ATTOGRAM;
/** One long ton (UK) equals 1,016,046,908,800 micrograms. */
export const MICROGRAMS_IN_LONG_TON = Micrograms.LONG_TON;
/** One short ton (US) equals 907,184,740,000 micrograms. */
export const MICROGRAMS_IN_SHORT_TON = Micrograms.SHORT_TON;
/** One stone (st) equals 6,350,293,180 micrograms. */
export const MICROGRAMS_IN_STONE = Micrograms.STONE;
/** One pound (lb) equals 453,592,370 micrograms. */
export const MICROGRAMS_IN_POUND = Micrograms.POUND;
/** One ounce (oz) equals 28,349,523.125 micrograms. */
export const MICROGRAMS_IN_OUNCE = Micrograms.OUNCE;
/** One dram (dr) equals 1,771,845.1953125 micrograms. */
export const MICROGRAMS_IN_DRAM = Micrograms.DRAM;
/** One grain (gr) equals 64,798.91 micrograms. */
export const MICROGRAMS_IN_GRAIN = Micrograms.GRAIN;
/** One carat (ct) equals 200,000 micrograms. */
export const MICROGRAMS_IN_CARAT = Micrograms.CARAT;
/** One troy ounce (oz t) equals 31,103,476.8 micrograms. */
export const MICROGRAMS_IN_TROY_OUNCE = Micrograms.TROY_OUNCE;
/** One dalton (Da) is approximately 1.66053906892e-18 micrograms. */
export const MICROGRAMS_IN_DALTON = Micrograms.DALTON;
