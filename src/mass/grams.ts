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
  TONNE = 1_000_000,
  /** One kilogram (kg). */
  KILOGRAM = 1000,
  /** One hectogram (hg). */
  HECTOGRAM = 100,
  /** One decagram (dag). */
  DECAGRAM = 10,
  /** One decigram (dg). */
  DECIGRAM = 0.1,
  /** One centigram (cg). */
  CENTIGRAM = 0.01,
  /** One milligram (mg). */
  MILLIGRAM = 0.001,
  /** One microgram (µg). */
  MICROGRAM = 0.000001,
  /** One nanogram (ng). */
  NANOGRAM = 1e-9,
  /** One picogram (pg). */
  PICOGRAM = 1e-12,
  /** One femtogram (fg). */
  FEMTOGRAM = 1e-15,
  /** One attogram (ag). */
  ATTOGRAM = 1e-18,
  /** One long ton (UK). */
  LONG_TON = 1_016_046.9088,
  /** One short ton (US). */
  SHORT_TON = 907_184.74,
  /** One stone (st). */
  STONE = 6350.29318,
  /** One pound (lb). */
  POUND = 453.59237,
  /** One ounce (oz). */
  OUNCE = 28.349523125,
  /** One dram (dr). */
  DRAM = 1.7718451953125,
  /** One grain (gr). */
  GRAIN = 0.06479891,
  /** One carat (ct). */
  CARAT = 0.2,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 31.1034768,
  /** One dalton (Da). */
  DALTON = 1.66053906892e-24,
}

/** One tonne (t) equals 1,000,000 grams. */
export const GRAMS_IN_TONNE = Grams.TONNE;
/** One kilogram (kg) equals 1,000 grams. */
export const GRAMS_IN_KILOGRAM = Grams.KILOGRAM;
/** One hectogram (hg) equals 100 grams. */
export const GRAMS_IN_HECTOGRAM = Grams.HECTOGRAM;
/** One decagram (dag) equals 10 grams. */
export const GRAMS_IN_DECAGRAM = Grams.DECAGRAM;
/** One decigram (dg) equals 0.1 grams. */
export const GRAMS_IN_DECIGRAM = Grams.DECIGRAM;
/** One centigram (cg) equals 0.01 grams. */
export const GRAMS_IN_CENTIGRAM = Grams.CENTIGRAM;
/** One milligram (mg) equals 0.001 grams. */
export const GRAMS_IN_MILLIGRAM = Grams.MILLIGRAM;
/** One microgram (µg) equals 0.000001 grams. */
export const GRAMS_IN_MICROGRAM = Grams.MICROGRAM;
/** One nanogram (ng) equals 1e-9 grams. */
export const GRAMS_IN_NANOGRAM = Grams.NANOGRAM;
/** One picogram (pg) equals 1e-12 grams. */
export const GRAMS_IN_PICOGRAM = Grams.PICOGRAM;
/** One femtogram (fg) equals 1e-15 grams. */
export const GRAMS_IN_FEMTOGRAM = Grams.FEMTOGRAM;
/** One attogram (ag) equals 1e-18 grams. */
export const GRAMS_IN_ATTOGRAM = Grams.ATTOGRAM;
/** One long ton (UK) equals 1,016,046.9088 grams. */
export const GRAMS_IN_LONG_TON = Grams.LONG_TON;
/** One short ton (US) equals 907,184.74 grams. */
export const GRAMS_IN_SHORT_TON = Grams.SHORT_TON;
/** One stone (st) equals 6,350.29318 grams. */
export const GRAMS_IN_STONE = Grams.STONE;
/** One pound (lb) equals 453.59237 grams. */
export const GRAMS_IN_POUND = Grams.POUND;
/** One ounce (oz) equals 28.349523125 grams. */
export const GRAMS_IN_OUNCE = Grams.OUNCE;
/** One dram (dr) equals 1.7718451953125 grams. */
export const GRAMS_IN_DRAM = Grams.DRAM;
/** One grain (gr) equals 0.06479891 grams. */
export const GRAMS_IN_GRAIN = Grams.GRAIN;
/** One carat (ct) equals 0.2 grams. */
export const GRAMS_IN_CARAT = Grams.CARAT;
/** One troy ounce (oz t) equals 31.1034768 grams. */
export const GRAMS_IN_TROY_OUNCE = Grams.TROY_OUNCE;
/** One dalton (Da) is approximately 1.66053906892e-24 grams. */
export const GRAMS_IN_DALTON = Grams.DALTON;
