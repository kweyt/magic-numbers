/** One tonne (t) is approximately 32,150.74656862798 troy ounces. */
export const TROY_OUNCES_IN_TONNE = 32_150.74656862798;
/** One kilogram (kg) is approximately 32.15074656862798 troy ounces. */
export const TROY_OUNCES_IN_KILOGRAM = 32.15074656862798;
/** One hectogram (hg) is approximately 3.215074656862798 troy ounces. */
export const TROY_OUNCES_IN_HECTOGRAM = 3.215074656862798;
/** One decagram (dag) is approximately 0.3215074656862798 troy ounces. */
export const TROY_OUNCES_IN_DECAGRAM = 0.3215074656862798;
/** One gram (g) is approximately 0.03215074656862798 troy ounces. */
export const TROY_OUNCES_IN_GRAM = 0.03215074656862798;
/** One decigram (dg) is approximately 0.003215074656862798 troy ounces. */
export const TROY_OUNCES_IN_DECIGRAM = 0.003215074656862798;
/** One centigram (cg) is approximately 0.0003215074656862798 troy ounces. */
export const TROY_OUNCES_IN_CENTIGRAM = 0.0003215074656862798;
/** One milligram (mg) is approximately 0.00003215074656862798 troy ounces. */
export const TROY_OUNCES_IN_MILLIGRAM = 0.00003215074656862798;
/** One microgram (µg) is approximately 3.215074656862798e-8 troy ounces. */
export const TROY_OUNCES_IN_MICROGRAM = 3.215074656862798e-8;
/** One nanogram (ng) is approximately 3.215074656862798e-11 troy ounces. */
export const TROY_OUNCES_IN_NANOGRAM = 3.215074656862798e-11;
/** One picogram (pg) is approximately 3.215074656862798e-14 troy ounces. */
export const TROY_OUNCES_IN_PICOGRAM = 3.215074656862798e-14;
/** One femtogram (fg) is approximately 3.215074656862798e-17 troy ounces. */
export const TROY_OUNCES_IN_FEMTOGRAM = 3.215074656862798e-17;
/** One attogram (ag) is approximately 3.215074656862798e-20 troy ounces. */
export const TROY_OUNCES_IN_ATTOGRAM = 3.215074656862798e-20;
/** One long ton (UK) is approximately 32,666.666666666668 troy ounces. */
export const TROY_OUNCES_IN_LONG_TON = 32_666.666666666668;
/** One short ton (US) is approximately 29,166.666666666668 troy ounces. */
export const TROY_OUNCES_IN_SHORT_TON = 29_166.666666666668;
/** One stone (st) is approximately 204.16666666666666 troy ounces. */
export const TROY_OUNCES_IN_STONE = 204.16666666666666;
/** One pound (lb) is approximately 14.583333333333334 troy ounces. */
export const TROY_OUNCES_IN_POUND = 14.583333333333334;
/** One ounce (oz) is approximately 0.9114583333333334 troy ounces. */
export const TROY_OUNCES_IN_OUNCE = 0.9114583333333334;
/** One dram (dr) is approximately 0.056966145833333336 troy ounces. */
export const TROY_OUNCES_IN_DRAM = 0.056966145833333336;
/** One grain (gr) is approximately 0.0020833333333333333 troy ounces. */
export const TROY_OUNCES_IN_GRAIN = 0.0020833333333333333;
/** One carat (ct) is approximately 0.006430149313725596 troy ounces. */
export const TROY_OUNCES_IN_CARAT = 0.006430149313725596;
/** One dalton (Da) is approximately 5.338757077215239e-26 troy ounces. */
export const TROY_OUNCES_IN_DALTON = 5.338757077215239e-26;

/**
 * Masses expressed in troy ounces (oz t).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { TroyOunces } from "magic-numbers/mass/troy-ounces";
 *
 * const factor = TroyOunces.GRAM; // 0.03215074656862798
 * ```
 */
export enum TroyOunces {
  /** One tonne (t). */
  TONNE = TROY_OUNCES_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = TROY_OUNCES_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = TROY_OUNCES_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = TROY_OUNCES_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = TROY_OUNCES_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = TROY_OUNCES_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = TROY_OUNCES_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = TROY_OUNCES_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = TROY_OUNCES_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = TROY_OUNCES_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = TROY_OUNCES_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = TROY_OUNCES_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = TROY_OUNCES_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = TROY_OUNCES_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = TROY_OUNCES_IN_SHORT_TON,
  /** One stone (st). */
  STONE = TROY_OUNCES_IN_STONE,
  /** One pound (lb). */
  POUND = TROY_OUNCES_IN_POUND,
  /** One ounce (oz). */
  OUNCE = TROY_OUNCES_IN_OUNCE,
  /** One dram (dr). */
  DRAM = TROY_OUNCES_IN_DRAM,
  /** One grain (gr). */
  GRAIN = TROY_OUNCES_IN_GRAIN,
  /** One carat (ct). */
  CARAT = TROY_OUNCES_IN_CARAT,
  /** One dalton (Da). */
  DALTON = TROY_OUNCES_IN_DALTON,
}
