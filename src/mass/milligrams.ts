/** One tonne (t) equals 1,000,000,000 milligrams. */
export const MILLIGRAMS_IN_TONNE = 1_000_000_000;
/** One kilogram (kg) equals 1,000,000 milligrams. */
export const MILLIGRAMS_IN_KILOGRAM = 1_000_000;
/** One hectogram (hg) equals 100,000 milligrams. */
export const MILLIGRAMS_IN_HECTOGRAM = 100_000;
/** One decagram (dag) equals 10,000 milligrams. */
export const MILLIGRAMS_IN_DECAGRAM = 10_000;
/** One gram (g) equals 1,000 milligrams. */
export const MILLIGRAMS_IN_GRAM = 1000;
/** One decigram (dg) equals 100 milligrams. */
export const MILLIGRAMS_IN_DECIGRAM = 100;
/** One centigram (cg) equals 10 milligrams. */
export const MILLIGRAMS_IN_CENTIGRAM = 10;
/** One microgram (µg) equals 0.001 milligrams. */
export const MILLIGRAMS_IN_MICROGRAM = 0.001;
/** One nanogram (ng) equals 0.000001 milligrams. */
export const MILLIGRAMS_IN_NANOGRAM = 0.000001;
/** One picogram (pg) equals 1e-9 milligrams. */
export const MILLIGRAMS_IN_PICOGRAM = 1e-9;
/** One femtogram (fg) equals 1e-12 milligrams. */
export const MILLIGRAMS_IN_FEMTOGRAM = 1e-12;
/** One attogram (ag) equals 1e-15 milligrams. */
export const MILLIGRAMS_IN_ATTOGRAM = 1e-15;
/** One long ton (UK) equals 1,016,046,908.8 milligrams. */
export const MILLIGRAMS_IN_LONG_TON = 1_016_046_908.8;
/** One short ton (US) equals 907,184,740 milligrams. */
export const MILLIGRAMS_IN_SHORT_TON = 907_184_740;
/** One stone (st) equals 6,350,293.18 milligrams. */
export const MILLIGRAMS_IN_STONE = 6_350_293.18;
/** One pound (lb) equals 453,592.37 milligrams. */
export const MILLIGRAMS_IN_POUND = 453_592.37;
/** One ounce (oz) equals 28,349.523125 milligrams. */
export const MILLIGRAMS_IN_OUNCE = 28_349.523125;
/** One dram (dr) equals 1,771.8451953125 milligrams. */
export const MILLIGRAMS_IN_DRAM = 1771.8451953125;
/** One grain (gr) equals 64.79891 milligrams. */
export const MILLIGRAMS_IN_GRAIN = 64.79891;
/** One carat (ct) equals 200 milligrams. */
export const MILLIGRAMS_IN_CARAT = 200;
/** One troy ounce (oz t) equals 31,103.4768 milligrams. */
export const MILLIGRAMS_IN_TROY_OUNCE = 31_103.4768;
/** One dalton (Da) is approximately 1.66053906892e-21 milligrams. */
export const MILLIGRAMS_IN_DALTON = 1.66053906892e-21;

/**
 * Masses expressed in milligrams (mg).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Milligrams } from "magic-numbers/mass/milligrams";
 *
 * const factor = Milligrams.GRAM; // 1000
 * ```
 */
export enum Milligrams {
  /** One tonne (t). */
  TONNE = MILLIGRAMS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = MILLIGRAMS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = MILLIGRAMS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = MILLIGRAMS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = MILLIGRAMS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = MILLIGRAMS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = MILLIGRAMS_IN_CENTIGRAM,
  /** One microgram (µg). */
  MICROGRAM = MILLIGRAMS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = MILLIGRAMS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = MILLIGRAMS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = MILLIGRAMS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = MILLIGRAMS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = MILLIGRAMS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = MILLIGRAMS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = MILLIGRAMS_IN_STONE,
  /** One pound (lb). */
  POUND = MILLIGRAMS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = MILLIGRAMS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = MILLIGRAMS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = MILLIGRAMS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = MILLIGRAMS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = MILLIGRAMS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = MILLIGRAMS_IN_DALTON,
}
