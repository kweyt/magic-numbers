/** One tonne (t) is approximately 1.1023113109243878 short tons. */
export const SHORT_TONS_IN_TONNE = 1.1023113109243878;
/** One kilogram (kg) is approximately 0.001102311310924388 short tons. */
export const SHORT_TONS_IN_KILOGRAM = 0.001102311310924388;
/** One hectogram (hg) is approximately 0.00011023113109243879 short tons. */
export const SHORT_TONS_IN_HECTOGRAM = 0.00011023113109243879;
/** One decagram (dag) is approximately 0.000011023113109243879 short tons. */
export const SHORT_TONS_IN_DECAGRAM = 0.000011023113109243879;
/** One gram (g) is approximately 0.000001102311310924388 short tons. */
export const SHORT_TONS_IN_GRAM = 0.000001102311310924388;
/** One decigram (dg) is approximately 1.1023113109243879e-7 short tons. */
export const SHORT_TONS_IN_DECIGRAM = 1.1023113109243879e-7;
/** One centigram (cg) is approximately 1.1023113109243879e-8 short tons. */
export const SHORT_TONS_IN_CENTIGRAM = 1.1023113109243879e-8;
/** One milligram (mg) is approximately 1.102311310924388e-9 short tons. */
export const SHORT_TONS_IN_MILLIGRAM = 1.102311310924388e-9;
/** One microgram (µg) is approximately 1.1023113109243879e-12 short tons. */
export const SHORT_TONS_IN_MICROGRAM = 1.1023113109243879e-12;
/** One nanogram (ng) is approximately 1.102311310924388e-15 short tons. */
export const SHORT_TONS_IN_NANOGRAM = 1.102311310924388e-15;
/** One picogram (pg) is approximately 1.102311310924388e-18 short tons. */
export const SHORT_TONS_IN_PICOGRAM = 1.102311310924388e-18;
/** One femtogram (fg) is approximately 1.1023113109243878e-21 short tons. */
export const SHORT_TONS_IN_FEMTOGRAM = 1.1023113109243878e-21;
/** One attogram (ag) is approximately 1.102311310924388e-24 short tons. */
export const SHORT_TONS_IN_ATTOGRAM = 1.102311310924388e-24;
/** One long ton (UK) equals 1.12 short tons. */
export const SHORT_TONS_IN_LONG_TON = 1.12;
/** One stone (st) equals 0.007 short tons. */
export const SHORT_TONS_IN_STONE = 0.007;
/** One pound (lb) equals 0.0005 short tons. */
export const SHORT_TONS_IN_POUND = 0.0005;
/** One ounce (oz) equals 0.00003125 short tons. */
export const SHORT_TONS_IN_OUNCE = 0.00003125;
/** One dram (dr) equals 0.000001953125 short tons. */
export const SHORT_TONS_IN_DRAM = 0.000001953125;
/** One grain (gr) is approximately 7.142857142857142e-8 short tons. */
export const SHORT_TONS_IN_GRAIN = 7.142857142857142e-8;
/** One carat (ct) is approximately 2.2046226218487757e-7 short tons. */
export const SHORT_TONS_IN_CARAT = 2.2046226218487757e-7;
/** One troy ounce (oz t) is approximately 0.000034285714285714284 short tons. */
export const SHORT_TONS_IN_TROY_OUNCE = 0.000034285714285714284;
/** One dalton (Da) is approximately 1.8304309979023677e-30 short tons. */
export const SHORT_TONS_IN_DALTON = 1.8304309979023677e-30;

/**
 * Masses expressed in short tons (US).
 * Conversions involving daltons use the 2022 CODATA estimate.
 *
 * @example
 * ```ts
 * import { ShortTons } from "magic-numbers/mass/short-tons";
 *
 * const factor = ShortTons.GRAM; // 0.000001102311310924388
 * ```
 */
export enum ShortTons {
  /** One tonne (t). */
  TONNE = SHORT_TONS_IN_TONNE,
  /** One kilogram (kg). */
  KILOGRAM = SHORT_TONS_IN_KILOGRAM,
  /** One hectogram (hg). */
  HECTOGRAM = SHORT_TONS_IN_HECTOGRAM,
  /** One decagram (dag). */
  DECAGRAM = SHORT_TONS_IN_DECAGRAM,
  /** One gram (g). */
  GRAM = SHORT_TONS_IN_GRAM,
  /** One decigram (dg). */
  DECIGRAM = SHORT_TONS_IN_DECIGRAM,
  /** One centigram (cg). */
  CENTIGRAM = SHORT_TONS_IN_CENTIGRAM,
  /** One milligram (mg). */
  MILLIGRAM = SHORT_TONS_IN_MILLIGRAM,
  /** One microgram (µg). */
  MICROGRAM = SHORT_TONS_IN_MICROGRAM,
  /** One nanogram (ng). */
  NANOGRAM = SHORT_TONS_IN_NANOGRAM,
  /** One picogram (pg). */
  PICOGRAM = SHORT_TONS_IN_PICOGRAM,
  /** One femtogram (fg). */
  FEMTOGRAM = SHORT_TONS_IN_FEMTOGRAM,
  /** One attogram (ag). */
  ATTOGRAM = SHORT_TONS_IN_ATTOGRAM,
  /** One long ton (UK). */
  LONG_TON = SHORT_TONS_IN_LONG_TON,
  /** One stone (st). */
  STONE = SHORT_TONS_IN_STONE,
  /** One pound (lb). */
  POUND = SHORT_TONS_IN_POUND,
  /** One ounce (oz). */
  OUNCE = SHORT_TONS_IN_OUNCE,
  /** One dram (dr). */
  DRAM = SHORT_TONS_IN_DRAM,
  /** One grain (gr). */
  GRAIN = SHORT_TONS_IN_GRAIN,
  /** One carat (ct). */
  CARAT = SHORT_TONS_IN_CARAT,
  /** One troy ounce (oz t). */
  TROY_OUNCE = SHORT_TONS_IN_TROY_OUNCE,
  /** One dalton (Da). */
  DALTON = SHORT_TONS_IN_DALTON,
}
