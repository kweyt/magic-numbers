/** Number of megabytes in one bit. */
export const MEGABYTES_IN_BIT = 1.25e-7;
/** Number of megabytes in one nibble. */
export const MEGABYTES_IN_NIBBLE = 5e-7;
/** Number of megabytes in one byte (B). */
export const MEGABYTES_IN_BYTE = 0.000001;
/** Number of megabytes in one kilobyte (kB). */
export const MEGABYTES_IN_KB = 0.001;
/** Number of megabytes in one gigabyte (GB). */
export const MEGABYTES_IN_GB = 1000;
/** Number of megabytes in one terabyte (TB). */
export const MEGABYTES_IN_TB = 1_000_000;
/** Number of megabytes in one petabyte (PB). */
export const MEGABYTES_IN_PB = 1_000_000_000;
/** Number of megabytes in one exabyte (EB). */
export const MEGABYTES_IN_EB = 1_000_000_000_000;
/** Number of megabytes in one zettabyte (ZB). */
export const MEGABYTES_IN_ZB = 1_000_000_000_000_000;
/** Number of megabytes in one yottabyte (YB). */
export const MEGABYTES_IN_YB = 1e18;
/** Number of megabytes in one ronnabyte (RB). */
export const MEGABYTES_IN_RB = 1e21;
/** Number of megabytes in one quettabyte (QB). */
export const MEGABYTES_IN_QB = 1e24;
/** Number of megabytes in one kibibyte (KiB). */
export const MEGABYTES_IN_KIB = 0.001024;
/** Number of megabytes in one mebibyte (MiB). */
export const MEGABYTES_IN_MIB = 1.048576;
/** Number of megabytes in one gibibyte (GiB). */
export const MEGABYTES_IN_GIB = 1073.741824;
/** Number of megabytes in one tebibyte (TiB). */
export const MEGABYTES_IN_TIB = 1_099_511.627776;
/** Number of megabytes in one pebibyte (PiB). */
export const MEGABYTES_IN_PIB = 1_125_899_906.842624;
/** Number of megabytes in one exbibyte (EiB). */
export const MEGABYTES_IN_EIB = 1_152_921_504_606.847;
/** Number of megabytes in one zebibyte (ZiB). */
export const MEGABYTES_IN_ZIB = 1_180_591_620_717_411.25;
/** Number of megabytes in one yobibyte (YiB). */
export const MEGABYTES_IN_YIB = 1.208925819614629e18;
/** Number of megabytes in one robibyte (RiB). */
export const MEGABYTES_IN_RIB = 1.2379400392853802e21;
/** Number of megabytes in one quebibyte (QiB). */
export const MEGABYTES_IN_QIB = 1.2676506002282293e24;
/** Number of megabytes in one kilobit (kbit). */
export const MEGABYTES_IN_KBIT = 0.000125;
/** Number of megabytes in one megabit (Mbit). */
export const MEGABYTES_IN_MBIT = 0.125;
/** Number of megabytes in one gigabit (Gbit). */
export const MEGABYTES_IN_GBIT = 125;
/** Number of megabytes in one terabit (Tbit). */
export const MEGABYTES_IN_TBIT = 125_000;
/** Number of megabytes in one petabit (Pbit). */
export const MEGABYTES_IN_PBIT = 125_000_000;
/** Number of megabytes in one exabit (Ebit). */
export const MEGABYTES_IN_EBIT = 125_000_000_000;
/** Number of megabytes in one zettabit (Zbit). */
export const MEGABYTES_IN_ZBIT = 125_000_000_000_000;
/** Number of megabytes in one yottabit (Ybit). */
export const MEGABYTES_IN_YBIT = 1.25e17;
/** Number of megabytes in one ronnabit (Rbit). */
export const MEGABYTES_IN_RBIT = 1.25e20;
/** Number of megabytes in one quettabit (Qbit). */
export const MEGABYTES_IN_QBIT = 1.25e23;
/** Number of megabytes in one kibibit (Kibit). */
export const MEGABYTES_IN_KIBIT = 0.000128;
/** Number of megabytes in one mebibit (Mibit). */
export const MEGABYTES_IN_MIBIT = 0.131072;
/** Number of megabytes in one gibibit (Gibit). */
export const MEGABYTES_IN_GIBIT = 134.217728;
/** Number of megabytes in one tebibit (Tibit). */
export const MEGABYTES_IN_TIBIT = 137_438.953472;
/** Number of megabytes in one pebibit (Pibit). */
export const MEGABYTES_IN_PIBIT = 140_737_488.355328;
/** Number of megabytes in one exbibit (Eibit). */
export const MEGABYTES_IN_EIBIT = 144_115_188_075.85587;
/** Number of megabytes in one zebibit (Zibit). */
export const MEGABYTES_IN_ZIBIT = 147_573_952_589_676.4;
/** Number of megabytes in one yobibit (Yibit). */
export const MEGABYTES_IN_YIBIT = 1.5111572745182864e17;
/** Number of megabytes in one robibit (Ribit). */
export const MEGABYTES_IN_RIBIT = 1.5474250491067253e20;
/** Number of megabytes in one quebibit (Qibit). */
export const MEGABYTES_IN_QIBIT = 1.5845632502852867e23;

/**
 * Data sizes expressed in megabytes.
 *
 * @example
 * ```ts
 * import { Megabytes } from "magic-numbers/data/megabytes";
 *
 * const factor = Megabytes.GB; // 1000
 * ```
 */
export enum Megabytes {
  /** One bit. */
  BIT = MEGABYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = MEGABYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = MEGABYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = MEGABYTES_IN_KB,
  /** One gigabyte (GB). */
  GB = MEGABYTES_IN_GB,
  /** One terabyte (TB). */
  TB = MEGABYTES_IN_TB,
  /** One petabyte (PB). */
  PB = MEGABYTES_IN_PB,
  /** One exabyte (EB). */
  EB = MEGABYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = MEGABYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = MEGABYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = MEGABYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = MEGABYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = MEGABYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = MEGABYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = MEGABYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = MEGABYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = MEGABYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = MEGABYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = MEGABYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = MEGABYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = MEGABYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = MEGABYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = MEGABYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = MEGABYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = MEGABYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = MEGABYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = MEGABYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = MEGABYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = MEGABYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = MEGABYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = MEGABYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = MEGABYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = MEGABYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = MEGABYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = MEGABYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = MEGABYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = MEGABYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = MEGABYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = MEGABYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = MEGABYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = MEGABYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = MEGABYTES_IN_QIBIT,
}
