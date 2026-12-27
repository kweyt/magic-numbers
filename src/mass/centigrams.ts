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
  TONNE = 100_000_000,
  /** One kilogram (kg). */
  KILOGRAM = 100_000,
  /** One hectogram (hg). */
  HECTOGRAM = 10_000,
  /** One decagram (dag). */
  DECAGRAM = 1000,
  /** One gram (g). */
  GRAM = 100,
  /** One decigram (dg). */
  DECIGRAM = 10,
  /** One milligram (mg). */
  MILLIGRAM = 0.1,
  /** One microgram (µg). */
  MICROGRAM = 0.0001,
  /** One nanogram (ng). */
  NANOGRAM = 1e-7,
  /** One picogram (pg). */
  PICOGRAM = 1e-10,
  /** One femtogram (fg). */
  FEMTOGRAM = 1e-13,
  /** One attogram (ag). */
  ATTOGRAM = 1e-16,
  /** One long ton (UK). */
  LONG_TON = 101_604_690.88,
  /** One short ton (US). */
  SHORT_TON = 90_718_474,
  /** One stone (st). */
  STONE = 635_029.318,
  /** One pound (lb). */
  POUND = 45_359.237,
  /** One ounce (oz). */
  OUNCE = 2834.9523125,
  /** One dram (dr). */
  DRAM = 177.18451953125,
  /** One grain (gr). */
  GRAIN = 6.479891,
  /** One carat (ct). */
  CARAT = 20,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 3110.34768,
  /** One dalton (Da). */
  DALTON = 1.66053906892e-22,
}

/** One tonne (t) equals 100,000,000 centigrams. */
export const CENTIGRAMS_IN_TONNE = Centigrams.TONNE;
/** One kilogram (kg) equals 100,000 centigrams. */
export const CENTIGRAMS_IN_KILOGRAM = Centigrams.KILOGRAM;
/** One hectogram (hg) equals 10,000 centigrams. */
export const CENTIGRAMS_IN_HECTOGRAM = Centigrams.HECTOGRAM;
/** One decagram (dag) equals 1,000 centigrams. */
export const CENTIGRAMS_IN_DECAGRAM = Centigrams.DECAGRAM;
/** One gram (g) equals 100 centigrams. */
export const CENTIGRAMS_IN_GRAM = Centigrams.GRAM;
/** One decigram (dg) equals 10 centigrams. */
export const CENTIGRAMS_IN_DECIGRAM = Centigrams.DECIGRAM;
/** One milligram (mg) equals 0.1 centigrams. */
export const CENTIGRAMS_IN_MILLIGRAM = Centigrams.MILLIGRAM;
/** One microgram (µg) equals 0.0001 centigrams. */
export const CENTIGRAMS_IN_MICROGRAM = Centigrams.MICROGRAM;
/** One nanogram (ng) equals 1e-7 centigrams. */
export const CENTIGRAMS_IN_NANOGRAM = Centigrams.NANOGRAM;
/** One picogram (pg) equals 1e-10 centigrams. */
export const CENTIGRAMS_IN_PICOGRAM = Centigrams.PICOGRAM;
/** One femtogram (fg) equals 1e-13 centigrams. */
export const CENTIGRAMS_IN_FEMTOGRAM = Centigrams.FEMTOGRAM;
/** One attogram (ag) equals 1e-16 centigrams. */
export const CENTIGRAMS_IN_ATTOGRAM = Centigrams.ATTOGRAM;
/** One long ton (UK) equals 101,604,690.88 centigrams. */
export const CENTIGRAMS_IN_LONG_TON = Centigrams.LONG_TON;
/** One short ton (US) equals 90,718,474 centigrams. */
export const CENTIGRAMS_IN_SHORT_TON = Centigrams.SHORT_TON;
/** One stone (st) equals 635,029.318 centigrams. */
export const CENTIGRAMS_IN_STONE = Centigrams.STONE;
/** One pound (lb) equals 45,359.237 centigrams. */
export const CENTIGRAMS_IN_POUND = Centigrams.POUND;
/** One ounce (oz) equals 2,834.9523125 centigrams. */
export const CENTIGRAMS_IN_OUNCE = Centigrams.OUNCE;
/** One dram (dr) equals 177.18451953125 centigrams. */
export const CENTIGRAMS_IN_DRAM = Centigrams.DRAM;
/** One grain (gr) equals 6.479891 centigrams. */
export const CENTIGRAMS_IN_GRAIN = Centigrams.GRAIN;
/** One carat (ct) equals 20 centigrams. */
export const CENTIGRAMS_IN_CARAT = Centigrams.CARAT;
/** One troy ounce (oz t) equals 3,110.34768 centigrams. */
export const CENTIGRAMS_IN_TROY_OUNCE = Centigrams.TROY_OUNCE;
/** One dalton (Da) is approximately 1.66053906892e-22 centigrams. */
export const CENTIGRAMS_IN_DALTON = Centigrams.DALTON;
