/** One tonne (t) is approximately 2,204.622621848776 pounds. */
export const POUNDS_IN_TONNE = 2204.622621848776;
/** One kilogram (kg) is approximately 2.2046226218487757 pounds. */
export const POUNDS_IN_KILOGRAM = 2.2046226218487757;
/** One hectogram (hg) is approximately 0.22046226218487758 pounds. */
export const POUNDS_IN_HECTOGRAM = 0.22046226218487758;
/** One decagram (dag) is approximately 0.022046226218487758 pounds. */
export const POUNDS_IN_DECAGRAM = 0.022046226218487758;
/** One gram (g) is approximately 0.002204622621848776 pounds. */
export const POUNDS_IN_GRAM = 0.002204622621848776;
/** One decigram (dg) is approximately 0.00022046226218487759 pounds. */
export const POUNDS_IN_DECIGRAM = 0.00022046226218487759;
/** One centigram (cg) is approximately 0.000022046226218487758 pounds. */
export const POUNDS_IN_CENTIGRAM = 0.000022046226218487758;
/** One milligram (mg) is approximately 0.000002204622621848776 pounds. */
export const POUNDS_IN_MILLIGRAM = 0.000002204622621848776;
/** One microgram (µg) is approximately 2.204622621848776e-9 pounds. */
export const POUNDS_IN_MICROGRAM = 2.204622621848776e-9;
/** One nanogram (ng) is approximately 2.2046226218487757e-12 pounds. */
export const POUNDS_IN_NANOGRAM = 2.2046226218487757e-12;
/** One picogram (pg) is approximately 2.204622621848776e-15 pounds. */
export const POUNDS_IN_PICOGRAM = 2.204622621848776e-15;
/** One femtogram (fg) is approximately 2.204622621848776e-18 pounds. */
export const POUNDS_IN_FEMTOGRAM = 2.204622621848776e-18;
/** One attogram (ag) is approximately 2.2046226218487756e-21 pounds. */
export const POUNDS_IN_ATTOGRAM = 2.2046226218487756e-21;
/** One long ton (UK) equals 2,240 pounds. */
export const POUNDS_IN_LONG_TON = 2240;
/** One short ton (US) equals 2,000 pounds. */
export const POUNDS_IN_SHORT_TON = 2000;
/** One stone (st) equals 14 pounds. */
export const POUNDS_IN_STONE = 14;
/** One ounce (oz) equals 0.0625 pounds. */
export const POUNDS_IN_OUNCE = 0.0625;
/** One dram (dr) equals 0.00390625 pounds. */
export const POUNDS_IN_DRAM = 0.00390625;
/** One grain (gr) is approximately 0.00014285714285714287 pounds. */
export const POUNDS_IN_GRAIN = 0.00014285714285714287;
/** One carat (ct) is approximately 0.00044092452436975517 pounds. */
export const POUNDS_IN_CARAT = 0.00044092452436975517;
/** One troy ounce (oz t) is approximately 0.06857142857142857 pounds. */
export const POUNDS_IN_TROY_OUNCE = 0.06857142857142857;
/** One dalton (Da) is approximately 3.660861995804735e-27 pounds. */
export const POUNDS_IN_DALTON = 3.660861995804735e-27;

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
  TONNE = POUNDS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = POUNDS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = POUNDS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = POUNDS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = POUNDS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = POUNDS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = POUNDS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = POUNDS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = POUNDS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = POUNDS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = POUNDS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = POUNDS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = POUNDS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = POUNDS_IN_LONG_TON,
  /** One short ton (US). */
  SHORT_TON = POUNDS_IN_SHORT_TON,
  /** One stone (st). */
  STONE = POUNDS_IN_STONE,
  /** One ounce (oz). */
  OUNCE = POUNDS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = POUNDS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = POUNDS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = POUNDS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = POUNDS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = POUNDS_IN_DALTON,
}
