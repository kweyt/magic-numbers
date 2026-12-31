/** Number of yobibytes in one bit. */
export const YOBIBYTES_IN_BIT = 1.0339757656912846e-25;
/** Number of yobibytes in one nibble. */
export const YOBIBYTES_IN_NIBBLE = 4.1359030627651384e-25;
/** Number of yobibytes in one byte (B). */
export const YOBIBYTES_IN_BYTE = 8.271806125530277e-25;
/** Number of yobibytes in one kilobyte (kB). */
export const YOBIBYTES_IN_KB = 8.271806125530277e-22;
/** Number of yobibytes in one megabyte (MB). */
export const YOBIBYTES_IN_MB = 8.271806125530277e-19;
/** Number of yobibytes in one gigabyte (GB). */
export const YOBIBYTES_IN_GB = 8.271806125530277e-16;
/** Number of yobibytes in one terabyte (TB). */
export const YOBIBYTES_IN_TB = 8.271806125530277e-13;
/** Number of yobibytes in one petabyte (PB). */
export const YOBIBYTES_IN_PB = 8.271806125530277e-10;
/** Number of yobibytes in one exabyte (EB). */
export const YOBIBYTES_IN_EB = 8.271806125530277e-7;
/** Number of yobibytes in one zettabyte (ZB). */
export const YOBIBYTES_IN_ZB = 0.0008271806125530277;
/** Number of yobibytes in one yottabyte (YB). */
export const YOBIBYTES_IN_YB = 0.8271806125530277;
/** Number of yobibytes in one ronnabyte (RB). */
export const YOBIBYTES_IN_RB = 827.1806125530277;
/** Number of yobibytes in one quettabyte (QB). */
export const YOBIBYTES_IN_QB = 827_180.6125530277;
/** Number of yobibytes in one kibibyte (KiB). */
export const YOBIBYTES_IN_KIB = 8.470329472543003e-22;
/** Number of yobibytes in one mebibyte (MiB). */
export const YOBIBYTES_IN_MIB = 8.673617379884035e-19;
/** Number of yobibytes in one gibibyte (GiB). */
export const YOBIBYTES_IN_GIB = 8.881784197001252e-16;
/** Number of yobibytes in one tebibyte (TiB). */
export const YOBIBYTES_IN_TIB = 9.094947017729282e-13;
/** Number of yobibytes in one pebibyte (PiB). */
export const YOBIBYTES_IN_PIB = 9.313225746154785e-10;
/** Number of yobibytes in one exbibyte (EiB). */
export const YOBIBYTES_IN_EIB = 9.5367431640625e-7;
/** Number of yobibytes in one zebibyte (ZiB). */
export const YOBIBYTES_IN_ZIB = 0.0009765625;
/** Number of yobibytes in one robibyte (RiB). */
export const YOBIBYTES_IN_RIB = 1024;
/** Number of yobibytes in one quebibyte (QiB). */
export const YOBIBYTES_IN_QIB = 1_048_576;
/** Number of yobibytes in one kilobit (kbit). */
export const YOBIBYTES_IN_KBIT = 1.0339757656912846e-22;
/** Number of yobibytes in one megabit (Mbit). */
export const YOBIBYTES_IN_MBIT = 1.0339757656912846e-19;
/** Number of yobibytes in one gigabit (Gbit). */
export const YOBIBYTES_IN_GBIT = 1.0339757656912846e-16;
/** Number of yobibytes in one terabit (Tbit). */
export const YOBIBYTES_IN_TBIT = 1.0339757656912846e-13;
/** Number of yobibytes in one petabit (Pbit). */
export const YOBIBYTES_IN_PBIT = 1.0339757656912846e-10;
/** Number of yobibytes in one exabit (Ebit). */
export const YOBIBYTES_IN_EBIT = 1.0339757656912846e-7;
/** Number of yobibytes in one zettabit (Zbit). */
export const YOBIBYTES_IN_ZBIT = 0.00010339757656912846;
/** Number of yobibytes in one yottabit (Ybit). */
export const YOBIBYTES_IN_YBIT = 0.10339757656912846;
/** Number of yobibytes in one ronnabit (Rbit). */
export const YOBIBYTES_IN_RBIT = 103.39757656912846;
/** Number of yobibytes in one quettabit (Qbit). */
export const YOBIBYTES_IN_QBIT = 103_397.57656912846;
/** Number of yobibytes in one kibibit (Kibit). */
export const YOBIBYTES_IN_KIBIT = 1.0587911840678754e-22;
/** Number of yobibytes in one mebibit (Mibit). */
export const YOBIBYTES_IN_MIBIT = 1.0842021724855044e-19;
/** Number of yobibytes in one gibibit (Gibit). */
export const YOBIBYTES_IN_GIBIT = 1.1102230246251565e-16;
/** Number of yobibytes in one tebibit (Tibit). */
export const YOBIBYTES_IN_TIBIT = 1.1368683772161603e-13;
/** Number of yobibytes in one pebibit (Pibit). */
export const YOBIBYTES_IN_PIBIT = 1.1641532182693481e-10;
/** Number of yobibytes in one exbibit (Eibit). */
export const YOBIBYTES_IN_EIBIT = 1.1920928955078125e-7;
/** Number of yobibytes in one zebibit (Zibit). */
export const YOBIBYTES_IN_ZIBIT = 0.0001220703125;
/** Number of yobibytes in one yobibit (Yibit). */
export const YOBIBYTES_IN_YIBIT = 0.125;
/** Number of yobibytes in one robibit (Ribit). */
export const YOBIBYTES_IN_RIBIT = 128;
/** Number of yobibytes in one quebibit (Qibit). */
export const YOBIBYTES_IN_QIBIT = 131_072;

/**
 * Data sizes expressed in yobibytes.
 *
 * @example
 * ```ts
 * import { Yobibytes } from "magic-numbers/data/yobibytes";
 *
 * const factor = Yobibytes.RB; // 827.1806125530277
 * ```
 */
export enum Yobibytes {
  /** One bit. */
  BIT = YOBIBYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = YOBIBYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = YOBIBYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = YOBIBYTES_IN_KB,
  /** One megabyte (MB). */
  MB = YOBIBYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = YOBIBYTES_IN_GB,
  /** One terabyte (TB). */
  TB = YOBIBYTES_IN_TB,
  /** One petabyte (PB). */
  PB = YOBIBYTES_IN_PB,
  /** One exabyte (EB). */
  EB = YOBIBYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = YOBIBYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = YOBIBYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = YOBIBYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = YOBIBYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = YOBIBYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = YOBIBYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = YOBIBYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = YOBIBYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = YOBIBYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = YOBIBYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = YOBIBYTES_IN_ZIB,
  /** One robibyte (RiB). */
  RIB = YOBIBYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = YOBIBYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = YOBIBYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = YOBIBYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = YOBIBYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = YOBIBYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = YOBIBYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = YOBIBYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = YOBIBYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = YOBIBYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = YOBIBYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = YOBIBYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = YOBIBYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = YOBIBYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = YOBIBYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = YOBIBYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = YOBIBYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = YOBIBYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = YOBIBYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = YOBIBYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = YOBIBYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = YOBIBYTES_IN_QIBIT,
}
