/** Number of zebibytes in one bit. */
export const ZEBIBYTES_IN_BIT = 1.0587911840678754e-22;
/** Number of zebibytes in one nibble. */
export const ZEBIBYTES_IN_NIBBLE = 4.235164736271502e-22;
/** Number of zebibytes in one byte (B). */
export const ZEBIBYTES_IN_BYTE = 8.470329472543003e-22;
/** Number of zebibytes in one kilobyte (kB). */
export const ZEBIBYTES_IN_KB = 8.470329472543003e-19;
/** Number of zebibytes in one megabyte (MB). */
export const ZEBIBYTES_IN_MB = 8.470329472543003e-16;
/** Number of zebibytes in one gigabyte (GB). */
export const ZEBIBYTES_IN_GB = 8.470329472543003e-13;
/** Number of zebibytes in one terabyte (TB). */
export const ZEBIBYTES_IN_TB = 8.470329472543003e-10;
/** Number of zebibytes in one petabyte (PB). */
export const ZEBIBYTES_IN_PB = 8.470329472543003e-7;
/** Number of zebibytes in one exabyte (EB). */
export const ZEBIBYTES_IN_EB = 0.0008470329472543003;
/** Number of zebibytes in one zettabyte (ZB). */
export const ZEBIBYTES_IN_ZB = 0.8470329472543003;
/** Number of zebibytes in one yottabyte (YB). */
export const ZEBIBYTES_IN_YB = 847.0329472543003;
/** Number of zebibytes in one ronnabyte (RB). */
export const ZEBIBYTES_IN_RB = 847_032.9472543004;
/** Number of zebibytes in one quettabyte (QB). */
export const ZEBIBYTES_IN_QB = 847_032_947.2543004;
/** Number of zebibytes in one kibibyte (KiB). */
export const ZEBIBYTES_IN_KIB = 8.673617379884035e-19;
/** Number of zebibytes in one mebibyte (MiB). */
export const ZEBIBYTES_IN_MIB = 8.881784197001252e-16;
/** Number of zebibytes in one gibibyte (GiB). */
export const ZEBIBYTES_IN_GIB = 9.094947017729282e-13;
/** Number of zebibytes in one tebibyte (TiB). */
export const ZEBIBYTES_IN_TIB = 9.313225746154785e-10;
/** Number of zebibytes in one pebibyte (PiB). */
export const ZEBIBYTES_IN_PIB = 9.5367431640625e-7;
/** Number of zebibytes in one exbibyte (EiB). */
export const ZEBIBYTES_IN_EIB = 0.0009765625;
/** Number of zebibytes in one yobibyte (YiB). */
export const ZEBIBYTES_IN_YIB = 1024;
/** Number of zebibytes in one robibyte (RiB). */
export const ZEBIBYTES_IN_RIB = 1_048_576;
/** Number of zebibytes in one quebibyte (QiB). */
export const ZEBIBYTES_IN_QIB = 1_073_741_824;
/** Number of zebibytes in one kilobit (kbit). */
export const ZEBIBYTES_IN_KBIT = 1.0587911840678754e-19;
/** Number of zebibytes in one megabit (Mbit). */
export const ZEBIBYTES_IN_MBIT = 1.0587911840678754e-16;
/** Number of zebibytes in one gigabit (Gbit). */
export const ZEBIBYTES_IN_GBIT = 1.0587911840678754e-13;
/** Number of zebibytes in one terabit (Tbit). */
export const ZEBIBYTES_IN_TBIT = 1.0587911840678754e-10;
/** Number of zebibytes in one petabit (Pbit). */
export const ZEBIBYTES_IN_PBIT = 1.0587911840678754e-7;
/** Number of zebibytes in one exabit (Ebit). */
export const ZEBIBYTES_IN_EBIT = 0.00010587911840678754;
/** Number of zebibytes in one zettabit (Zbit). */
export const ZEBIBYTES_IN_ZBIT = 0.10587911840678754;
/** Number of zebibytes in one yottabit (Ybit). */
export const ZEBIBYTES_IN_YBIT = 105.87911840678754;
/** Number of zebibytes in one ronnabit (Rbit). */
export const ZEBIBYTES_IN_RBIT = 105_879.11840678754;
/** Number of zebibytes in one quettabit (Qbit). */
export const ZEBIBYTES_IN_QBIT = 105_879_118.40678754;
/** Number of zebibytes in one kibibit (Kibit). */
export const ZEBIBYTES_IN_KIBIT = 1.0842021724855044e-19;
/** Number of zebibytes in one mebibit (Mibit). */
export const ZEBIBYTES_IN_MIBIT = 1.1102230246251565e-16;
/** Number of zebibytes in one gibibit (Gibit). */
export const ZEBIBYTES_IN_GIBIT = 1.1368683772161603e-13;
/** Number of zebibytes in one tebibit (Tibit). */
export const ZEBIBYTES_IN_TIBIT = 1.1641532182693481e-10;
/** Number of zebibytes in one pebibit (Pibit). */
export const ZEBIBYTES_IN_PIBIT = 1.1920928955078125e-7;
/** Number of zebibytes in one exbibit (Eibit). */
export const ZEBIBYTES_IN_EIBIT = 0.0001220703125;
/** Number of zebibytes in one zebibit (Zibit). */
export const ZEBIBYTES_IN_ZIBIT = 0.125;
/** Number of zebibytes in one yobibit (Yibit). */
export const ZEBIBYTES_IN_YIBIT = 128;
/** Number of zebibytes in one robibit (Ribit). */
export const ZEBIBYTES_IN_RIBIT = 131_072;
/** Number of zebibytes in one quebibit (Qibit). */
export const ZEBIBYTES_IN_QIBIT = 134_217_728;

/**
 * Data sizes expressed in zebibytes.
 *
 * @example
 * ```ts
 * import { Zebibytes } from "magic-numbers/data/zebibytes";
 *
 * const factor = Zebibytes.YB; // 847.0329472543003
 * ```
 */
export enum Zebibytes {
  /** One bit. */
  BIT = ZEBIBYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = ZEBIBYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = ZEBIBYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = ZEBIBYTES_IN_KB,
  /** One megabyte (MB). */
  MB = ZEBIBYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = ZEBIBYTES_IN_GB,
  /** One terabyte (TB). */
  TB = ZEBIBYTES_IN_TB,
  /** One petabyte (PB). */
  PB = ZEBIBYTES_IN_PB,
  /** One exabyte (EB). */
  EB = ZEBIBYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = ZEBIBYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = ZEBIBYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = ZEBIBYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = ZEBIBYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = ZEBIBYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = ZEBIBYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = ZEBIBYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = ZEBIBYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = ZEBIBYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = ZEBIBYTES_IN_EIB,
  /** One yobibyte (YiB). */
  YIB = ZEBIBYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = ZEBIBYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = ZEBIBYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = ZEBIBYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = ZEBIBYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = ZEBIBYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = ZEBIBYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = ZEBIBYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = ZEBIBYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = ZEBIBYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = ZEBIBYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = ZEBIBYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = ZEBIBYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = ZEBIBYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = ZEBIBYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = ZEBIBYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = ZEBIBYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = ZEBIBYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = ZEBIBYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = ZEBIBYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = ZEBIBYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = ZEBIBYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = ZEBIBYTES_IN_QIBIT,
}
