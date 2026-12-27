/**
 * Masses expressed in pounds (lb).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { Pounds } from "magic-numbers/mass/pounds";
 *
 * const factor = Pounds.GRAM; // 0.002204622621848776
 * ```
 */
export enum Pounds {
  /** One tonne (t). */
  TONNE = 2204.622621848776,
  /** One kilogram (kg). */
  KILOGRAM = 2.2046226218487757,
  /** One hectogram (hg). */
  HECTOGRAM = 0.22046226218487758,
  /** One decagram (dag). */
  DECAGRAM = 0.022046226218487758,
  /** One gram (g). */
  GRAM = 0.002204622621848776,
  /** One decigram (dg). */
  DECIGRAM = 0.00022046226218487759,
  /** One centigram (cg). */
  CENTIGRAM = 0.000022046226218487758,
  /** One milligram (mg). */
  MILLIGRAM = 0.000002204622621848776,
  /** One microgram (µg). */
  MICROGRAM = 2.204622621848776e-9,
  /** One nanogram (ng). */
  NANOGRAM = 2.2046226218487757e-12,
  /** One picogram (pg). */
  PICOGRAM = 2.204622621848776e-15,
  /** One femtogram (fg). */
  FEMTOGRAM = 2.204622621848776e-18,
  /** One attogram (ag). */
  ATTOGRAM = 2.2046226218487756e-21,
  /** One long ton (UK). */
  LONG_TON = 2240,
  /** One short ton (US). */
  SHORT_TON = 2000,
  /** One stone (st). */
  STONE = 14,
  /** One ounce (oz). */
  OUNCE = 0.0625,
  /** One dram (dr). */
  DRAM = 0.00390625,
  /** One grain (gr). */
  GRAIN = 0.00014285714285714287,
  /** One carat (ct). */
  CARAT = 0.00044092452436975517,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 0.06857142857142857,
  /** One dalton (Da). */
  DALTON = 3.660861995804735e-27,
}

/** One tonne (t) is approximately 2,204.622621848776 pounds. */
export const POUNDS_IN_TONNE = Pounds.TONNE;
/** One kilogram (kg) is approximately 2.2046226218487757 pounds. */
export const POUNDS_IN_KILOGRAM = Pounds.KILOGRAM;
/** One hectogram (hg) is approximately 0.22046226218487758 pounds. */
export const POUNDS_IN_HECTOGRAM = Pounds.HECTOGRAM;
/** One decagram (dag) is approximately 0.022046226218487758 pounds. */
export const POUNDS_IN_DECAGRAM = Pounds.DECAGRAM;
/** One gram (g) is approximately 0.002204622621848776 pounds. */
export const POUNDS_IN_GRAM = Pounds.GRAM;
/** One decigram (dg) is approximately 0.00022046226218487759 pounds. */
export const POUNDS_IN_DECIGRAM = Pounds.DECIGRAM;
/** One centigram (cg) is approximately 0.000022046226218487758 pounds. */
export const POUNDS_IN_CENTIGRAM = Pounds.CENTIGRAM;
/** One milligram (mg) is approximately 0.000002204622621848776 pounds. */
export const POUNDS_IN_MILLIGRAM = Pounds.MILLIGRAM;
/** One microgram (µg) is approximately 2.204622621848776e-9 pounds. */
export const POUNDS_IN_MICROGRAM = Pounds.MICROGRAM;
/** One nanogram (ng) is approximately 2.2046226218487757e-12 pounds. */
export const POUNDS_IN_NANOGRAM = Pounds.NANOGRAM;
/** One picogram (pg) is approximately 2.204622621848776e-15 pounds. */
export const POUNDS_IN_PICOGRAM = Pounds.PICOGRAM;
/** One femtogram (fg) is approximately 2.204622621848776e-18 pounds. */
export const POUNDS_IN_FEMTOGRAM = Pounds.FEMTOGRAM;
/** One attogram (ag) is approximately 2.2046226218487756e-21 pounds. */
export const POUNDS_IN_ATTOGRAM = Pounds.ATTOGRAM;
/** One long ton (UK) equals 2,240 pounds. */
export const POUNDS_IN_LONG_TON = Pounds.LONG_TON;
/** One short ton (US) equals 2,000 pounds. */
export const POUNDS_IN_SHORT_TON = Pounds.SHORT_TON;
/** One stone (st) equals 14 pounds. */
export const POUNDS_IN_STONE = Pounds.STONE;
/** One ounce (oz) equals 0.0625 pounds. */
export const POUNDS_IN_OUNCE = Pounds.OUNCE;
/** One dram (dr) equals 0.00390625 pounds. */
export const POUNDS_IN_DRAM = Pounds.DRAM;
/** One grain (gr) is approximately 0.00014285714285714287 pounds. */
export const POUNDS_IN_GRAIN = Pounds.GRAIN;
/** One carat (ct) is approximately 0.00044092452436975517 pounds. */
export const POUNDS_IN_CARAT = Pounds.CARAT;
/** One troy ounce (oz t) is approximately 0.06857142857142857 pounds. */
export const POUNDS_IN_TROY_OUNCE = Pounds.TROY_OUNCE;
/** One dalton (Da) is approximately 3.660861995804735e-27 pounds. */
export const POUNDS_IN_DALTON = Pounds.DALTON;
