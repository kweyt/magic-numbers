/** Number of quebibytes in one bit. */
export const QUEBIBYTES_IN_BIT = 9.860761315262648e-32;
/** Number of quebibytes in one nibble. */
export const QUEBIBYTES_IN_NIBBLE = 3.944304526105059e-31;
/** Number of quebibytes in one byte (B). */
export const QUEBIBYTES_IN_BYTE = 7.888609052210118e-31;
/** Number of quebibytes in one kilobyte (kB). */
export const QUEBIBYTES_IN_KB = 7.888609052210118e-28;
/** Number of quebibytes in one megabyte (MB). */
export const QUEBIBYTES_IN_MB = 7.888609052210118e-25;
/** Number of quebibytes in one gigabyte (GB). */
export const QUEBIBYTES_IN_GB = 7.888609052210118e-22;
/** Number of quebibytes in one terabyte (TB). */
export const QUEBIBYTES_IN_TB = 7.888609052210118e-19;
/** Number of quebibytes in one petabyte (PB). */
export const QUEBIBYTES_IN_PB = 7.888609052210118e-16;
/** Number of quebibytes in one exabyte (EB). */
export const QUEBIBYTES_IN_EB = 7.888609052210118e-13;
/** Number of quebibytes in one zettabyte (ZB). */
export const QUEBIBYTES_IN_ZB = 7.888609052210118e-10;
/** Number of quebibytes in one yottabyte (YB). */
export const QUEBIBYTES_IN_YB = 7.888609052210118e-7;
/** Number of quebibytes in one ronnabyte (RB). */
export const QUEBIBYTES_IN_RB = 0.0007888609052210118;
/** Number of quebibytes in one quettabyte (QB). */
export const QUEBIBYTES_IN_QB = 0.7888609052210118;
/** Number of quebibytes in one kibibyte (KiB). */
export const QUEBIBYTES_IN_KIB = 8.077935669463161e-28;
/** Number of quebibytes in one mebibyte (MiB). */
export const QUEBIBYTES_IN_MIB = 8.271806125530277e-25;
/** Number of quebibytes in one gibibyte (GiB). */
export const QUEBIBYTES_IN_GIB = 8.470329472543003e-22;
/** Number of quebibytes in one tebibyte (TiB). */
export const QUEBIBYTES_IN_TIB = 8.673617379884035e-19;
/** Number of quebibytes in one pebibyte (PiB). */
export const QUEBIBYTES_IN_PIB = 8.881784197001252e-16;
/** Number of quebibytes in one exbibyte (EiB). */
export const QUEBIBYTES_IN_EIB = 9.094947017729282e-13;
/** Number of quebibytes in one zebibyte (ZiB). */
export const QUEBIBYTES_IN_ZIB = 9.313225746154785e-10;
/** Number of quebibytes in one yobibyte (YiB). */
export const QUEBIBYTES_IN_YIB = 9.5367431640625e-7;
/** Number of quebibytes in one robibyte (RiB). */
export const QUEBIBYTES_IN_RIB = 0.0009765625;
/** Number of quebibytes in one kilobit (kbit). */
export const QUEBIBYTES_IN_KBIT = 9.860761315262648e-29;
/** Number of quebibytes in one megabit (Mbit). */
export const QUEBIBYTES_IN_MBIT = 9.860761315262648e-26;
/** Number of quebibytes in one gigabit (Gbit). */
export const QUEBIBYTES_IN_GBIT = 9.860761315262648e-23;
/** Number of quebibytes in one terabit (Tbit). */
export const QUEBIBYTES_IN_TBIT = 9.860761315262648e-20;
/** Number of quebibytes in one petabit (Pbit). */
export const QUEBIBYTES_IN_PBIT = 9.860761315262648e-17;
/** Number of quebibytes in one exabit (Ebit). */
export const QUEBIBYTES_IN_EBIT = 9.860761315262648e-14;
/** Number of quebibytes in one zettabit (Zbit). */
export const QUEBIBYTES_IN_ZBIT = 9.860761315262648e-11;
/** Number of quebibytes in one yottabit (Ybit). */
export const QUEBIBYTES_IN_YBIT = 9.860761315262647e-8;
/** Number of quebibytes in one ronnabit (Rbit). */
export const QUEBIBYTES_IN_RBIT = 0.00009860761315262648;
/** Number of quebibytes in one quettabit (Qbit). */
export const QUEBIBYTES_IN_QBIT = 0.09860761315262648;
/** Number of quebibytes in one kibibit (Kibit). */
export const QUEBIBYTES_IN_KIBIT = 1.0097419586828951e-28;
/** Number of quebibytes in one mebibit (Mibit). */
export const QUEBIBYTES_IN_MIBIT = 1.0339757656912846e-25;
/** Number of quebibytes in one gibibit (Gibit). */
export const QUEBIBYTES_IN_GIBIT = 1.0587911840678754e-22;
/** Number of quebibytes in one tebibit (Tibit). */
export const QUEBIBYTES_IN_TIBIT = 1.0842021724855044e-19;
/** Number of quebibytes in one pebibit (Pibit). */
export const QUEBIBYTES_IN_PIBIT = 1.1102230246251565e-16;
/** Number of quebibytes in one exbibit (Eibit). */
export const QUEBIBYTES_IN_EIBIT = 1.1368683772161603e-13;
/** Number of quebibytes in one zebibit (Zibit). */
export const QUEBIBYTES_IN_ZIBIT = 1.1641532182693481e-10;
/** Number of quebibytes in one yobibit (Yibit). */
export const QUEBIBYTES_IN_YIBIT = 1.1920928955078125e-7;
/** Number of quebibytes in one robibit (Ribit). */
export const QUEBIBYTES_IN_RIBIT = 0.0001220703125;
/** Number of quebibytes in one quebibit (Qibit). */
export const QUEBIBYTES_IN_QIBIT = 0.125;

/**
 * Data sizes expressed in quebibytes.
 *
 * @example
 * ```ts
 * import { Quebibytes } from "magic-numbers/data/quebibytes";
 *
 * const factor = Quebibytes.BYTE; // 7.888609052210118e-31
 * ```
 */
export enum Quebibytes {
  /** One bit. */
  BIT = QUEBIBYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = QUEBIBYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = QUEBIBYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = QUEBIBYTES_IN_KB,
  /** One megabyte (MB). */
  MB = QUEBIBYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = QUEBIBYTES_IN_GB,
  /** One terabyte (TB). */
  TB = QUEBIBYTES_IN_TB,
  /** One petabyte (PB). */
  PB = QUEBIBYTES_IN_PB,
  /** One exabyte (EB). */
  EB = QUEBIBYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = QUEBIBYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = QUEBIBYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = QUEBIBYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = QUEBIBYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = QUEBIBYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = QUEBIBYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = QUEBIBYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = QUEBIBYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = QUEBIBYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = QUEBIBYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = QUEBIBYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = QUEBIBYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = QUEBIBYTES_IN_RIB,
  /** One kilobit (kbit). */
  KBIT = QUEBIBYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = QUEBIBYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = QUEBIBYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = QUEBIBYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = QUEBIBYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = QUEBIBYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = QUEBIBYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = QUEBIBYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = QUEBIBYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = QUEBIBYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = QUEBIBYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = QUEBIBYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = QUEBIBYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = QUEBIBYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = QUEBIBYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = QUEBIBYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = QUEBIBYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = QUEBIBYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = QUEBIBYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = QUEBIBYTES_IN_QIBIT,
}
