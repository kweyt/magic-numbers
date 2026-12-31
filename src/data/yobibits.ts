/** Number of yobibits in one bit. */
export const YOBIBITS_IN_BIT = 8.271806125530277e-25;
/** Number of yobibits in one nibble. */
export const YOBIBITS_IN_NIBBLE = 3.308722450212111e-24;
/** Number of yobibits in one byte (B). */
export const YOBIBITS_IN_BYTE = 6.6174449004242214e-24;
/** Number of yobibits in one kilobyte (kB). */
export const YOBIBITS_IN_KB = 6.6174449004242214e-21;
/** Number of yobibits in one megabyte (MB). */
export const YOBIBITS_IN_MB = 6.6174449004242214e-18;
/** Number of yobibits in one gigabyte (GB). */
export const YOBIBITS_IN_GB = 6.6174449004242214e-15;
/** Number of yobibits in one terabyte (TB). */
export const YOBIBITS_IN_TB = 6.617444900424221e-12;
/** Number of yobibits in one petabyte (PB). */
export const YOBIBITS_IN_PB = 6.617444900424221e-9;
/** Number of yobibits in one exabyte (EB). */
export const YOBIBITS_IN_EB = 0.000006617444900424221;
/** Number of yobibits in one zettabyte (ZB). */
export const YOBIBITS_IN_ZB = 0.006617444900424221;
/** Number of yobibits in one yottabyte (YB). */
export const YOBIBITS_IN_YB = 6.617444900424221;
/** Number of yobibits in one ronnabyte (RB). */
export const YOBIBITS_IN_RB = 6617.4449004242215;
/** Number of yobibits in one quettabyte (QB). */
export const YOBIBITS_IN_QB = 6_617_444.9004242215;
/** Number of yobibits in one kibibyte (KiB). */
export const YOBIBITS_IN_KIB = 6.776263578034403e-21;
/** Number of yobibits in one mebibyte (MiB). */
export const YOBIBITS_IN_MIB = 6.938893903907228e-18;
/** Number of yobibits in one gibibyte (GiB). */
export const YOBIBITS_IN_GIB = 7.105427357601002e-15;
/** Number of yobibits in one tebibyte (TiB). */
export const YOBIBITS_IN_TIB = 7.275957614183426e-12;
/** Number of yobibits in one pebibyte (PiB). */
export const YOBIBITS_IN_PIB = 7.450580596923828e-9;
/** Number of yobibits in one exbibyte (EiB). */
export const YOBIBITS_IN_EIB = 0.00000762939453125;
/** Number of yobibits in one zebibyte (ZiB). */
export const YOBIBITS_IN_ZIB = 0.0078125;
/** Number of yobibits in one yobibyte (YiB). */
export const YOBIBITS_IN_YIB = 8;
/** Number of yobibits in one robibyte (RiB). */
export const YOBIBITS_IN_RIB = 8192;
/** Number of yobibits in one quebibyte (QiB). */
export const YOBIBITS_IN_QIB = 8_388_608;
/** Number of yobibits in one kilobit (kbit). */
export const YOBIBITS_IN_KBIT = 8.271806125530277e-22;
/** Number of yobibits in one megabit (Mbit). */
export const YOBIBITS_IN_MBIT = 8.271806125530277e-19;
/** Number of yobibits in one gigabit (Gbit). */
export const YOBIBITS_IN_GBIT = 8.271806125530277e-16;
/** Number of yobibits in one terabit (Tbit). */
export const YOBIBITS_IN_TBIT = 8.271806125530277e-13;
/** Number of yobibits in one petabit (Pbit). */
export const YOBIBITS_IN_PBIT = 8.271806125530277e-10;
/** Number of yobibits in one exabit (Ebit). */
export const YOBIBITS_IN_EBIT = 8.271806125530277e-7;
/** Number of yobibits in one zettabit (Zbit). */
export const YOBIBITS_IN_ZBIT = 0.0008271806125530277;
/** Number of yobibits in one yottabit (Ybit). */
export const YOBIBITS_IN_YBIT = 0.8271806125530277;
/** Number of yobibits in one ronnabit (Rbit). */
export const YOBIBITS_IN_RBIT = 827.1806125530277;
/** Number of yobibits in one quettabit (Qbit). */
export const YOBIBITS_IN_QBIT = 827_180.6125530277;
/** Number of yobibits in one kibibit (Kibit). */
export const YOBIBITS_IN_KIBIT = 8.470329472543003e-22;
/** Number of yobibits in one mebibit (Mibit). */
export const YOBIBITS_IN_MIBIT = 8.673617379884035e-19;
/** Number of yobibits in one gibibit (Gibit). */
export const YOBIBITS_IN_GIBIT = 8.881784197001252e-16;
/** Number of yobibits in one tebibit (Tibit). */
export const YOBIBITS_IN_TIBIT = 9.094947017729282e-13;
/** Number of yobibits in one pebibit (Pibit). */
export const YOBIBITS_IN_PIBIT = 9.313225746154785e-10;
/** Number of yobibits in one exbibit (Eibit). */
export const YOBIBITS_IN_EIBIT = 9.5367431640625e-7;
/** Number of yobibits in one zebibit (Zibit). */
export const YOBIBITS_IN_ZIBIT = 0.0009765625;
/** Number of yobibits in one robibit (Ribit). */
export const YOBIBITS_IN_RIBIT = 1024;
/** Number of yobibits in one quebibit (Qibit). */
export const YOBIBITS_IN_QIBIT = 1_048_576;

/**
 * Data sizes expressed in yobibits.
 *
 * @example
 * ```ts
 * import { Yobibits } from "magic-numbers/data/yobibits";
 *
 * const factor = Yobibits.YB; // 6.617444900424221
 * ```
 */
export enum Yobibits {
  /** One bit. */
  BIT = YOBIBITS_IN_BIT,
  /** One nibble. */
  NIBBLE = YOBIBITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = YOBIBITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = YOBIBITS_IN_KB,
  /** One megabyte (MB). */
  MB = YOBIBITS_IN_MB,
  /** One gigabyte (GB). */
  GB = YOBIBITS_IN_GB,
  /** One terabyte (TB). */
  TB = YOBIBITS_IN_TB,
  /** One petabyte (PB). */
  PB = YOBIBITS_IN_PB,
  /** One exabyte (EB). */
  EB = YOBIBITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = YOBIBITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = YOBIBITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = YOBIBITS_IN_RB,
  /** One quettabyte (QB). */
  QB = YOBIBITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = YOBIBITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = YOBIBITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = YOBIBITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = YOBIBITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = YOBIBITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = YOBIBITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = YOBIBITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = YOBIBITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = YOBIBITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = YOBIBITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = YOBIBITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = YOBIBITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = YOBIBITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = YOBIBITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = YOBIBITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = YOBIBITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = YOBIBITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = YOBIBITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = YOBIBITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = YOBIBITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = YOBIBITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = YOBIBITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = YOBIBITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = YOBIBITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = YOBIBITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = YOBIBITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = YOBIBITS_IN_ZIBIT,
  /** One robibit (Ribit). */
  RIBIT = YOBIBITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = YOBIBITS_IN_QIBIT,
}
