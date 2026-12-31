/** Number of robibits in one bit. */
export const ROBIBITS_IN_BIT = 8.077935669463161e-28;
/** Number of robibits in one nibble. */
export const ROBIBITS_IN_NIBBLE = 3.2311742677852644e-27;
/** Number of robibits in one byte (B). */
export const ROBIBITS_IN_BYTE = 6.462348535570529e-27;
/** Number of robibits in one kilobyte (kB). */
export const ROBIBITS_IN_KB = 6.462348535570529e-24;
/** Number of robibits in one megabyte (MB). */
export const ROBIBITS_IN_MB = 6.462348535570529e-21;
/** Number of robibits in one gigabyte (GB). */
export const ROBIBITS_IN_GB = 6.462348535570529e-18;
/** Number of robibits in one terabyte (TB). */
export const ROBIBITS_IN_TB = 6.462348535570529e-15;
/** Number of robibits in one petabyte (PB). */
export const ROBIBITS_IN_PB = 6.462348535570529e-12;
/** Number of robibits in one exabyte (EB). */
export const ROBIBITS_IN_EB = 6.462348535570529e-9;
/** Number of robibits in one zettabyte (ZB). */
export const ROBIBITS_IN_ZB = 0.000006462348535570529;
/** Number of robibits in one yottabyte (YB). */
export const ROBIBITS_IN_YB = 0.006462348535570529;
/** Number of robibits in one ronnabyte (RB). */
export const ROBIBITS_IN_RB = 6.462348535570529;
/** Number of robibits in one quettabyte (QB). */
export const ROBIBITS_IN_QB = 6462.348535570529;
/** Number of robibits in one kibibyte (KiB). */
export const ROBIBITS_IN_KIB = 6.6174449004242214e-24;
/** Number of robibits in one mebibyte (MiB). */
export const ROBIBITS_IN_MIB = 6.776263578034403e-21;
/** Number of robibits in one gibibyte (GiB). */
export const ROBIBITS_IN_GIB = 6.938893903907228e-18;
/** Number of robibits in one tebibyte (TiB). */
export const ROBIBITS_IN_TIB = 7.105427357601002e-15;
/** Number of robibits in one pebibyte (PiB). */
export const ROBIBITS_IN_PIB = 7.275957614183426e-12;
/** Number of robibits in one exbibyte (EiB). */
export const ROBIBITS_IN_EIB = 7.450580596923828e-9;
/** Number of robibits in one zebibyte (ZiB). */
export const ROBIBITS_IN_ZIB = 0.00000762939453125;
/** Number of robibits in one yobibyte (YiB). */
export const ROBIBITS_IN_YIB = 0.0078125;
/** Number of robibits in one robibyte (RiB). */
export const ROBIBITS_IN_RIB = 8;
/** Number of robibits in one quebibyte (QiB). */
export const ROBIBITS_IN_QIB = 8192;
/** Number of robibits in one kilobit (kbit). */
export const ROBIBITS_IN_KBIT = 8.077935669463161e-25;
/** Number of robibits in one megabit (Mbit). */
export const ROBIBITS_IN_MBIT = 8.077935669463161e-22;
/** Number of robibits in one gigabit (Gbit). */
export const ROBIBITS_IN_GBIT = 8.077935669463161e-19;
/** Number of robibits in one terabit (Tbit). */
export const ROBIBITS_IN_TBIT = 8.077935669463161e-16;
/** Number of robibits in one petabit (Pbit). */
export const ROBIBITS_IN_PBIT = 8.077935669463161e-13;
/** Number of robibits in one exabit (Ebit). */
export const ROBIBITS_IN_EBIT = 8.077935669463161e-10;
/** Number of robibits in one zettabit (Zbit). */
export const ROBIBITS_IN_ZBIT = 8.077935669463161e-7;
/** Number of robibits in one yottabit (Ybit). */
export const ROBIBITS_IN_YBIT = 0.0008077935669463161;
/** Number of robibits in one ronnabit (Rbit). */
export const ROBIBITS_IN_RBIT = 0.8077935669463161;
/** Number of robibits in one quettabit (Qbit). */
export const ROBIBITS_IN_QBIT = 807.7935669463161;
/** Number of robibits in one kibibit (Kibit). */
export const ROBIBITS_IN_KIBIT = 8.271806125530277e-25;
/** Number of robibits in one mebibit (Mibit). */
export const ROBIBITS_IN_MIBIT = 8.470329472543003e-22;
/** Number of robibits in one gibibit (Gibit). */
export const ROBIBITS_IN_GIBIT = 8.673617379884035e-19;
/** Number of robibits in one tebibit (Tibit). */
export const ROBIBITS_IN_TIBIT = 8.881784197001252e-16;
/** Number of robibits in one pebibit (Pibit). */
export const ROBIBITS_IN_PIBIT = 9.094947017729282e-13;
/** Number of robibits in one exbibit (Eibit). */
export const ROBIBITS_IN_EIBIT = 9.313225746154785e-10;
/** Number of robibits in one zebibit (Zibit). */
export const ROBIBITS_IN_ZIBIT = 9.5367431640625e-7;
/** Number of robibits in one yobibit (Yibit). */
export const ROBIBITS_IN_YIBIT = 0.0009765625;
/** Number of robibits in one quebibit (Qibit). */
export const ROBIBITS_IN_QIBIT = 1024;

/**
 * Data sizes expressed in robibits.
 *
 * @example
 * ```ts
 * import { Robibits } from "magic-numbers/data/robibits";
 *
 * const factor = Robibits.RB; // 6.462348535570529
 * ```
 */
export enum Robibits {
  /** One bit. */
  BIT = ROBIBITS_IN_BIT,
  /** One nibble. */
  NIBBLE = ROBIBITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = ROBIBITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = ROBIBITS_IN_KB,
  /** One megabyte (MB). */
  MB = ROBIBITS_IN_MB,
  /** One gigabyte (GB). */
  GB = ROBIBITS_IN_GB,
  /** One terabyte (TB). */
  TB = ROBIBITS_IN_TB,
  /** One petabyte (PB). */
  PB = ROBIBITS_IN_PB,
  /** One exabyte (EB). */
  EB = ROBIBITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = ROBIBITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = ROBIBITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = ROBIBITS_IN_RB,
  /** One quettabyte (QB). */
  QB = ROBIBITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = ROBIBITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = ROBIBITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = ROBIBITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = ROBIBITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = ROBIBITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = ROBIBITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = ROBIBITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = ROBIBITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = ROBIBITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = ROBIBITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = ROBIBITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = ROBIBITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = ROBIBITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = ROBIBITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = ROBIBITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = ROBIBITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = ROBIBITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = ROBIBITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = ROBIBITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = ROBIBITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = ROBIBITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = ROBIBITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = ROBIBITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = ROBIBITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = ROBIBITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = ROBIBITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = ROBIBITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = ROBIBITS_IN_YIBIT,
  /** One quebibit (Qibit). */
  QIBIT = ROBIBITS_IN_QIBIT,
}
