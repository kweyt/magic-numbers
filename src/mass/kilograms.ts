/**
 * Masses expressed in kilograms (kg).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Kilograms } from "magic-numbers/mass/kilograms";
 *
 * const factor = Kilograms.GRAM; // 0.001
 * ```
 */
export enum Kilograms {
  /** One tonne (t). */
  TONNE = 1000,
  /** One hectogram (hg). */
  HECTOGRAM = 0.1,
  /** One decagram (dag). */
  DECAGRAM = 0.01,
  /** One gram (g). */
  GRAM = 0.001,
  /** One decigram (dg). */
  DECIGRAM = 0.0001,
  /** One centigram (cg). */
  CENTIGRAM = 0.00001,
  /** One milligram (mg). */
  MILLIGRAM = 0.000001,
  /** One microgram (µg). */
  MICROGRAM = 1e-9,
  /** One nanogram (ng). */
  NANOGRAM = 1e-12,
  /** One picogram (pg). */
  PICOGRAM = 1e-15,
  /** One femtogram (fg). */
  FEMTOGRAM = 1e-18,
  /** One attogram (ag). */
  ATTOGRAM = 1e-21,
  /** One long ton (UK). */
  LONG_TON = 1016.0469088,
  /** One short ton (US). */
  SHORT_TON = 907.18474,
  /** One stone (st). */
  STONE = 6.35029318,
  /** One pound (lb). */
  POUND = 0.45359237,
  /** One ounce (oz). */
  OUNCE = 0.028349523125,
  /** One dram (dr). */
  DRAM = 0.0017718451953125,
  /** One grain (gr). */
  GRAIN = 0.00006479891,
  /** One carat (ct). */
  CARAT = 0.0002,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 0.0311034768,
  /** One dalton (Da). */
  DALTON = 1.66053906892e-27,
}

/** One tonne (t) equals 1,000 kilograms. */
export const KILOGRAMS_IN_TONNE = Kilograms.TONNE;
/** One hectogram (hg) equals 0.1 kilograms. */
export const KILOGRAMS_IN_HECTOGRAM = Kilograms.HECTOGRAM;
/** One decagram (dag) equals 0.01 kilograms. */
export const KILOGRAMS_IN_DECAGRAM = Kilograms.DECAGRAM;
/** One gram (g) equals 0.001 kilograms. */
export const KILOGRAMS_IN_GRAM = Kilograms.GRAM;
/** One decigram (dg) equals 0.0001 kilograms. */
export const KILOGRAMS_IN_DECIGRAM = Kilograms.DECIGRAM;
/** One centigram (cg) equals 0.00001 kilograms. */
export const KILOGRAMS_IN_CENTIGRAM = Kilograms.CENTIGRAM;
/** One milligram (mg) equals 0.000001 kilograms. */
export const KILOGRAMS_IN_MILLIGRAM = Kilograms.MILLIGRAM;
/** One microgram (µg) equals 1e-9 kilograms. */
export const KILOGRAMS_IN_MICROGRAM = Kilograms.MICROGRAM;
/** One nanogram (ng) equals 1e-12 kilograms. */
export const KILOGRAMS_IN_NANOGRAM = Kilograms.NANOGRAM;
/** One picogram (pg) equals 1e-15 kilograms. */
export const KILOGRAMS_IN_PICOGRAM = Kilograms.PICOGRAM;
/** One femtogram (fg) equals 1e-18 kilograms. */
export const KILOGRAMS_IN_FEMTOGRAM = Kilograms.FEMTOGRAM;
/** One attogram (ag) equals 1e-21 kilograms. */
export const KILOGRAMS_IN_ATTOGRAM = Kilograms.ATTOGRAM;
/** One long ton (UK) equals 1,016.0469088 kilograms. */
export const KILOGRAMS_IN_LONG_TON = Kilograms.LONG_TON;
/** One short ton (US) equals 907.18474 kilograms. */
export const KILOGRAMS_IN_SHORT_TON = Kilograms.SHORT_TON;
/** One stone (st) equals 6.35029318 kilograms. */
export const KILOGRAMS_IN_STONE = Kilograms.STONE;
/** One pound (lb) equals 0.45359237 kilograms. */
export const KILOGRAMS_IN_POUND = Kilograms.POUND;
/** One ounce (oz) equals 0.028349523125 kilograms. */
export const KILOGRAMS_IN_OUNCE = Kilograms.OUNCE;
/** One dram (dr) equals 0.0017718451953125 kilograms. */
export const KILOGRAMS_IN_DRAM = Kilograms.DRAM;
/** One grain (gr) equals 0.00006479891 kilograms. */
export const KILOGRAMS_IN_GRAIN = Kilograms.GRAIN;
/** One carat (ct) equals 0.0002 kilograms. */
export const KILOGRAMS_IN_CARAT = Kilograms.CARAT;
/** One troy ounce (oz t) equals 0.0311034768 kilograms. */
export const KILOGRAMS_IN_TROY_OUNCE = Kilograms.TROY_OUNCE;
/** One dalton (Da) is approximately 1.66053906892e-27 kilograms. */
export const KILOGRAMS_IN_DALTON = Kilograms.DALTON;
