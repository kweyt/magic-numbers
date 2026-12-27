/** One tonne (t) equals 10,000 hectograms. */
export const HECTOGRAMS_IN_TONNE = 10_000;
/** One kilogram (kg) equals 10 hectograms. */
export const HECTOGRAMS_IN_KILOGRAM = 10;
/** One decagram (dag) equals 0.1 hectograms. */
export const HECTOGRAMS_IN_DECAGRAM = 0.1;
/** One gram (g) equals 0.01 hectograms. */
export const HECTOGRAMS_IN_GRAM = 0.01;
/** One decigram (dg) equals 0.001 hectograms. */
export const HECTOGRAMS_IN_DECIGRAM = 0.001;
/** One centigram (cg) equals 0.0001 hectograms. */
export const HECTOGRAMS_IN_CENTIGRAM = 0.0001;
/** One milligram (mg) equals 0.00001 hectograms. */
export const HECTOGRAMS_IN_MILLIGRAM = 0.00001;
/** One microgram (µg) equals 1e-8 hectograms. */
export const HECTOGRAMS_IN_MICROGRAM = 1e-8;
/** One nanogram (ng) equals 1e-11 hectograms. */
export const HECTOGRAMS_IN_NANOGRAM = 1e-11;
/** One picogram (pg) equals 1e-14 hectograms. */
export const HECTOGRAMS_IN_PICOGRAM = 1e-14;
/** One femtogram (fg) equals 1e-17 hectograms. */
export const HECTOGRAMS_IN_FEMTOGRAM = 1e-17;
/** One attogram (ag) equals 1e-20 hectograms. */
export const HECTOGRAMS_IN_ATTOGRAM = 1e-20;
/** One long ton (UK) equals 10,160.469088 hectograms. */
export const HECTOGRAMS_IN_LONG_TON = 10_160.469088;
/** One short ton (US) equals 9,071.8474 hectograms. */
export const HECTOGRAMS_IN_SHORT_TON = 9071.8474;
/** One stone (st) equals 63.5029318 hectograms. */
export const HECTOGRAMS_IN_STONE = 63.5029318;
/** One pound (lb) equals 4.5359237 hectograms. */
export const HECTOGRAMS_IN_POUND = 4.5359237;
/** One ounce (oz) equals 0.28349523125 hectograms. */
export const HECTOGRAMS_IN_OUNCE = 0.28349523125;
/** One dram (dr) equals 0.017718451953125 hectograms. */
export const HECTOGRAMS_IN_DRAM = 0.017718451953125;
/** One grain (gr) equals 0.0006479891 hectograms. */
export const HECTOGRAMS_IN_GRAIN = 0.0006479891;
/** One carat (ct) equals 0.002 hectograms. */
export const HECTOGRAMS_IN_CARAT = 0.002;
/** One troy ounce (oz t) equals 0.311034768 hectograms. */
export const HECTOGRAMS_IN_TROY_OUNCE = 0.311034768;
/** One dalton (Da) is approximately 1.66053906892e-26 hectograms. */
export const HECTOGRAMS_IN_DALTON = 1.66053906892e-26;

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
  TONNE = HECTOGRAMS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = HECTOGRAMS_IN_KILOGRAM,
  /** One decagram (dag). */
  DECAGRAM = HECTOGRAMS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = HECTOGRAMS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = HECTOGRAMS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = HECTOGRAMS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = HECTOGRAMS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = HECTOGRAMS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = HECTOGRAMS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = HECTOGRAMS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = HECTOGRAMS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = HECTOGRAMS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = HECTOGRAMS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = HECTOGRAMS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = HECTOGRAMS_IN_STONE,
  /** One pound (lb). */
  POUND = HECTOGRAMS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = HECTOGRAMS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = HECTOGRAMS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = HECTOGRAMS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = HECTOGRAMS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = HECTOGRAMS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = HECTOGRAMS_IN_DALTON,
}
