/** One tonne (t) equals 100,000,000 centigrams. */
export const CENTIGRAMS_IN_TONNE = 100_000_000;
/** One kilogram (kg) equals 100,000 centigrams. */
export const CENTIGRAMS_IN_KILOGRAM = 100_000;
/** One hectogram (hg) equals 10,000 centigrams. */
export const CENTIGRAMS_IN_HECTOGRAM = 10_000;
/** One decagram (dag) equals 1,000 centigrams. */
export const CENTIGRAMS_IN_DECAGRAM = 1000;
/** One gram (g) equals 100 centigrams. */
export const CENTIGRAMS_IN_GRAM = 100;
/** One decigram (dg) equals 10 centigrams. */
export const CENTIGRAMS_IN_DECIGRAM = 10;
/** One milligram (mg) equals 0.1 centigrams. */
export const CENTIGRAMS_IN_MILLIGRAM = 0.1;
/** One microgram (µg) equals 0.0001 centigrams. */
export const CENTIGRAMS_IN_MICROGRAM = 0.0001;
/** One nanogram (ng) equals 1e-7 centigrams. */
export const CENTIGRAMS_IN_NANOGRAM = 1e-7;
/** One picogram (pg) equals 1e-10 centigrams. */
export const CENTIGRAMS_IN_PICOGRAM = 1e-10;
/** One femtogram (fg) equals 1e-13 centigrams. */
export const CENTIGRAMS_IN_FEMTOGRAM = 1e-13;
/** One attogram (ag) equals 1e-16 centigrams. */
export const CENTIGRAMS_IN_ATTOGRAM = 1e-16;
/** One long ton (UK) equals 101,604,690.88 centigrams. */
export const CENTIGRAMS_IN_LONG_TON = 101_604_690.88;
/** One short ton (US) equals 90,718,474 centigrams. */
export const CENTIGRAMS_IN_SHORT_TON = 90_718_474;
/** One stone (st) equals 635,029.318 centigrams. */
export const CENTIGRAMS_IN_STONE = 635_029.318;
/** One pound (lb) equals 45,359.237 centigrams. */
export const CENTIGRAMS_IN_POUND = 45_359.237;
/** One ounce (oz) equals 2,834.9523125 centigrams. */
export const CENTIGRAMS_IN_OUNCE = 2834.9523125;
/** One dram (dr) equals 177.18451953125 centigrams. */
export const CENTIGRAMS_IN_DRAM = 177.18451953125;
/** One grain (gr) equals 6.479891 centigrams. */
export const CENTIGRAMS_IN_GRAIN = 6.479891;
/** One carat (ct) equals 20 centigrams. */
export const CENTIGRAMS_IN_CARAT = 20;
/** One troy ounce (oz t) equals 3,110.34768 centigrams. */
export const CENTIGRAMS_IN_TROY_OUNCE = 3110.34768;
/** One dalton (Da) is approximately 1.66053906892e-22 centigrams. */
export const CENTIGRAMS_IN_DALTON = 1.66053906892e-22;

/**
 * Masses expressed in centigrams (cg).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Centigrams } from "magic-numbers/mass/centigrams";
 *
 * const factor = Centigrams.GRAM; // 100
 * ```
 */
export enum Centigrams {
  /** One tonne (t). */
  TONNE = CENTIGRAMS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = CENTIGRAMS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = CENTIGRAMS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = CENTIGRAMS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = CENTIGRAMS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = CENTIGRAMS_IN_DECIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = CENTIGRAMS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = CENTIGRAMS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = CENTIGRAMS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = CENTIGRAMS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = CENTIGRAMS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = CENTIGRAMS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = CENTIGRAMS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = CENTIGRAMS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = CENTIGRAMS_IN_STONE,
  /** One pound (lb). */
  POUND = CENTIGRAMS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = CENTIGRAMS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = CENTIGRAMS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = CENTIGRAMS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = CENTIGRAMS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = CENTIGRAMS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = CENTIGRAMS_IN_DALTON,
}
