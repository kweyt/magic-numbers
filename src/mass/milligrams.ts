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
  TONNE = 1_000_000_000,
  /** One kilogram (kg). */
  KILOGRAM = 1_000_000,
  /** One hectogram (hg). */
  HECTOGRAM = 100_000,
  /** One decagram (dag). */
  DECAGRAM = 10_000,
  /** One gram (g). */
  GRAM = 1000,
  /** One decigram (dg). */
  DECIGRAM = 100,
  /** One centigram (cg). */
  CENTIGRAM = 10,
  /** One microgram (µg). */
  MICROGRAM = 0.001,
  /** One nanogram (ng). */
  NANOGRAM = 0.000001,
  /** One picogram (pg). */
  PICOGRAM = 1e-9,
  /** One femtogram (fg). */
  FEMTOGRAM = 1e-12,
  /** One attogram (ag). */
  ATTOGRAM = 1e-15,
  /** One long ton (UK). */
  LONG_TON = 1_016_046_908.8,
  /** One short ton (US). */
  SHORT_TON = 907_184_740,
  /** One stone (st). */
  STONE = 6_350_293.18,
  /** One pound (lb). */
  POUND = 453_592.37,
  /** One ounce (oz). */
  OUNCE = 28_349.523125,
  /** One dram (dr). */
  DRAM = 1771.8451953125,
  /** One grain (gr). */
  GRAIN = 64.79891,
  /** One carat (ct). */
  CARAT = 200,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 31_103.4768,
  /** One dalton (Da). */
  DALTON = 1.66053906892e-21,
}

/** One tonne (t) equals 1,000,000,000 milligrams. */
export const MILLIGRAMS_IN_TONNE = Milligrams.TONNE;
/** One kilogram (kg) equals 1,000,000 milligrams. */
export const MILLIGRAMS_IN_KILOGRAM = Milligrams.KILOGRAM;
/** One hectogram (hg) equals 100,000 milligrams. */
export const MILLIGRAMS_IN_HECTOGRAM = Milligrams.HECTOGRAM;
/** One decagram (dag) equals 10,000 milligrams. */
export const MILLIGRAMS_IN_DECAGRAM = Milligrams.DECAGRAM;
/** One gram (g) equals 1,000 milligrams. */
export const MILLIGRAMS_IN_GRAM = Milligrams.GRAM;
/** One decigram (dg) equals 100 milligrams. */
export const MILLIGRAMS_IN_DECIGRAM = Milligrams.DECIGRAM;
/** One centigram (cg) equals 10 milligrams. */
export const MILLIGRAMS_IN_CENTIGRAM = Milligrams.CENTIGRAM;
/** One microgram (µg) equals 0.001 milligrams. */
export const MILLIGRAMS_IN_MICROGRAM = Milligrams.MICROGRAM;
/** One nanogram (ng) equals 0.000001 milligrams. */
export const MILLIGRAMS_IN_NANOGRAM = Milligrams.NANOGRAM;
/** One picogram (pg) equals 1e-9 milligrams. */
export const MILLIGRAMS_IN_PICOGRAM = Milligrams.PICOGRAM;
/** One femtogram (fg) equals 1e-12 milligrams. */
export const MILLIGRAMS_IN_FEMTOGRAM = Milligrams.FEMTOGRAM;
/** One attogram (ag) equals 1e-15 milligrams. */
export const MILLIGRAMS_IN_ATTOGRAM = Milligrams.ATTOGRAM;
/** One long ton (UK) equals 1,016,046,908.8 milligrams. */
export const MILLIGRAMS_IN_LONG_TON = Milligrams.LONG_TON;
/** One short ton (US) equals 907,184,740 milligrams. */
export const MILLIGRAMS_IN_SHORT_TON = Milligrams.SHORT_TON;
/** One stone (st) equals 6,350,293.18 milligrams. */
export const MILLIGRAMS_IN_STONE = Milligrams.STONE;
/** One pound (lb) equals 453,592.37 milligrams. */
export const MILLIGRAMS_IN_POUND = Milligrams.POUND;
/** One ounce (oz) equals 28,349.523125 milligrams. */
export const MILLIGRAMS_IN_OUNCE = Milligrams.OUNCE;
/** One dram (dr) equals 1,771.8451953125 milligrams. */
export const MILLIGRAMS_IN_DRAM = Milligrams.DRAM;
/** One grain (gr) equals 64.79891 milligrams. */
export const MILLIGRAMS_IN_GRAIN = Milligrams.GRAIN;
/** One carat (ct) equals 200 milligrams. */
export const MILLIGRAMS_IN_CARAT = Milligrams.CARAT;
/** One troy ounce (oz t) equals 31,103.4768 milligrams. */
export const MILLIGRAMS_IN_TROY_OUNCE = Milligrams.TROY_OUNCE;
/** One dalton (Da) is approximately 1.66053906892e-21 milligrams. */
export const MILLIGRAMS_IN_DALTON = Milligrams.DALTON;
