/** One tonne (t) equals 1,000,000 grams. */
export const GRAMS_IN_TONNE = 1_000_000;
/** One kilogram (kg) equals 1,000 grams. */
export const GRAMS_IN_KILOGRAM = 1000;
/** One hectogram (hg) equals 100 grams. */
export const GRAMS_IN_HECTOGRAM = 100;
/** One decagram (dag) equals 10 grams. */
export const GRAMS_IN_DECAGRAM = 10;
/** One decigram (dg) equals 0.1 grams. */
export const GRAMS_IN_DECIGRAM = 0.1;
/** One centigram (cg) equals 0.01 grams. */
export const GRAMS_IN_CENTIGRAM = 0.01;
/** One milligram (mg) equals 0.001 grams. */
export const GRAMS_IN_MILLIGRAM = 0.001;
/** One microgram (µg) equals 0.000001 grams. */
export const GRAMS_IN_MICROGRAM = 0.000001;
/** One nanogram (ng) equals 1e-9 grams. */
export const GRAMS_IN_NANOGRAM = 1e-9;
/** One picogram (pg) equals 1e-12 grams. */
export const GRAMS_IN_PICOGRAM = 1e-12;
/** One femtogram (fg) equals 1e-15 grams. */
export const GRAMS_IN_FEMTOGRAM = 1e-15;
/** One attogram (ag) equals 1e-18 grams. */
export const GRAMS_IN_ATTOGRAM = 1e-18;
/** One long ton (UK) equals 1,016,046.9088 grams. */
export const GRAMS_IN_LONG_TON = 1_016_046.9088;
/** One short ton (US) equals 907,184.74 grams. */
export const GRAMS_IN_SHORT_TON = 907_184.74;
/** One stone (st) equals 6,350.29318 grams. */
export const GRAMS_IN_STONE = 6350.29318;
/** One pound (lb) equals 453.59237 grams. */
export const GRAMS_IN_POUND = 453.59237;
/** One ounce (oz) equals 28.349523125 grams. */
export const GRAMS_IN_OUNCE = 28.349523125;
/** One dram (dr) equals 1.7718451953125 grams. */
export const GRAMS_IN_DRAM = 1.7718451953125;
/** One grain (gr) equals 0.06479891 grams. */
export const GRAMS_IN_GRAIN = 0.06479891;
/** One carat (ct) equals 0.2 grams. */
export const GRAMS_IN_CARAT = 0.2;
/** One troy ounce (oz t) equals 31.1034768 grams. */
export const GRAMS_IN_TROY_OUNCE = 31.1034768;
/** One dalton (Da) is approximately 1.66053906892e-24 grams. */
export const GRAMS_IN_DALTON = 1.66053906892e-24;

/**
 * Masses expressed in grams (g).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Grams } from "magic-numbers/mass/grams";
 *
 * const factor = Grams.TONNE; // 1_000_000
 * ```
 */
export enum Grams {
  /** One tonne (t). */
  TONNE = GRAMS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = GRAMS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = GRAMS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = GRAMS_IN_DECAGRAM,
  /** One decigram (dg). */
  DECIGRAM = GRAMS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = GRAMS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = GRAMS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = GRAMS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = GRAMS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = GRAMS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = GRAMS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = GRAMS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = GRAMS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = GRAMS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = GRAMS_IN_STONE,
  /** One pound (lb). */
  POUND = GRAMS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = GRAMS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = GRAMS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = GRAMS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = GRAMS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = GRAMS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = GRAMS_IN_DALTON,
}
