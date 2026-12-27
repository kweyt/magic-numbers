/** One tonne (t) is approximately 15,432,358.352941431 grains. */
export const GRAINS_IN_TONNE = 15_432_358.352941431;
/** One kilogram (kg) is approximately 15,432.35835294143 grains. */
export const GRAINS_IN_KILOGRAM = 15_432.35835294143;
/** One hectogram (hg) is approximately 1,543.235835294143 grains. */
export const GRAINS_IN_HECTOGRAM = 1543.235835294143;
/** One decagram (dag) is approximately 154.3235835294143 grains. */
export const GRAINS_IN_DECAGRAM = 154.3235835294143;
/** One gram (g) is approximately 15.432358352941431 grains. */
export const GRAINS_IN_GRAM = 15.432358352941431;
/** One decigram (dg) is approximately 1.543235835294143 grains. */
export const GRAINS_IN_DECIGRAM = 1.543235835294143;
/** One centigram (cg) is approximately 0.1543235835294143 grains. */
export const GRAINS_IN_CENTIGRAM = 0.1543235835294143;
/** One milligram (mg) is approximately 0.015432358352941431 grains. */
export const GRAINS_IN_MILLIGRAM = 0.015432358352941431;
/** One microgram (µg) is approximately 0.00001543235835294143 grains. */
export const GRAINS_IN_MICROGRAM = 0.00001543235835294143;
/** One nanogram (ng) is approximately 1.543235835294143e-8 grains. */
export const GRAINS_IN_NANOGRAM = 1.543235835294143e-8;
/** One picogram (pg) is approximately 1.543235835294143e-11 grains. */
export const GRAINS_IN_PICOGRAM = 1.543235835294143e-11;
/** One femtogram (fg) is approximately 1.5432358352941432e-14 grains. */
export const GRAINS_IN_FEMTOGRAM = 1.5432358352941432e-14;
/** One attogram (ag) is approximately 1.5432358352941432e-17 grains. */
export const GRAINS_IN_ATTOGRAM = 1.5432358352941432e-17;
/** One long ton (UK) equals 15,680,000 grains. */
export const GRAINS_IN_LONG_TON = 15_680_000;
/** One short ton (US) equals 14,000,000 grains. */
export const GRAINS_IN_SHORT_TON = 14_000_000;
/** One stone (st) equals 98,000 grains. */
export const GRAINS_IN_STONE = 98_000;
/** One pound (lb) equals 7,000 grains. */
export const GRAINS_IN_POUND = 7000;
/** One ounce (oz) equals 437.5 grains. */
export const GRAINS_IN_OUNCE = 437.5;
/** One dram (dr) equals 27.34375 grains. */
export const GRAINS_IN_DRAM = 27.34375;
/** One carat (ct) is approximately 3.086471670588286 grains. */
export const GRAINS_IN_CARAT = 3.086471670588286;
/** One troy ounce (oz t) equals 480 grains. */
export const GRAINS_IN_TROY_OUNCE = 480;
/** One dalton (Da) is approximately 2.5626033970633147e-23 grains. */
export const GRAINS_IN_DALTON = 2.5626033970633147e-23;

/**
 * Masses expressed in grains (gr).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Grains } from "magic-numbers/mass/grains";
 *
 * const factor = Grains.GRAM; // 15.432358352941431
 * ```
 */
export enum Grains {
  /** One tonne (t). */
  TONNE = GRAINS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = GRAINS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = GRAINS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = GRAINS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = GRAINS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = GRAINS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = GRAINS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = GRAINS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = GRAINS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = GRAINS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = GRAINS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = GRAINS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = GRAINS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = GRAINS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = GRAINS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = GRAINS_IN_STONE,
  /** One pound (lb). */
  POUND = GRAINS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = GRAINS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = GRAINS_IN_DRAM,
  /** One carat (ct). */
  CARAT = GRAINS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = GRAINS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = GRAINS_IN_DALTON,
}
