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
  KILOGRAM = 0.001,
  /** One hectogram (hg). */
  HECTOGRAM = 0.0001,
  /** One decagram (dag). */
  DECAGRAM = 0.00001,
  /** One gram (g). */
  GRAM = 0.000001,
  /** One decigram (dg). */
  DECIGRAM = 1e-7,
  /** One centigram (cg). */
  CENTIGRAM = 1e-8,
  /** One milligram (mg). */
  MILLIGRAM = 1e-9,
  /** One microgram (µg). */
  MICROGRAM = 1e-12,
  /** One nanogram (ng). */
  NANOGRAM = 1e-15,
  /** One picogram (pg). */
  PICOGRAM = 1e-18,
  /** One femtogram (fg). */
  FEMTOGRAM = 1e-21,
  /** One attogram (ag). */
  ATTOGRAM = 1e-24,
  /** One long ton (UK). */
  LONG_TON = 1.0160469088,
  /** One short ton (US). */
  SHORT_TON = 0.90718474,
  /** One stone (st). */
  STONE = 0.00635029318,
  /** One pound (lb). */
  POUND = 0.00045359237,
  /** One ounce (oz). */
  OUNCE = 0.000028349523125,
  /** One dram (dr). */
  DRAM = 0.0000017718451953125,
  /** One grain (gr). */
  GRAIN = 6.479891e-8,
  /** One carat (ct). */
  CARAT = 2e-7,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 0.0000311034768,
  /** One dalton (Da). */
  DALTON = 1.66053906892e-30,
}

/** One kilogram (kg) equals 0.001 tonnes. */
export const TONNES_IN_KILOGRAM = Tonnes.KILOGRAM;
/** One hectogram (hg) equals 0.0001 tonnes. */
export const TONNES_IN_HECTOGRAM = Tonnes.HECTOGRAM;
/** One decagram (dag) equals 0.00001 tonnes. */
export const TONNES_IN_DECAGRAM = Tonnes.DECAGRAM;
/** One gram (g) equals 0.000001 tonnes. */
export const TONNES_IN_GRAM = Tonnes.GRAM;
/** One decigram (dg) equals 1e-7 tonnes. */
export const TONNES_IN_DECIGRAM = Tonnes.DECIGRAM;
/** One centigram (cg) equals 1e-8 tonnes. */
export const TONNES_IN_CENTIGRAM = Tonnes.CENTIGRAM;
/** One milligram (mg) equals 1e-9 tonnes. */
export const TONNES_IN_MILLIGRAM = Tonnes.MILLIGRAM;
/** One microgram (µg) equals 1e-12 tonnes. */
export const TONNES_IN_MICROGRAM = Tonnes.MICROGRAM;
/** One nanogram (ng) equals 1e-15 tonnes. */
export const TONNES_IN_NANOGRAM = Tonnes.NANOGRAM;
/** One picogram (pg) equals 1e-18 tonnes. */
export const TONNES_IN_PICOGRAM = Tonnes.PICOGRAM;
/** One femtogram (fg) equals 1e-21 tonnes. */
export const TONNES_IN_FEMTOGRAM = Tonnes.FEMTOGRAM;
/** One attogram (ag) equals 1e-24 tonnes. */
export const TONNES_IN_ATTOGRAM = Tonnes.ATTOGRAM;
/** One long ton (UK) equals 1.0160469088 tonnes. */
export const TONNES_IN_LONG_TON = Tonnes.LONG_TON;
/** One short ton (US) equals 0.90718474 tonnes. */
export const TONNES_IN_SHORT_TON = Tonnes.SHORT_TON;
/** One stone (st) equals 0.00635029318 tonnes. */
export const TONNES_IN_STONE = Tonnes.STONE;
/** One pound (lb) equals 0.00045359237 tonnes. */
export const TONNES_IN_POUND = Tonnes.POUND;
/** One ounce (oz) equals 0.000028349523125 tonnes. */
export const TONNES_IN_OUNCE = Tonnes.OUNCE;
/** One dram (dr) equals 0.0000017718451953125 tonnes. */
export const TONNES_IN_DRAM = Tonnes.DRAM;
/** One grain (gr) equals 6.479891e-8 tonnes. */
export const TONNES_IN_GRAIN = Tonnes.GRAIN;
/** One carat (ct) equals 2e-7 tonnes. */
export const TONNES_IN_CARAT = Tonnes.CARAT;
/** One troy ounce (oz t) equals 0.0000311034768 tonnes. */
export const TONNES_IN_TROY_OUNCE = Tonnes.TROY_OUNCE;
/** One dalton (Da) is approximately 1.66053906892e-30 tonnes. */
export const TONNES_IN_DALTON = Tonnes.DALTON;
