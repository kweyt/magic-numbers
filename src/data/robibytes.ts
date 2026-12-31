/** Number of robibytes in one bit. */
export const ROBIBYTES_IN_BIT = 1.0097419586828951e-28;
/** Number of robibytes in one nibble. */
export const ROBIBYTES_IN_NIBBLE = 4.0389678347315804e-28;
/** Number of robibytes in one byte (B). */
export const ROBIBYTES_IN_BYTE = 8.077935669463161e-28;
/** Number of robibytes in one kilobyte (kB). */
export const ROBIBYTES_IN_KB = 8.077935669463161e-25;
/** Number of robibytes in one megabyte (MB). */
export const ROBIBYTES_IN_MB = 8.077935669463161e-22;
/** Number of robibytes in one gigabyte (GB). */
export const ROBIBYTES_IN_GB = 8.077935669463161e-19;
/** Number of robibytes in one terabyte (TB). */
export const ROBIBYTES_IN_TB = 8.077935669463161e-16;
/** Number of robibytes in one petabyte (PB). */
export const ROBIBYTES_IN_PB = 8.077935669463161e-13;
/** Number of robibytes in one exabyte (EB). */
export const ROBIBYTES_IN_EB = 8.077935669463161e-10;
/** Number of robibytes in one zettabyte (ZB). */
export const ROBIBYTES_IN_ZB = 8.077935669463161e-7;
/** Number of robibytes in one yottabyte (YB). */
export const ROBIBYTES_IN_YB = 0.0008077935669463161;
/** Number of robibytes in one ronnabyte (RB). */
export const ROBIBYTES_IN_RB = 0.8077935669463161;
/** Number of robibytes in one quettabyte (QB). */
export const ROBIBYTES_IN_QB = 807.7935669463161;
/** Number of robibytes in one kibibyte (KiB). */
export const ROBIBYTES_IN_KIB = 8.271806125530277e-25;
/** Number of robibytes in one mebibyte (MiB). */
export const ROBIBYTES_IN_MIB = 8.470329472543003e-22;
/** Number of robibytes in one gibibyte (GiB). */
export const ROBIBYTES_IN_GIB = 8.673617379884035e-19;
/** Number of robibytes in one tebibyte (TiB). */
export const ROBIBYTES_IN_TIB = 8.881784197001252e-16;
/** Number of robibytes in one pebibyte (PiB). */
export const ROBIBYTES_IN_PIB = 9.094947017729282e-13;
/** Number of robibytes in one exbibyte (EiB). */
export const ROBIBYTES_IN_EIB = 9.313225746154785e-10;
/** Number of robibytes in one zebibyte (ZiB). */
export const ROBIBYTES_IN_ZIB = 9.5367431640625e-7;
/** Number of robibytes in one yobibyte (YiB). */
export const ROBIBYTES_IN_YIB = 0.0009765625;
/** Number of robibytes in one quebibyte (QiB). */
export const ROBIBYTES_IN_QIB = 1024;
/** Number of robibytes in one kilobit (kbit). */
export const ROBIBYTES_IN_KBIT = 1.0097419586828951e-25;
/** Number of robibytes in one megabit (Mbit). */
export const ROBIBYTES_IN_MBIT = 1.0097419586828951e-22;
/** Number of robibytes in one gigabit (Gbit). */
export const ROBIBYTES_IN_GBIT = 1.0097419586828951e-19;
/** Number of robibytes in one terabit (Tbit). */
export const ROBIBYTES_IN_TBIT = 1.0097419586828951e-16;
/** Number of robibytes in one petabit (Pbit). */
export const ROBIBYTES_IN_PBIT = 1.0097419586828951e-13;
/** Number of robibytes in one exabit (Ebit). */
export const ROBIBYTES_IN_EBIT = 1.0097419586828951e-10;
/** Number of robibytes in one zettabit (Zbit). */
export const ROBIBYTES_IN_ZBIT = 1.0097419586828951e-7;
/** Number of robibytes in one yottabit (Ybit). */
export const ROBIBYTES_IN_YBIT = 0.00010097419586828951;
/** Number of robibytes in one ronnabit (Rbit). */
export const ROBIBYTES_IN_RBIT = 0.10097419586828951;
/** Number of robibytes in one quettabit (Qbit). */
export const ROBIBYTES_IN_QBIT = 100.97419586828951;
/** Number of robibytes in one kibibit (Kibit). */
export const ROBIBYTES_IN_KIBIT = 1.0339757656912846e-25;
/** Number of robibytes in one mebibit (Mibit). */
export const ROBIBYTES_IN_MIBIT = 1.0587911840678754e-22;
/** Number of robibytes in one gibibit (Gibit). */
export const ROBIBYTES_IN_GIBIT = 1.0842021724855044e-19;
/** Number of robibytes in one tebibit (Tibit). */
export const ROBIBYTES_IN_TIBIT = 1.1102230246251565e-16;
/** Number of robibytes in one pebibit (Pibit). */
export const ROBIBYTES_IN_PIBIT = 1.1368683772161603e-13;
/** Number of robibytes in one exbibit (Eibit). */
export const ROBIBYTES_IN_EIBIT = 1.1641532182693481e-10;
/** Number of robibytes in one zebibit (Zibit). */
export const ROBIBYTES_IN_ZIBIT = 1.1920928955078125e-7;
/** Number of robibytes in one yobibit (Yibit). */
export const ROBIBYTES_IN_YIBIT = 0.0001220703125;
/** Number of robibytes in one robibit (Ribit). */
export const ROBIBYTES_IN_RIBIT = 0.125;
/** Number of robibytes in one quebibit (Qibit). */
export const ROBIBYTES_IN_QIBIT = 128;

/**
 * Data sizes expressed in robibytes.
 *
 * @example
 * ```ts
 * import { Robibytes } from "magic-numbers/data/robibytes";
 *
 * const factor = Robibytes.QB; // 807.7935669463161
 * ```
 */
export enum Robibytes {
  /** One bit. */
  BIT = ROBIBYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = ROBIBYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = ROBIBYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = ROBIBYTES_IN_KB,
  /** One megabyte (MB). */
  MB = ROBIBYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = ROBIBYTES_IN_GB,
  /** One terabyte (TB). */
  TB = ROBIBYTES_IN_TB,
  /** One petabyte (PB). */
  PB = ROBIBYTES_IN_PB,
  /** One exabyte (EB). */
  EB = ROBIBYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = ROBIBYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = ROBIBYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = ROBIBYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = ROBIBYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = ROBIBYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = ROBIBYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = ROBIBYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = ROBIBYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = ROBIBYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = ROBIBYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = ROBIBYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = ROBIBYTES_IN_YIB,
  /** One quebibyte (QiB). */
  QIB = ROBIBYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = ROBIBYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = ROBIBYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = ROBIBYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = ROBIBYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = ROBIBYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = ROBIBYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = ROBIBYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = ROBIBYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = ROBIBYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = ROBIBYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = ROBIBYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = ROBIBYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = ROBIBYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = ROBIBYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = ROBIBYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = ROBIBYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = ROBIBYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = ROBIBYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = ROBIBYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = ROBIBYTES_IN_QIBIT,
}
