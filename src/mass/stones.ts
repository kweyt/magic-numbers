/** One tonne (t) is approximately 157.4730444177697 stones. */
export const STONES_IN_TONNE = 157.4730444177697;
/** One kilogram (kg) is approximately 0.15747304441776971 stones. */
export const STONES_IN_KILOGRAM = 0.15747304441776971;
/** One hectogram (hg) is approximately 0.01574730444177697 stones. */
export const STONES_IN_HECTOGRAM = 0.01574730444177697;
/** One decagram (dag) is approximately 0.001574730444177697 stones. */
export const STONES_IN_DECAGRAM = 0.001574730444177697;
/** One gram (g) is approximately 0.0001574730444177697 stones. */
export const STONES_IN_GRAM = 0.0001574730444177697;
/** One decigram (dg) is approximately 0.00001574730444177697 stones. */
export const STONES_IN_DECIGRAM = 0.00001574730444177697;
/** One centigram (cg) is approximately 0.000001574730444177697 stones. */
export const STONES_IN_CENTIGRAM = 0.000001574730444177697;
/** One milligram (mg) is approximately 1.574730444177697e-7 stones. */
export const STONES_IN_MILLIGRAM = 1.574730444177697e-7;
/** One microgram (µg) is approximately 1.5747304441776971e-10 stones. */
export const STONES_IN_MICROGRAM = 1.5747304441776971e-10;
/** One nanogram (ng) is approximately 1.574730444177697e-13 stones. */
export const STONES_IN_NANOGRAM = 1.574730444177697e-13;
/** One picogram (pg) is approximately 1.574730444177697e-16 stones. */
export const STONES_IN_PICOGRAM = 1.574730444177697e-16;
/** One femtogram (fg) is approximately 1.574730444177697e-19 stones. */
export const STONES_IN_FEMTOGRAM = 1.574730444177697e-19;
/** One attogram (ag) is approximately 1.574730444177697e-22 stones. */
export const STONES_IN_ATTOGRAM = 1.574730444177697e-22;
/** One long ton (UK) equals 160 stones. */
export const STONES_IN_LONG_TON = 160;
/** One short ton (US) is approximately 142.85714285714286 stones. */
export const STONES_IN_SHORT_TON = 142.85714285714286;
/** One pound (lb) is approximately 0.07142857142857142 stones. */
export const STONES_IN_POUND = 0.07142857142857142;
/** One ounce (oz) is approximately 0.004464285714285714 stones. */
export const STONES_IN_OUNCE = 0.004464285714285714;
/** One dram (dr) is approximately 0.00027901785714285713 stones. */
export const STONES_IN_DRAM = 0.00027901785714285713;
/** One grain (gr) is approximately 0.000010204081632653061 stones. */
export const STONES_IN_GRAIN = 0.000010204081632653061;
/** One carat (ct) is approximately 0.00003149460888355394 stones. */
export const STONES_IN_CARAT = 0.00003149460888355394;
/** One troy ounce (oz t) is approximately 0.004897959183673469 stones. */
export const STONES_IN_TROY_OUNCE = 0.004897959183673469;
/** One dalton (Da) is approximately 2.614901425574811e-28 stones. */
export const STONES_IN_DALTON = 2.614901425574811e-28;

/**
 * Masses expressed in stones (st).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Stones } from "magic-numbers/mass/stones";
 *
 * const factor = Stones.GRAM; // 0.0001574730444177697
 * ```
 */
export enum Stones {
  /** One tonne (t). */
  TONNE = STONES_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = STONES_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = STONES_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = STONES_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = STONES_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = STONES_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = STONES_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = STONES_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = STONES_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = STONES_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = STONES_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = STONES_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = STONES_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = STONES_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = STONES_IN_SHORT_TON,
  /** One pound (lb). */
  POUND = STONES_IN_POUND,
  /** One ounce (oz). */
  OUNCE = STONES_IN_OUNCE,
  /** One dram (dr). */
  DRAM = STONES_IN_DRAM,
  /** One grain (gr). */
  GRAIN = STONES_IN_GRAIN,
  /** One carat (ct). */
  CARAT = STONES_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = STONES_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = STONES_IN_DALTON,
}
