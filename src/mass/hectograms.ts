/**
 * Masses expressed in hectograms (hg).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Hectograms } from "magic-numbers/mass/hectograms";
 *
 * const factor = Hectograms.GRAM; // 0.01
 * ```
 */
export enum Hectograms {
  /** One tonne (t). */
  TONNE = 10_000,
  /** One kilogram (kg). */
  KILOGRAM = 10,
  /** One decagram (dag). */
  DECAGRAM = 0.1,
  /** One gram (g). */
  GRAM = 0.01,
  /** One decigram (dg). */
  DECIGRAM = 0.001,
  /** One centigram (cg). */
  CENTIGRAM = 0.0001,
  /** One milligram (mg). */
  MILLIGRAM = 0.00001,
  /** One microgram (µg). */
  MICROGRAM = 1e-8,
  /** One nanogram (ng). */
  NANOGRAM = 1e-11,
  /** One picogram (pg). */
  PICOGRAM = 1e-14,
  /** One femtogram (fg). */
  FEMTOGRAM = 1e-17,
  /** One attogram (ag). */
  ATTOGRAM = 1e-20,
  /** One long ton (UK). */
  LONG_TON = 10_160.469088,
  /** One short ton (US). */
  SHORT_TON = 9071.8474,
  /** One stone (st). */
  STONE = 63.5029318,
  /** One pound (lb). */
  POUND = 4.5359237,
  /** One ounce (oz). */
  OUNCE = 0.28349523125,
  /** One dram (dr). */
  DRAM = 0.017718451953125,
  /** One grain (gr). */
  GRAIN = 0.0006479891,
  /** One carat (ct). */
  CARAT = 0.002,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 0.311034768,
  /** One dalton (Da). */
  DALTON = 1.66053906892e-26,
}

/** One tonne (t) equals 10,000 hectograms. */
export const HECTOGRAMS_IN_TONNE = Hectograms.TONNE;
/** One kilogram (kg) equals 10 hectograms. */
export const HECTOGRAMS_IN_KILOGRAM = Hectograms.KILOGRAM;
/** One decagram (dag) equals 0.1 hectograms. */
export const HECTOGRAMS_IN_DECAGRAM = Hectograms.DECAGRAM;
/** One gram (g) equals 0.01 hectograms. */
export const HECTOGRAMS_IN_GRAM = Hectograms.GRAM;
/** One decigram (dg) equals 0.001 hectograms. */
export const HECTOGRAMS_IN_DECIGRAM = Hectograms.DECIGRAM;
/** One centigram (cg) equals 0.0001 hectograms. */
export const HECTOGRAMS_IN_CENTIGRAM = Hectograms.CENTIGRAM;
/** One milligram (mg) equals 0.00001 hectograms. */
export const HECTOGRAMS_IN_MILLIGRAM = Hectograms.MILLIGRAM;
/** One microgram (µg) equals 1e-8 hectograms. */
export const HECTOGRAMS_IN_MICROGRAM = Hectograms.MICROGRAM;
/** One nanogram (ng) equals 1e-11 hectograms. */
export const HECTOGRAMS_IN_NANOGRAM = Hectograms.NANOGRAM;
/** One picogram (pg) equals 1e-14 hectograms. */
export const HECTOGRAMS_IN_PICOGRAM = Hectograms.PICOGRAM;
/** One femtogram (fg) equals 1e-17 hectograms. */
export const HECTOGRAMS_IN_FEMTOGRAM = Hectograms.FEMTOGRAM;
/** One attogram (ag) equals 1e-20 hectograms. */
export const HECTOGRAMS_IN_ATTOGRAM = Hectograms.ATTOGRAM;
/** One long ton (UK) equals 10,160.469088 hectograms. */
export const HECTOGRAMS_IN_LONG_TON = Hectograms.LONG_TON;
/** One short ton (US) equals 9,071.8474 hectograms. */
export const HECTOGRAMS_IN_SHORT_TON = Hectograms.SHORT_TON;
/** One stone (st) equals 63.5029318 hectograms. */
export const HECTOGRAMS_IN_STONE = Hectograms.STONE;
/** One pound (lb) equals 4.5359237 hectograms. */
export const HECTOGRAMS_IN_POUND = Hectograms.POUND;
/** One ounce (oz) equals 0.28349523125 hectograms. */
export const HECTOGRAMS_IN_OUNCE = Hectograms.OUNCE;
/** One dram (dr) equals 0.017718451953125 hectograms. */
export const HECTOGRAMS_IN_DRAM = Hectograms.DRAM;
/** One grain (gr) equals 0.0006479891 hectograms. */
export const HECTOGRAMS_IN_GRAIN = Hectograms.GRAIN;
/** One carat (ct) equals 0.002 hectograms. */
export const HECTOGRAMS_IN_CARAT = Hectograms.CARAT;
/** One troy ounce (oz t) equals 0.311034768 hectograms. */
export const HECTOGRAMS_IN_TROY_OUNCE = Hectograms.TROY_OUNCE;
/** One dalton (Da) is approximately 1.66053906892e-26 hectograms. */
export const HECTOGRAMS_IN_DALTON = Hectograms.DALTON;
