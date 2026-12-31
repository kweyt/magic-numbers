/** Number of pebibytes in one bit. */
export const PEBIBYTES_IN_BIT = 1.1102230246251565e-16;
/** Number of pebibytes in one nibble. */
export const PEBIBYTES_IN_NIBBLE = 4.440892098500626e-16;
/** Number of pebibytes in one byte (B). */
export const PEBIBYTES_IN_BYTE = 8.881784197001252e-16;
/** Number of pebibytes in one kilobyte (kB). */
export const PEBIBYTES_IN_KB = 8.881784197001252e-13;
/** Number of pebibytes in one megabyte (MB). */
export const PEBIBYTES_IN_MB = 8.881784197001252e-10;
/** Number of pebibytes in one gigabyte (GB). */
export const PEBIBYTES_IN_GB = 8.881784197001252e-7;
/** Number of pebibytes in one terabyte (TB). */
export const PEBIBYTES_IN_TB = 0.0008881784197001252;
/** Number of pebibytes in one petabyte (PB). */
export const PEBIBYTES_IN_PB = 0.8881784197001252;
/** Number of pebibytes in one exabyte (EB). */
export const PEBIBYTES_IN_EB = 888.1784197001252;
/** Number of pebibytes in one zettabyte (ZB). */
export const PEBIBYTES_IN_ZB = 888_178.4197001252;
/** Number of pebibytes in one yottabyte (YB). */
export const PEBIBYTES_IN_YB = 888_178_419.7001252;
/** Number of pebibytes in one ronnabyte (RB). */
export const PEBIBYTES_IN_RB = 888_178_419_700.1252;
/** Number of pebibytes in one quettabyte (QB). */
export const PEBIBYTES_IN_QB = 888_178_419_700_125.25;
/** Number of pebibytes in one kibibyte (KiB). */
export const PEBIBYTES_IN_KIB = 9.094947017729282e-13;
/** Number of pebibytes in one mebibyte (MiB). */
export const PEBIBYTES_IN_MIB = 9.313225746154785e-10;
/** Number of pebibytes in one gibibyte (GiB). */
export const PEBIBYTES_IN_GIB = 9.5367431640625e-7;
/** Number of pebibytes in one tebibyte (TiB). */
export const PEBIBYTES_IN_TIB = 0.0009765625;
/** Number of pebibytes in one exbibyte (EiB). */
export const PEBIBYTES_IN_EIB = 1024;
/** Number of pebibytes in one zebibyte (ZiB). */
export const PEBIBYTES_IN_ZIB = 1_048_576;
/** Number of pebibytes in one yobibyte (YiB). */
export const PEBIBYTES_IN_YIB = 1_073_741_824;
/** Number of pebibytes in one robibyte (RiB). */
export const PEBIBYTES_IN_RIB = 1_099_511_627_776;
/** Number of pebibytes in one quebibyte (QiB). */
export const PEBIBYTES_IN_QIB = 1_125_899_906_842_624;
/** Number of pebibytes in one kilobit (kbit). */
export const PEBIBYTES_IN_KBIT = 1.1102230246251565e-13;
/** Number of pebibytes in one megabit (Mbit). */
export const PEBIBYTES_IN_MBIT = 1.1102230246251565e-10;
/** Number of pebibytes in one gigabit (Gbit). */
export const PEBIBYTES_IN_GBIT = 1.1102230246251565e-7;
/** Number of pebibytes in one terabit (Tbit). */
export const PEBIBYTES_IN_TBIT = 0.00011102230246251565;
/** Number of pebibytes in one petabit (Pbit). */
export const PEBIBYTES_IN_PBIT = 0.11102230246251565;
/** Number of pebibytes in one exabit (Ebit). */
export const PEBIBYTES_IN_EBIT = 111.02230246251565;
/** Number of pebibytes in one zettabit (Zbit). */
export const PEBIBYTES_IN_ZBIT = 111_022.30246251565;
/** Number of pebibytes in one yottabit (Ybit). */
export const PEBIBYTES_IN_YBIT = 111_022_302.46251565;
/** Number of pebibytes in one ronnabit (Rbit). */
export const PEBIBYTES_IN_RBIT = 111_022_302_462.51566;
/** Number of pebibytes in one quettabit (Qbit). */
export const PEBIBYTES_IN_QBIT = 111_022_302_462_515.66;
/** Number of pebibytes in one kibibit (Kibit). */
export const PEBIBYTES_IN_KIBIT = 1.1368683772161603e-13;
/** Number of pebibytes in one mebibit (Mibit). */
export const PEBIBYTES_IN_MIBIT = 1.1641532182693481e-10;
/** Number of pebibytes in one gibibit (Gibit). */
export const PEBIBYTES_IN_GIBIT = 1.1920928955078125e-7;
/** Number of pebibytes in one tebibit (Tibit). */
export const PEBIBYTES_IN_TIBIT = 0.0001220703125;
/** Number of pebibytes in one pebibit (Pibit). */
export const PEBIBYTES_IN_PIBIT = 0.125;
/** Number of pebibytes in one exbibit (Eibit). */
export const PEBIBYTES_IN_EIBIT = 128;
/** Number of pebibytes in one zebibit (Zibit). */
export const PEBIBYTES_IN_ZIBIT = 131_072;
/** Number of pebibytes in one yobibit (Yibit). */
export const PEBIBYTES_IN_YIBIT = 134_217_728;
/** Number of pebibytes in one robibit (Ribit). */
export const PEBIBYTES_IN_RIBIT = 137_438_953_472;
/** Number of pebibytes in one quebibit (Qibit). */
export const PEBIBYTES_IN_QIBIT = 140_737_488_355_328;

/**
 * Data sizes expressed in pebibytes.
 *
 * @example
 * ```ts
 * import { Pebibytes } from "magic-numbers/data/pebibytes";
 *
 * const factor = Pebibytes.EB; // 888.1784197001252
 * ```
 */
export enum Pebibytes {
  /** One bit. */
  BIT = PEBIBYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = PEBIBYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = PEBIBYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = PEBIBYTES_IN_KB,
  /** One megabyte (MB). */
  MB = PEBIBYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = PEBIBYTES_IN_GB,
  /** One terabyte (TB). */
  TB = PEBIBYTES_IN_TB,
  /** One petabyte (PB). */
  PB = PEBIBYTES_IN_PB,
  /** One exabyte (EB). */
  EB = PEBIBYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = PEBIBYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = PEBIBYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = PEBIBYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = PEBIBYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = PEBIBYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = PEBIBYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = PEBIBYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = PEBIBYTES_IN_TIB,
  /** One exbibyte (EiB). */
  EIB = PEBIBYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = PEBIBYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = PEBIBYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = PEBIBYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = PEBIBYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = PEBIBYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = PEBIBYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = PEBIBYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = PEBIBYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = PEBIBYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = PEBIBYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = PEBIBYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = PEBIBYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = PEBIBYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = PEBIBYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = PEBIBYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = PEBIBYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = PEBIBYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = PEBIBYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = PEBIBYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = PEBIBYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = PEBIBYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = PEBIBYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = PEBIBYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = PEBIBYTES_IN_QIBIT,
}
