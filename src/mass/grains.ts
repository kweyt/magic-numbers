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
  TONNE = 15_432_358.352941431,
  /** One kilogram (kg). */
  KILOGRAM = 15_432.35835294143,
  /** One hectogram (hg). */
  HECTOGRAM = 1543.235835294143,
  /** One decagram (dag). */
  DECAGRAM = 154.3235835294143,
  /** One gram (g). */
  GRAM = 15.432358352941431,
  /** One decigram (dg). */
  DECIGRAM = 1.543235835294143,
  /** One centigram (cg). */
  CENTIGRAM = 0.1543235835294143,
  /** One milligram (mg). */
  MILLIGRAM = 0.015432358352941431,
  /** One microgram (µg). */
  MICROGRAM = 0.00001543235835294143,
  /** One nanogram (ng). */
  NANOGRAM = 1.543235835294143e-8,
  /** One picogram (pg). */
  PICOGRAM = 1.543235835294143e-11,
  /** One femtogram (fg). */
  FEMTOGRAM = 1.5432358352941432e-14,
  /** One attogram (ag). */
  ATTOGRAM = 1.5432358352941432e-17,
  /** One long ton (UK). */
  LONG_TON = 15_680_000,
  /** One short ton (US). */
  SHORT_TON = 14_000_000,
  /** One stone (st). */
  STONE = 98_000,
  /** One pound (lb). */
  POUND = 7000,
  /** One ounce (oz). */
  OUNCE = 437.5,
  /** One dram (dr). */
  DRAM = 27.34375,
  /** One carat (ct). */
  CARAT = 3.086471670588286,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 480,
  /** One dalton (Da). */
  DALTON = 2.5626033970633147e-23,
}

/** One tonne (t) is approximately 15,432,358.352941431 grains. */
export const GRAINS_IN_TONNE = Grains.TONNE;
/** One kilogram (kg) is approximately 15,432.35835294143 grains. */
export const GRAINS_IN_KILOGRAM = Grains.KILOGRAM;
/** One hectogram (hg) is approximately 1,543.235835294143 grains. */
export const GRAINS_IN_HECTOGRAM = Grains.HECTOGRAM;
/** One decagram (dag) is approximately 154.3235835294143 grains. */
export const GRAINS_IN_DECAGRAM = Grains.DECAGRAM;
/** One gram (g) is approximately 15.432358352941431 grains. */
export const GRAINS_IN_GRAM = Grains.GRAM;
/** One decigram (dg) is approximately 1.543235835294143 grains. */
export const GRAINS_IN_DECIGRAM = Grains.DECIGRAM;
/** One centigram (cg) is approximately 0.1543235835294143 grains. */
export const GRAINS_IN_CENTIGRAM = Grains.CENTIGRAM;
/** One milligram (mg) is approximately 0.015432358352941431 grains. */
export const GRAINS_IN_MILLIGRAM = Grains.MILLIGRAM;
/** One microgram (µg) is approximately 0.00001543235835294143 grains. */
export const GRAINS_IN_MICROGRAM = Grains.MICROGRAM;
/** One nanogram (ng) is approximately 1.543235835294143e-8 grains. */
export const GRAINS_IN_NANOGRAM = Grains.NANOGRAM;
/** One picogram (pg) is approximately 1.543235835294143e-11 grains. */
export const GRAINS_IN_PICOGRAM = Grains.PICOGRAM;
/** One femtogram (fg) is approximately 1.5432358352941432e-14 grains. */
export const GRAINS_IN_FEMTOGRAM = Grains.FEMTOGRAM;
/** One attogram (ag) is approximately 1.5432358352941432e-17 grains. */
export const GRAINS_IN_ATTOGRAM = Grains.ATTOGRAM;
/** One long ton (UK) equals 15,680,000 grains. */
export const GRAINS_IN_LONG_TON = Grains.LONG_TON;
/** One short ton (US) equals 14,000,000 grains. */
export const GRAINS_IN_SHORT_TON = Grains.SHORT_TON;
/** One stone (st) equals 98,000 grains. */
export const GRAINS_IN_STONE = Grains.STONE;
/** One pound (lb) equals 7,000 grains. */
export const GRAINS_IN_POUND = Grains.POUND;
/** One ounce (oz) equals 437.5 grains. */
export const GRAINS_IN_OUNCE = Grains.OUNCE;
/** One dram (dr) equals 27.34375 grains. */
export const GRAINS_IN_DRAM = Grains.DRAM;
/** One carat (ct) is approximately 3.086471670588286 grains. */
export const GRAINS_IN_CARAT = Grains.CARAT;
/** One troy ounce (oz t) equals 480 grains. */
export const GRAINS_IN_TROY_OUNCE = Grains.TROY_OUNCE;
/** One dalton (Da) is approximately 2.5626033970633147e-23 grains. */
export const GRAINS_IN_DALTON = Grains.DALTON;
