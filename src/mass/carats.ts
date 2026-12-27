/**
 * Masses expressed in carats (ct).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Carats } from "magic-numbers/mass/carats";
 *
 * const factor = Carats.GRAM; // 5
 * ```
 */
export enum Carats {
  /** One tonne (t). */
  TONNE = 5_000_000,
  /** One kilogram (kg). */
  KILOGRAM = 5000,
  /** One hectogram (hg). */
  HECTOGRAM = 500,
  /** One decagram (dag). */
  DECAGRAM = 50,
  /** One gram (g). */
  GRAM = 5,
  /** One decigram (dg). */
  DECIGRAM = 0.5,
  /** One centigram (cg). */
  CENTIGRAM = 0.05,
  /** One milligram (mg). */
  MILLIGRAM = 0.005,
  /** One microgram (µg). */
  MICROGRAM = 0.000005,
  /** One nanogram (ng). */
  NANOGRAM = 5e-9,
  /** One picogram (pg). */
  PICOGRAM = 5e-12,
  /** One femtogram (fg). */
  FEMTOGRAM = 5e-15,
  /** One attogram (ag). */
  ATTOGRAM = 5e-18,
  /** One long ton (UK). */
  LONG_TON = 5_080_234.544,
  /** One short ton (US). */
  SHORT_TON = 4_535_923.7,
  /** One stone (st). */
  STONE = 31_751.4659,
  /** One pound (lb). */
  POUND = 2267.96185,
  /** One ounce (oz). */
  OUNCE = 141.747615625,
  /** One dram (dr). */
  DRAM = 8.8592259765625,
  /** One grain (gr). */
  GRAIN = 0.32399455,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 155.517384,
  /** One dalton (Da). */
  DALTON = 8.3026953446e-24,
}

/** One tonne (t) equals 5,000,000 carats. */
export const CARATS_IN_TONNE = Carats.TONNE;
/** One kilogram (kg) equals 5,000 carats. */
export const CARATS_IN_KILOGRAM = Carats.KILOGRAM;
/** One hectogram (hg) equals 500 carats. */
export const CARATS_IN_HECTOGRAM = Carats.HECTOGRAM;
/** One decagram (dag) equals 50 carats. */
export const CARATS_IN_DECAGRAM = Carats.DECAGRAM;
/** One gram (g) equals 5 carats. */
export const CARATS_IN_GRAM = Carats.GRAM;
/** One decigram (dg) equals 0.5 carats. */
export const CARATS_IN_DECIGRAM = Carats.DECIGRAM;
/** One centigram (cg) equals 0.05 carats. */
export const CARATS_IN_CENTIGRAM = Carats.CENTIGRAM;
/** One milligram (mg) equals 0.005 carats. */
export const CARATS_IN_MILLIGRAM = Carats.MILLIGRAM;
/** One microgram (µg) equals 0.000005 carats. */
export const CARATS_IN_MICROGRAM = Carats.MICROGRAM;
/** One nanogram (ng) equals 5e-9 carats. */
export const CARATS_IN_NANOGRAM = Carats.NANOGRAM;
/** One picogram (pg) equals 5e-12 carats. */
export const CARATS_IN_PICOGRAM = Carats.PICOGRAM;
/** One femtogram (fg) equals 5e-15 carats. */
export const CARATS_IN_FEMTOGRAM = Carats.FEMTOGRAM;
/** One attogram (ag) equals 5e-18 carats. */
export const CARATS_IN_ATTOGRAM = Carats.ATTOGRAM;
/** One long ton (UK) equals 5,080,234.544 carats. */
export const CARATS_IN_LONG_TON = Carats.LONG_TON;
/** One short ton (US) equals 4,535,923.7 carats. */
export const CARATS_IN_SHORT_TON = Carats.SHORT_TON;
/** One stone (st) equals 31,751.4659 carats. */
export const CARATS_IN_STONE = Carats.STONE;
/** One pound (lb) equals 2,267.96185 carats. */
export const CARATS_IN_POUND = Carats.POUND;
/** One ounce (oz) equals 141.747615625 carats. */
export const CARATS_IN_OUNCE = Carats.OUNCE;
/** One dram (dr) equals 8.8592259765625 carats. */
export const CARATS_IN_DRAM = Carats.DRAM;
/** One grain (gr) equals 0.32399455 carats. */
export const CARATS_IN_GRAIN = Carats.GRAIN;
/** One troy ounce (oz t) equals 155.517384 carats. */
export const CARATS_IN_TROY_OUNCE = Carats.TROY_OUNCE;
/** One dalton (Da) is approximately 8.3026953446e-24 carats. */
export const CARATS_IN_DALTON = Carats.DALTON;
