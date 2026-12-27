/** One tonne (t) is approximately 6.022140753667369e29 daltons. */
export const DALTONS_IN_TONNE = 6.022140753667369e29;
/** One kilogram (kg) is approximately 6.022140753667369e26 daltons. */
export const DALTONS_IN_KILOGRAM = 6.022140753667369e26;
/** One hectogram (hg) is approximately 6.022140753667369e25 daltons. */
export const DALTONS_IN_HECTOGRAM = 6.022140753667369e25;
/** One decagram (dag) is approximately 6.022140753667369e24 daltons. */
export const DALTONS_IN_DECAGRAM = 6.022140753667369e24;
/** One gram (g) is approximately 6.022140753667369e23 daltons. */
export const DALTONS_IN_GRAM = 6.022140753667369e23;
/** One decigram (dg) is approximately 6.022140753667369e22 daltons. */
export const DALTONS_IN_DECIGRAM = 6.022140753667369e22;
/** One centigram (cg) is approximately 6.022140753667369e21 daltons. */
export const DALTONS_IN_CENTIGRAM = 6.022140753667369e21;
/** One milligram (mg) is approximately 602,214,075,366,736,900,000 daltons. */
export const DALTONS_IN_MILLIGRAM = 602_214_075_366_736_900_000;
/** One microgram (µg) is approximately 602,214,075,366,736,900 daltons. */
export const DALTONS_IN_MICROGRAM = 602_214_075_366_736_900;
/** One nanogram (ng) is approximately 602,214,075,366,736.9 daltons. */
export const DALTONS_IN_NANOGRAM = 602_214_075_366_736.9;
/** One picogram (pg) is approximately 602,214,075,366.7369 daltons. */
export const DALTONS_IN_PICOGRAM = 602_214_075_366.7369;
/** One femtogram (fg) is approximately 602,214,075.3667369 daltons. */
export const DALTONS_IN_FEMTOGRAM = 602_214_075.3667369;
/** One attogram (ag) is approximately 602,214.0753667369 daltons. */
export const DALTONS_IN_ATTOGRAM = 602_214.0753667369;
/** One long ton (UK) is approximately 6.118777497122232e29 daltons. */
export const DALTONS_IN_LONG_TON = 6.118777497122232e29;
/** One short ton (US) is approximately 5.4631941938591365e29 daltons. */
export const DALTONS_IN_SHORT_TON = 5.4631941938591365e29;
/** One stone (st) is approximately 3.824235935701395e27 daltons. */
export const DALTONS_IN_STONE = 3.824235935701395e27;
/** One pound (lb) is approximately 2.731597096929568e26 daltons. */
export const DALTONS_IN_POUND = 2.731597096929568e26;
/** One ounce (oz) is approximately 1.70724818558098e25 daltons. */
export const DALTONS_IN_OUNCE = 1.70724818558098e25;
/** One dram (dr) is approximately 1.0670301159881125e24 daltons. */
export const DALTONS_IN_DRAM = 1.0670301159881125e24;
/** One grain (gr) is approximately 3.90228156704224e22 daltons. */
export const DALTONS_IN_GRAIN = 3.90228156704224e22;
/** One carat (ct) is approximately 1.2044281507334738e23 daltons. */
export const DALTONS_IN_CARAT = 1.2044281507334738e23;
/** One troy ounce (oz t) is approximately 1.8730951521802752e25 daltons. */
export const DALTONS_IN_TROY_OUNCE = 1.8730951521802752e25;

/**
 * Masses expressed in daltons (Da).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Daltons } from "magic-numbers/mass/daltons";
 *
 * const factor = Daltons.GRAM; // 6.022140753667369e+23
 * ```
 */
export enum Daltons {
  /** One tonne (t). */
  TONNE = DALTONS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = DALTONS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = DALTONS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = DALTONS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = DALTONS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = DALTONS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = DALTONS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = DALTONS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = DALTONS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = DALTONS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = DALTONS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = DALTONS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = DALTONS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = DALTONS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = DALTONS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = DALTONS_IN_STONE,
  /** One pound (lb). */
  POUND = DALTONS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = DALTONS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = DALTONS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = DALTONS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = DALTONS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = DALTONS_IN_TROY_OUNCE,
}
