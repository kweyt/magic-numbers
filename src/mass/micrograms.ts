/** One tonne (t) equals 1,000,000,000,000 micrograms. */
export const MICROGRAMS_IN_TONNE = 1_000_000_000_000;
/** One kilogram (kg) equals 1,000,000,000 micrograms. */
export const MICROGRAMS_IN_KILOGRAM = 1_000_000_000;
/** One hectogram (hg) equals 100,000,000 micrograms. */
export const MICROGRAMS_IN_HECTOGRAM = 100_000_000;
/** One decagram (dag) equals 10,000,000 micrograms. */
export const MICROGRAMS_IN_DECAGRAM = 10_000_000;
/** One gram (g) equals 1,000,000 micrograms. */
export const MICROGRAMS_IN_GRAM = 1_000_000;
/** One decigram (dg) equals 100,000 micrograms. */
export const MICROGRAMS_IN_DECIGRAM = 100_000;
/** One centigram (cg) equals 10,000 micrograms. */
export const MICROGRAMS_IN_CENTIGRAM = 10_000;
/** One milligram (mg) equals 1,000 micrograms. */
export const MICROGRAMS_IN_MILLIGRAM = 1000;
/** One nanogram (ng) equals 0.001 micrograms. */
export const MICROGRAMS_IN_NANOGRAM = 0.001;
/** One picogram (pg) equals 0.000001 micrograms. */
export const MICROGRAMS_IN_PICOGRAM = 0.000001;
/** One femtogram (fg) equals 1e-9 micrograms. */
export const MICROGRAMS_IN_FEMTOGRAM = 1e-9;
/** One attogram (ag) equals 1e-12 micrograms. */
export const MICROGRAMS_IN_ATTOGRAM = 1e-12;
/** One long ton (UK) equals 1,016,046,908,800 micrograms. */
export const MICROGRAMS_IN_LONG_TON = 1_016_046_908_800;
/** One short ton (US) equals 907,184,740,000 micrograms. */
export const MICROGRAMS_IN_SHORT_TON = 907_184_740_000;
/** One stone (st) equals 6,350,293,180 micrograms. */
export const MICROGRAMS_IN_STONE = 6_350_293_180;
/** One pound (lb) equals 453,592,370 micrograms. */
export const MICROGRAMS_IN_POUND = 453_592_370;
/** One ounce (oz) equals 28,349,523.125 micrograms. */
export const MICROGRAMS_IN_OUNCE = 28_349_523.125;
/** One dram (dr) equals 1,771,845.1953125 micrograms. */
export const MICROGRAMS_IN_DRAM = 1_771_845.1953125;
/** One grain (gr) equals 64,798.91 micrograms. */
export const MICROGRAMS_IN_GRAIN = 64_798.91;
/** One carat (ct) equals 200,000 micrograms. */
export const MICROGRAMS_IN_CARAT = 200_000;
/** One troy ounce (oz t) equals 31,103,476.8 micrograms. */
export const MICROGRAMS_IN_TROY_OUNCE = 31_103_476.8;
/** One dalton (Da) is approximately 1.66053906892e-18 micrograms. */
export const MICROGRAMS_IN_DALTON = 1.66053906892e-18;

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
  TONNE = MICROGRAMS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = MICROGRAMS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = MICROGRAMS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = MICROGRAMS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = MICROGRAMS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = MICROGRAMS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = MICROGRAMS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = MICROGRAMS_IN_MILLIGRAM,
  /** One nanogram (ng). */
  NANOGRAM = MICROGRAMS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = MICROGRAMS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = MICROGRAMS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = MICROGRAMS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = MICROGRAMS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = MICROGRAMS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = MICROGRAMS_IN_STONE,
  /** One pound (lb). */
  POUND = MICROGRAMS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = MICROGRAMS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = MICROGRAMS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = MICROGRAMS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = MICROGRAMS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = MICROGRAMS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = MICROGRAMS_IN_DALTON,
}
