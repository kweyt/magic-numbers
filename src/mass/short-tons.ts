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
  TONNE = 1.1023113109243878,
  /** One kilogram (kg). */
  KILOGRAM = 0.001102311310924388,
  /** One hectogram (hg). */
  HECTOGRAM = 0.00011023113109243879,
  /** One decagram (dag). */
  DECAGRAM = 0.000011023113109243879,
  /** One gram (g). */
  GRAM = 0.000001102311310924388,
  /** One decigram (dg). */
  DECIGRAM = 1.1023113109243879e-7,
  /** One centigram (cg). */
  CENTIGRAM = 1.1023113109243879e-8,
  /** One milligram (mg). */
  MILLIGRAM = 1.102311310924388e-9,
  /** One microgram (µg). */
  MICROGRAM = 1.1023113109243879e-12,
  /** One nanogram (ng). */
  NANOGRAM = 1.102311310924388e-15,
  /** One picogram (pg). */
  PICOGRAM = 1.102311310924388e-18,
  /** One femtogram (fg). */
  FEMTOGRAM = 1.1023113109243878e-21,
  /** One attogram (ag). */
  ATTOGRAM = 1.102311310924388e-24,
  /** One long ton (UK). */
  LONG_TON = 1.12,
  /** One stone (st). */
  STONE = 0.007,
  /** One pound (lb). */
  POUND = 0.0005,
  /** One ounce (oz). */
  OUNCE = 0.00003125,
  /** One dram (dr). */
  DRAM = 0.000001953125,
  /** One grain (gr). */
  GRAIN = 7.142857142857142e-8,
  /** One carat (ct). */
  CARAT = 2.2046226218487757e-7,
  /** One troy ounce (oz t). */
  TROY_OUNCE = 0.000034285714285714284,
  /** One dalton (Da). */
  DALTON = 1.8304309979023677e-30,
}

/** One tonne (t) is approximately 1.1023113109243878 short tons. */
export const SHORT_TONS_IN_TONNE = ShortTons.TONNE;
/** One kilogram (kg) is approximately 0.001102311310924388 short tons. */
export const SHORT_TONS_IN_KILOGRAM = ShortTons.KILOGRAM;
/** One hectogram (hg) is approximately 0.00011023113109243879 short tons. */
export const SHORT_TONS_IN_HECTOGRAM = ShortTons.HECTOGRAM;
/** One decagram (dag) is approximately 0.000011023113109243879 short tons. */
export const SHORT_TONS_IN_DECAGRAM = ShortTons.DECAGRAM;
/** One gram (g) is approximately 0.000001102311310924388 short tons. */
export const SHORT_TONS_IN_GRAM = ShortTons.GRAM;
/** One decigram (dg) is approximately 1.1023113109243879e-7 short tons. */
export const SHORT_TONS_IN_DECIGRAM = ShortTons.DECIGRAM;
/** One centigram (cg) is approximately 1.1023113109243879e-8 short tons. */
export const SHORT_TONS_IN_CENTIGRAM = ShortTons.CENTIGRAM;
/** One milligram (mg) is approximately 1.102311310924388e-9 short tons. */
export const SHORT_TONS_IN_MILLIGRAM = ShortTons.MILLIGRAM;
/** One microgram (µg) is approximately 1.1023113109243879e-12 short tons. */
export const SHORT_TONS_IN_MICROGRAM = ShortTons.MICROGRAM;
/** One nanogram (ng) is approximately 1.102311310924388e-15 short tons. */
export const SHORT_TONS_IN_NANOGRAM = ShortTons.NANOGRAM;
/** One picogram (pg) is approximately 1.102311310924388e-18 short tons. */
export const SHORT_TONS_IN_PICOGRAM = ShortTons.PICOGRAM;
/** One femtogram (fg) is approximately 1.1023113109243878e-21 short tons. */
export const SHORT_TONS_IN_FEMTOGRAM = ShortTons.FEMTOGRAM;
/** One attogram (ag) is approximately 1.102311310924388e-24 short tons. */
export const SHORT_TONS_IN_ATTOGRAM = ShortTons.ATTOGRAM;
/** One long ton (UK) equals 1.12 short tons. */
export const SHORT_TONS_IN_LONG_TON = ShortTons.LONG_TON;
/** One stone (st) equals 0.007 short tons. */
export const SHORT_TONS_IN_STONE = ShortTons.STONE;
/** One pound (lb) equals 0.0005 short tons. */
export const SHORT_TONS_IN_POUND = ShortTons.POUND;
/** One ounce (oz) equals 0.00003125 short tons. */
export const SHORT_TONS_IN_OUNCE = ShortTons.OUNCE;
/** One dram (dr) equals 0.000001953125 short tons. */
export const SHORT_TONS_IN_DRAM = ShortTons.DRAM;
/** One grain (gr) is approximately 7.142857142857142e-8 short tons. */
export const SHORT_TONS_IN_GRAIN = ShortTons.GRAIN;
/** One carat (ct) is approximately 2.2046226218487757e-7 short tons. */
export const SHORT_TONS_IN_CARAT = ShortTons.CARAT;
/** One troy ounce (oz t) is approximately 0.000034285714285714284 short tons. */
export const SHORT_TONS_IN_TROY_OUNCE = ShortTons.TROY_OUNCE;
/** One dalton (Da) is approximately 1.8304309979023677e-30 short tons. */
export const SHORT_TONS_IN_DALTON = ShortTons.DALTON;
