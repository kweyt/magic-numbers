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
  TONNE = 6.022140753667369e29,
  /** One kilogram (kg). */
  KILOGRAM = 6.022140753667369e26,
  /** One hectogram (hg). */
  HECTOGRAM = 6.022140753667369e25,
  /** One decagram (dag). */
  DECAGRAM = 6.022140753667369e24,
  /** One gram (g). */
  GRAM = 6.022140753667369e23,
  /** One decigram (dg). */
  DECIGRAM = 6.022140753667369e22,
  /** One centigram (cg). */
  CENTIGRAM = 6.022140753667369e21,
  /** One milligram (mg). */
  MILLIGRAM = 602_214_075_366_736_900_000,
  /** One microgram (µg). */
  MICROGRAM = 602_214_075_366_736_900,
  /** One nanogram (ng). */
  NANOGRAM = 602_214_075_366_736.9,
  /** One picogram (pg). */
  PICOGRAM = 602_214_075_366.7369,
  /** One femtogram (fg). */
  FEMTOGRAM = 602_214_075.3667369,
  /** One attogram (ag). */
  ATTOGRAM = 602_214.0753667369,
  /** One long ton (UK). */
  LONG_TON = 6.118777497122232e29,
  /** One short ton (US). */
  SHORT_TON = 5.4631941938591365e29,
  /** One stone (st). */
  STONE = 3.824235935701395e27,
  /** One pound (lb). */
  POUND = 2.731597096929568e26,
  /** One ounce (oz). */
  OUNCE = 1.70724818558098e25,
  /** One dram (dr). */
  DRAM = 1.0670301159881125e24,
  /** One grain (gr). */
  GRAIN = 3.90228156704224e22,
  /** One carat (ct). */
  CARAT = 1.2044281507334738e23,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 1.8730951521802752e25,
}

/** One tonne (t) is approximately 6.022140753667369e29 daltons. */
export const DALTONS_IN_TONNE = Daltons.TONNE;
/** One kilogram (kg) is approximately 6.022140753667369e26 daltons. */
export const DALTONS_IN_KILOGRAM = Daltons.KILOGRAM;
/** One hectogram (hg) is approximately 6.022140753667369e25 daltons. */
export const DALTONS_IN_HECTOGRAM = Daltons.HECTOGRAM;
/** One decagram (dag) is approximately 6.022140753667369e24 daltons. */
export const DALTONS_IN_DECAGRAM = Daltons.DECAGRAM;
/** One gram (g) is approximately 6.022140753667369e23 daltons. */
export const DALTONS_IN_GRAM = Daltons.GRAM;
/** One decigram (dg) is approximately 6.022140753667369e22 daltons. */
export const DALTONS_IN_DECIGRAM = Daltons.DECIGRAM;
/** One centigram (cg) is approximately 6.022140753667369e21 daltons. */
export const DALTONS_IN_CENTIGRAM = Daltons.CENTIGRAM;
/** One milligram (mg) is approximately 602,214,075,366,736,900,000 daltons. */
export const DALTONS_IN_MILLIGRAM = Daltons.MILLIGRAM;
/** One microgram (µg) is approximately 602,214,075,366,736,900 daltons. */
export const DALTONS_IN_MICROGRAM = Daltons.MICROGRAM;
/** One nanogram (ng) is approximately 602,214,075,366,736.9 daltons. */
export const DALTONS_IN_NANOGRAM = Daltons.NANOGRAM;
/** One picogram (pg) is approximately 602,214,075,366.7369 daltons. */
export const DALTONS_IN_PICOGRAM = Daltons.PICOGRAM;
/** One femtogram (fg) is approximately 602,214,075.3667369 daltons. */
export const DALTONS_IN_FEMTOGRAM = Daltons.FEMTOGRAM;
/** One attogram (ag) is approximately 602,214.0753667369 daltons. */
export const DALTONS_IN_ATTOGRAM = Daltons.ATTOGRAM;
/** One long ton (UK) is approximately 6.118777497122232e29 daltons. */
export const DALTONS_IN_LONG_TON = Daltons.LONG_TON;
/** One short ton (US) is approximately 5.4631941938591365e29 daltons. */
export const DALTONS_IN_SHORT_TON = Daltons.SHORT_TON;
/** One stone (st) is approximately 3.824235935701395e27 daltons. */
export const DALTONS_IN_STONE = Daltons.STONE;
/** One pound (lb) is approximately 2.731597096929568e26 daltons. */
export const DALTONS_IN_POUND = Daltons.POUND;
/** One ounce (oz) is approximately 1.70724818558098e25 daltons. */
export const DALTONS_IN_OUNCE = Daltons.OUNCE;
/** One dram (dr) is approximately 1.0670301159881125e24 daltons. */
export const DALTONS_IN_DRAM = Daltons.DRAM;
/** One grain (gr) is approximately 3.90228156704224e22 daltons. */
export const DALTONS_IN_GRAIN = Daltons.GRAIN;
/** One carat (ct) is approximately 1.2044281507334738e23 daltons. */
export const DALTONS_IN_CARAT = Daltons.CARAT;
/** One troy ounce (oz t) is approximately 1.8730951521802752e25 daltons. */
export const DALTONS_IN_TROY_OUNCE = Daltons.TROY_OUNCE;
