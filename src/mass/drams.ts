/** One tonne (t) is approximately 564,383.3911932866 drams. */
export const DRAMS_IN_TONNE = 564_383.3911932866;
/** One kilogram (kg) is approximately 564.3833911932866 drams. */
export const DRAMS_IN_KILOGRAM = 564.3833911932866;
/** One hectogram (hg) is approximately 56.43833911932866 drams. */
export const DRAMS_IN_HECTOGRAM = 56.43833911932866;
/** One decagram (dag) is approximately 5.643833911932866 drams. */
export const DRAMS_IN_DECAGRAM = 5.643833911932866;
/** One gram (g) is approximately 0.5643833911932866 drams. */
export const DRAMS_IN_GRAM = 0.5643833911932866;
/** One decigram (dg) is approximately 0.05643833911932866 drams. */
export const DRAMS_IN_DECIGRAM = 0.05643833911932866;
/** One centigram (cg) is approximately 0.005643833911932866 drams. */
export const DRAMS_IN_CENTIGRAM = 0.005643833911932866;
/** One milligram (mg) is approximately 0.0005643833911932866 drams. */
export const DRAMS_IN_MILLIGRAM = 0.0005643833911932866;
/** One microgram (µg) is approximately 5.643833911932866e-7 drams. */
export const DRAMS_IN_MICROGRAM = 5.643833911932866e-7;
/** One nanogram (ng) is approximately 5.643833911932866e-10 drams. */
export const DRAMS_IN_NANOGRAM = 5.643833911932866e-10;
/** One picogram (pg) is approximately 5.643833911932866e-13 drams. */
export const DRAMS_IN_PICOGRAM = 5.643833911932866e-13;
/** One femtogram (fg) is approximately 5.643833911932866e-16 drams. */
export const DRAMS_IN_FEMTOGRAM = 5.643833911932866e-16;
/** One attogram (ag) is approximately 5.643833911932866e-19 drams. */
export const DRAMS_IN_ATTOGRAM = 5.643833911932866e-19;
/** One long ton (UK) equals 573,440 drams. */
export const DRAMS_IN_LONG_TON = 573_440;
/** One short ton (US) equals 512,000 drams. */
export const DRAMS_IN_SHORT_TON = 512_000;
/** One stone (st) equals 3,584 drams. */
export const DRAMS_IN_STONE = 3584;
/** One pound (lb) equals 256 drams. */
export const DRAMS_IN_POUND = 256;
/** One ounce (oz) equals 16 drams. */
export const DRAMS_IN_OUNCE = 16;
/** One grain (gr) is approximately 0.036571428571428574 drams. */
export const DRAMS_IN_GRAIN = 0.036571428571428574;
/** One carat (ct) is approximately 0.11287667823865732 drams. */
export const DRAMS_IN_CARAT = 0.11287667823865732;
/** One troy ounce (oz t) is approximately 17.554285714285715 drams. */
export const DRAMS_IN_TROY_OUNCE = 17.554285714285715;
/** One dalton (Da) is approximately 9.371806709260122e-25 drams. */
export const DRAMS_IN_DALTON = 9.371806709260122e-25;

/**
 * Masses expressed in drams (dr).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Drams } from "magic-numbers/mass/drams";
 *
 * const factor = Drams.GRAM; // 0.5643833911932866
 * ```
 */
export enum Drams {
  /** One tonne (t). */
  TONNE = DRAMS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = DRAMS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = DRAMS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = DRAMS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = DRAMS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = DRAMS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = DRAMS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = DRAMS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = DRAMS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = DRAMS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = DRAMS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = DRAMS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = DRAMS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = DRAMS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = DRAMS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = DRAMS_IN_STONE,
  /** One pound (lb). */
  POUND = DRAMS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = DRAMS_IN_OUNCE,
  /** One grain (gr). */
  GRAIN = DRAMS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = DRAMS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = DRAMS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = DRAMS_IN_DALTON,
}
