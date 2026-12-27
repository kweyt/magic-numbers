/** One kilogram (kg) equals 0.001 tonnes. */
export const TONNES_IN_KILOGRAM = 0.001;
/** One hectogram (hg) equals 0.0001 tonnes. */
export const TONNES_IN_HECTOGRAM = 0.0001;
/** One decagram (dag) equals 0.00001 tonnes. */
export const TONNES_IN_DECAGRAM = 0.00001;
/** One gram (g) equals 0.000001 tonnes. */
export const TONNES_IN_GRAM = 0.000001;
/** One decigram (dg) equals 1e-7 tonnes. */
export const TONNES_IN_DECIGRAM = 1e-7;
/** One centigram (cg) equals 1e-8 tonnes. */
export const TONNES_IN_CENTIGRAM = 1e-8;
/** One milligram (mg) equals 1e-9 tonnes. */
export const TONNES_IN_MILLIGRAM = 1e-9;
/** One microgram (µg) equals 1e-12 tonnes. */
export const TONNES_IN_MICROGRAM = 1e-12;
/** One nanogram (ng) equals 1e-15 tonnes. */
export const TONNES_IN_NANOGRAM = 1e-15;
/** One picogram (pg) equals 1e-18 tonnes. */
export const TONNES_IN_PICOGRAM = 1e-18;
/** One femtogram (fg) equals 1e-21 tonnes. */
export const TONNES_IN_FEMTOGRAM = 1e-21;
/** One attogram (ag) equals 1e-24 tonnes. */
export const TONNES_IN_ATTOGRAM = 1e-24;
/** One long ton (UK) equals 1.0160469088 tonnes. */
export const TONNES_IN_LONG_TON = 1.0160469088;
/** One short ton (US) equals 0.90718474 tonnes. */
export const TONNES_IN_SHORT_TON = 0.90718474;
/** One stone (st) equals 0.00635029318 tonnes. */
export const TONNES_IN_STONE = 0.00635029318;
/** One pound (lb) equals 0.00045359237 tonnes. */
export const TONNES_IN_POUND = 0.00045359237;
/** One ounce (oz) equals 0.000028349523125 tonnes. */
export const TONNES_IN_OUNCE = 0.000028349523125;
/** One dram (dr) equals 0.0000017718451953125 tonnes. */
export const TONNES_IN_DRAM = 0.0000017718451953125;
/** One grain (gr) equals 6.479891e-8 tonnes. */
export const TONNES_IN_GRAIN = 6.479891e-8;
/** One carat (ct) equals 2e-7 tonnes. */
export const TONNES_IN_CARAT = 2e-7;
/** One troy ounce (oz t) equals 0.0000311034768 tonnes. */
export const TONNES_IN_TROY_OUNCE = 0.0000311034768;
/** One dalton (Da) is approximately 1.66053906892e-30 tonnes. */
export const TONNES_IN_DALTON = 1.66053906892e-30;

/**
 * Masses expressed in tonnes (t).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Tonnes } from "magic-numbers/mass/tonnes";
 *
 * const factor = Tonnes.GRAM; // 0.000001
 * ```
 */
export enum Tonnes {
  /** One kilogram (kg). */
  KILOGRAM = TONNES_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = TONNES_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = TONNES_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = TONNES_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = TONNES_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = TONNES_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = TONNES_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = TONNES_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = TONNES_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = TONNES_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = TONNES_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = TONNES_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = TONNES_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = TONNES_IN_SHORT_TON,
  /** One stone (st). */
  STONE = TONNES_IN_STONE,
  /** One pound (lb). */
  POUND = TONNES_IN_POUND,
  /** One ounce (oz). */
  OUNCE = TONNES_IN_OUNCE,
  /** One dram (dr). */
  DRAM = TONNES_IN_DRAM,
  /** One grain (gr). */
  GRAIN = TONNES_IN_GRAIN,
  /** One carat (ct). */
  CARAT = TONNES_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = TONNES_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = TONNES_IN_DALTON,
}
