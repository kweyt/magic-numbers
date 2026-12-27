/** One tonne (t) equals 1,000 kilograms. */
export const KILOGRAMS_IN_TONNE = 1000;
/** One hectogram (hg) equals 0.1 kilograms. */
export const KILOGRAMS_IN_HECTOGRAM = 0.1;
/** One decagram (dag) equals 0.01 kilograms. */
export const KILOGRAMS_IN_DECAGRAM = 0.01;
/** One gram (g) equals 0.001 kilograms. */
export const KILOGRAMS_IN_GRAM = 0.001;
/** One decigram (dg) equals 0.0001 kilograms. */
export const KILOGRAMS_IN_DECIGRAM = 0.0001;
/** One centigram (cg) equals 0.00001 kilograms. */
export const KILOGRAMS_IN_CENTIGRAM = 0.00001;
/** One milligram (mg) equals 0.000001 kilograms. */
export const KILOGRAMS_IN_MILLIGRAM = 0.000001;
/** One microgram (µg) equals 1e-9 kilograms. */
export const KILOGRAMS_IN_MICROGRAM = 1e-9;
/** One nanogram (ng) equals 1e-12 kilograms. */
export const KILOGRAMS_IN_NANOGRAM = 1e-12;
/** One picogram (pg) equals 1e-15 kilograms. */
export const KILOGRAMS_IN_PICOGRAM = 1e-15;
/** One femtogram (fg) equals 1e-18 kilograms. */
export const KILOGRAMS_IN_FEMTOGRAM = 1e-18;
/** One attogram (ag) equals 1e-21 kilograms. */
export const KILOGRAMS_IN_ATTOGRAM = 1e-21;
/** One long ton (UK) equals 1,016.0469088 kilograms. */
export const KILOGRAMS_IN_LONG_TON = 1016.0469088;
/** One short ton (US) equals 907.18474 kilograms. */
export const KILOGRAMS_IN_SHORT_TON = 907.18474;
/** One stone (st) equals 6.35029318 kilograms. */
export const KILOGRAMS_IN_STONE = 6.35029318;
/** One pound (lb) equals 0.45359237 kilograms. */
export const KILOGRAMS_IN_POUND = 0.45359237;
/** One ounce (oz) equals 0.028349523125 kilograms. */
export const KILOGRAMS_IN_OUNCE = 0.028349523125;
/** One dram (dr) equals 0.0017718451953125 kilograms. */
export const KILOGRAMS_IN_DRAM = 0.0017718451953125;
/** One grain (gr) equals 0.00006479891 kilograms. */
export const KILOGRAMS_IN_GRAIN = 0.00006479891;
/** One carat (ct) equals 0.0002 kilograms. */
export const KILOGRAMS_IN_CARAT = 0.0002;
/** One troy ounce (oz t) equals 0.0311034768 kilograms. */
export const KILOGRAMS_IN_TROY_OUNCE = 0.0311034768;
/** One dalton (Da) is approximately 1.66053906892e-27 kilograms. */
export const KILOGRAMS_IN_DALTON = 1.66053906892e-27;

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
  TONNE = KILOGRAMS_IN_TONNE,
  /** One hectogram (hg). */
  HECTOGRAM = KILOGRAMS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = KILOGRAMS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = KILOGRAMS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = KILOGRAMS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = KILOGRAMS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = KILOGRAMS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = KILOGRAMS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = KILOGRAMS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = KILOGRAMS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = KILOGRAMS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = KILOGRAMS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = KILOGRAMS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = KILOGRAMS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = KILOGRAMS_IN_STONE,
  /** One pound (lb). */
  POUND = KILOGRAMS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = KILOGRAMS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = KILOGRAMS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = KILOGRAMS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = KILOGRAMS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = KILOGRAMS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = KILOGRAMS_IN_DALTON,
}
