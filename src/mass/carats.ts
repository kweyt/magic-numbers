/** One tonne (t) equals 5,000,000 carats. */
export const CARATS_IN_TONNE = 5_000_000;
/** One kilogram (kg) equals 5,000 carats. */
export const CARATS_IN_KILOGRAM = 5000;
/** One hectogram (hg) equals 500 carats. */
export const CARATS_IN_HECTOGRAM = 500;
/** One decagram (dag) equals 50 carats. */
export const CARATS_IN_DECAGRAM = 50;
/** One gram (g) equals 5 carats. */
export const CARATS_IN_GRAM = 5;
/** One decigram (dg) equals 0.5 carats. */
export const CARATS_IN_DECIGRAM = 0.5;
/** One centigram (cg) equals 0.05 carats. */
export const CARATS_IN_CENTIGRAM = 0.05;
/** One milligram (mg) equals 0.005 carats. */
export const CARATS_IN_MILLIGRAM = 0.005;
/** One microgram (µg) equals 0.000005 carats. */
export const CARATS_IN_MICROGRAM = 0.000005;
/** One nanogram (ng) equals 5e-9 carats. */
export const CARATS_IN_NANOGRAM = 5e-9;
/** One picogram (pg) equals 5e-12 carats. */
export const CARATS_IN_PICOGRAM = 5e-12;
/** One femtogram (fg) equals 5e-15 carats. */
export const CARATS_IN_FEMTOGRAM = 5e-15;
/** One attogram (ag) equals 5e-18 carats. */
export const CARATS_IN_ATTOGRAM = 5e-18;
/** One long ton (UK) equals 5,080,234.544 carats. */
export const CARATS_IN_LONG_TON = 5_080_234.544;
/** One short ton (US) equals 4,535,923.7 carats. */
export const CARATS_IN_SHORT_TON = 4_535_923.7;
/** One stone (st) equals 31,751.4659 carats. */
export const CARATS_IN_STONE = 31_751.4659;
/** One pound (lb) equals 2,267.96185 carats. */
export const CARATS_IN_POUND = 2267.96185;
/** One ounce (oz) equals 141.747615625 carats. */
export const CARATS_IN_OUNCE = 141.747615625;
/** One dram (dr) equals 8.8592259765625 carats. */
export const CARATS_IN_DRAM = 8.8592259765625;
/** One grain (gr) equals 0.32399455 carats. */
export const CARATS_IN_GRAIN = 0.32399455;
/** One troy ounce (oz t) equals 155.517384 carats. */
export const CARATS_IN_TROY_OUNCE = 155.517384;
/** One dalton (Da) is approximately 8.3026953446e-24 carats. */
export const CARATS_IN_DALTON = 8.3026953446e-24;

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
  TONNE = CARATS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = CARATS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = CARATS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = CARATS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = CARATS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = CARATS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = CARATS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = CARATS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = CARATS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = CARATS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = CARATS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = CARATS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = CARATS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = CARATS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = CARATS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = CARATS_IN_STONE,
  /** One pound (lb). */
  POUND = CARATS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = CARATS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = CARATS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = CARATS_IN_GRAIN,
  /** One troy ounce (oz t). */
  TROY_OUNCE = CARATS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = CARATS_IN_DALTON,
}
