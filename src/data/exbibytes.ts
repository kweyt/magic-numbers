/** Number of exbibytes in one bit. */
export const EXBIBYTES_IN_BIT = 1.0842021724855044e-19;
/** Number of exbibytes in one nibble. */
export const EXBIBYTES_IN_NIBBLE = 4.336808689942018e-19;
/** Number of exbibytes in one byte (B). */
export const EXBIBYTES_IN_BYTE = 8.673617379884035e-19;
/** Number of exbibytes in one kilobyte (kB). */
export const EXBIBYTES_IN_KB = 8.673617379884035e-16;
/** Number of exbibytes in one megabyte (MB). */
export const EXBIBYTES_IN_MB = 8.673617379884035e-13;
/** Number of exbibytes in one gigabyte (GB). */
export const EXBIBYTES_IN_GB = 8.673617379884035e-10;
/** Number of exbibytes in one terabyte (TB). */
export const EXBIBYTES_IN_TB = 8.673617379884035e-7;
/** Number of exbibytes in one petabyte (PB). */
export const EXBIBYTES_IN_PB = 0.0008673617379884035;
/** Number of exbibytes in one exabyte (EB). */
export const EXBIBYTES_IN_EB = 0.8673617379884035;
/** Number of exbibytes in one zettabyte (ZB). */
export const EXBIBYTES_IN_ZB = 867.3617379884035;
/** Number of exbibytes in one yottabyte (YB). */
export const EXBIBYTES_IN_YB = 867_361.7379884035;
/** Number of exbibytes in one ronnabyte (RB). */
export const EXBIBYTES_IN_RB = 867_361_737.9884036;
/** Number of exbibytes in one quettabyte (QB). */
export const EXBIBYTES_IN_QB = 867_361_737_988.4036;
/** Number of exbibytes in one kibibyte (KiB). */
export const EXBIBYTES_IN_KIB = 8.881784197001252e-16;
/** Number of exbibytes in one mebibyte (MiB). */
export const EXBIBYTES_IN_MIB = 9.094947017729282e-13;
/** Number of exbibytes in one gibibyte (GiB). */
export const EXBIBYTES_IN_GIB = 9.313225746154785e-10;
/** Number of exbibytes in one tebibyte (TiB). */
export const EXBIBYTES_IN_TIB = 9.5367431640625e-7;
/** Number of exbibytes in one pebibyte (PiB). */
export const EXBIBYTES_IN_PIB = 0.0009765625;
/** Number of exbibytes in one zebibyte (ZiB). */
export const EXBIBYTES_IN_ZIB = 1024;
/** Number of exbibytes in one yobibyte (YiB). */
export const EXBIBYTES_IN_YIB = 1_048_576;
/** Number of exbibytes in one robibyte (RiB). */
export const EXBIBYTES_IN_RIB = 1_073_741_824;
/** Number of exbibytes in one quebibyte (QiB). */
export const EXBIBYTES_IN_QIB = 1_099_511_627_776;
/** Number of exbibytes in one kilobit (kbit). */
export const EXBIBYTES_IN_KBIT = 1.0842021724855044e-16;
/** Number of exbibytes in one megabit (Mbit). */
export const EXBIBYTES_IN_MBIT = 1.0842021724855044e-13;
/** Number of exbibytes in one gigabit (Gbit). */
export const EXBIBYTES_IN_GBIT = 1.0842021724855044e-10;
/** Number of exbibytes in one terabit (Tbit). */
export const EXBIBYTES_IN_TBIT = 1.0842021724855044e-7;
/** Number of exbibytes in one petabit (Pbit). */
export const EXBIBYTES_IN_PBIT = 0.00010842021724855044;
/** Number of exbibytes in one exabit (Ebit). */
export const EXBIBYTES_IN_EBIT = 0.10842021724855044;
/** Number of exbibytes in one zettabit (Zbit). */
export const EXBIBYTES_IN_ZBIT = 108.42021724855044;
/** Number of exbibytes in one yottabit (Ybit). */
export const EXBIBYTES_IN_YBIT = 108_420.21724855044;
/** Number of exbibytes in one ronnabit (Rbit). */
export const EXBIBYTES_IN_RBIT = 108_420_217.24855044;
/** Number of exbibytes in one quettabit (Qbit). */
export const EXBIBYTES_IN_QBIT = 108_420_217_248.55045;
/** Number of exbibytes in one kibibit (Kibit). */
export const EXBIBYTES_IN_KIBIT = 1.1102230246251565e-16;
/** Number of exbibytes in one mebibit (Mibit). */
export const EXBIBYTES_IN_MIBIT = 1.1368683772161603e-13;
/** Number of exbibytes in one gibibit (Gibit). */
export const EXBIBYTES_IN_GIBIT = 1.1641532182693481e-10;
/** Number of exbibytes in one tebibit (Tibit). */
export const EXBIBYTES_IN_TIBIT = 1.1920928955078125e-7;
/** Number of exbibytes in one pebibit (Pibit). */
export const EXBIBYTES_IN_PIBIT = 0.0001220703125;
/** Number of exbibytes in one exbibit (Eibit). */
export const EXBIBYTES_IN_EIBIT = 0.125;
/** Number of exbibytes in one zebibit (Zibit). */
export const EXBIBYTES_IN_ZIBIT = 128;
/** Number of exbibytes in one yobibit (Yibit). */
export const EXBIBYTES_IN_YIBIT = 131_072;
/** Number of exbibytes in one robibit (Ribit). */
export const EXBIBYTES_IN_RIBIT = 134_217_728;
/** Number of exbibytes in one quebibit (Qibit). */
export const EXBIBYTES_IN_QIBIT = 137_438_953_472;

/**
 * Data sizes expressed in exbibytes.
 *
 * @example
 * ```ts
 * import { Exbibytes } from "magic-numbers/data/exbibytes";
 *
 * const factor = Exbibytes.ZB; // 867.3617379884035
 * ```
 */
export enum Exbibytes {
  /** One bit. */
  BIT = EXBIBYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = EXBIBYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = EXBIBYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = EXBIBYTES_IN_KB,
  /** One megabyte (MB). */
  MB = EXBIBYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = EXBIBYTES_IN_GB,
  /** One terabyte (TB). */
  TB = EXBIBYTES_IN_TB,
  /** One petabyte (PB). */
  PB = EXBIBYTES_IN_PB,
  /** One exabyte (EB). */
  EB = EXBIBYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = EXBIBYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = EXBIBYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = EXBIBYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = EXBIBYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = EXBIBYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = EXBIBYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = EXBIBYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = EXBIBYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = EXBIBYTES_IN_PIB,
  /** One zebibyte (ZiB). */
  ZIB = EXBIBYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = EXBIBYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = EXBIBYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = EXBIBYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = EXBIBYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = EXBIBYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = EXBIBYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = EXBIBYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = EXBIBYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = EXBIBYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = EXBIBYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = EXBIBYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = EXBIBYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = EXBIBYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = EXBIBYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = EXBIBYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = EXBIBYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = EXBIBYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = EXBIBYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = EXBIBYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = EXBIBYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = EXBIBYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = EXBIBYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = EXBIBYTES_IN_QIBIT,
}
