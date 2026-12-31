/** Number of quebibits in one bit. */
export const QUEBIBITS_IN_BIT = 7.888609052210118e-31;
/** Number of quebibits in one nibble. */
export const QUEBIBITS_IN_NIBBLE = 3.1554436208840472e-30;
/** Number of quebibits in one byte (B). */
export const QUEBIBITS_IN_BYTE = 6.3108872417680944e-30;
/** Number of quebibits in one kilobyte (kB). */
export const QUEBIBITS_IN_KB = 6.3108872417680944e-27;
/** Number of quebibits in one megabyte (MB). */
export const QUEBIBITS_IN_MB = 6.3108872417680944e-24;
/** Number of quebibits in one gigabyte (GB). */
export const QUEBIBITS_IN_GB = 6.3108872417680944e-21;
/** Number of quebibits in one terabyte (TB). */
export const QUEBIBITS_IN_TB = 6.3108872417680944e-18;
/** Number of quebibits in one petabyte (PB). */
export const QUEBIBITS_IN_PB = 6.3108872417680944e-15;
/** Number of quebibits in one exabyte (EB). */
export const QUEBIBITS_IN_EB = 6.3108872417680944e-12;
/** Number of quebibits in one zettabyte (ZB). */
export const QUEBIBITS_IN_ZB = 6.3108872417680944e-9;
/** Number of quebibits in one yottabyte (YB). */
export const QUEBIBITS_IN_YB = 0.000006310887241768094;
/** Number of quebibits in one ronnabyte (RB). */
export const QUEBIBITS_IN_RB = 0.0063108872417680945;
/** Number of quebibits in one quettabyte (QB). */
export const QUEBIBITS_IN_QB = 6.310887241768095;
/** Number of quebibits in one kibibyte (KiB). */
export const QUEBIBITS_IN_KIB = 6.462348535570529e-27;
/** Number of quebibits in one mebibyte (MiB). */
export const QUEBIBITS_IN_MIB = 6.6174449004242214e-24;
/** Number of quebibits in one gibibyte (GiB). */
export const QUEBIBITS_IN_GIB = 6.776263578034403e-21;
/** Number of quebibits in one tebibyte (TiB). */
export const QUEBIBITS_IN_TIB = 6.938893903907228e-18;
/** Number of quebibits in one pebibyte (PiB). */
export const QUEBIBITS_IN_PIB = 7.105427357601002e-15;
/** Number of quebibits in one exbibyte (EiB). */
export const QUEBIBITS_IN_EIB = 7.275957614183426e-12;
/** Number of quebibits in one zebibyte (ZiB). */
export const QUEBIBITS_IN_ZIB = 7.450580596923828e-9;
/** Number of quebibits in one yobibyte (YiB). */
export const QUEBIBITS_IN_YIB = 0.00000762939453125;
/** Number of quebibits in one robibyte (RiB). */
export const QUEBIBITS_IN_RIB = 0.0078125;
/** Number of quebibits in one quebibyte (QiB). */
export const QUEBIBITS_IN_QIB = 8;
/** Number of quebibits in one kilobit (kbit). */
export const QUEBIBITS_IN_KBIT = 7.888609052210118e-28;
/** Number of quebibits in one megabit (Mbit). */
export const QUEBIBITS_IN_MBIT = 7.888609052210118e-25;
/** Number of quebibits in one gigabit (Gbit). */
export const QUEBIBITS_IN_GBIT = 7.888609052210118e-22;
/** Number of quebibits in one terabit (Tbit). */
export const QUEBIBITS_IN_TBIT = 7.888609052210118e-19;
/** Number of quebibits in one petabit (Pbit). */
export const QUEBIBITS_IN_PBIT = 7.888609052210118e-16;
/** Number of quebibits in one exabit (Ebit). */
export const QUEBIBITS_IN_EBIT = 7.888609052210118e-13;
/** Number of quebibits in one zettabit (Zbit). */
export const QUEBIBITS_IN_ZBIT = 7.888609052210118e-10;
/** Number of quebibits in one yottabit (Ybit). */
export const QUEBIBITS_IN_YBIT = 7.888609052210118e-7;
/** Number of quebibits in one ronnabit (Rbit). */
export const QUEBIBITS_IN_RBIT = 0.0007888609052210118;
/** Number of quebibits in one quettabit (Qbit). */
export const QUEBIBITS_IN_QBIT = 0.7888609052210118;
/** Number of quebibits in one kibibit (Kibit). */
export const QUEBIBITS_IN_KIBIT = 8.077935669463161e-28;
/** Number of quebibits in one mebibit (Mibit). */
export const QUEBIBITS_IN_MIBIT = 8.271806125530277e-25;
/** Number of quebibits in one gibibit (Gibit). */
export const QUEBIBITS_IN_GIBIT = 8.470329472543003e-22;
/** Number of quebibits in one tebibit (Tibit). */
export const QUEBIBITS_IN_TIBIT = 8.673617379884035e-19;
/** Number of quebibits in one pebibit (Pibit). */
export const QUEBIBITS_IN_PIBIT = 8.881784197001252e-16;
/** Number of quebibits in one exbibit (Eibit). */
export const QUEBIBITS_IN_EIBIT = 9.094947017729282e-13;
/** Number of quebibits in one zebibit (Zibit). */
export const QUEBIBITS_IN_ZIBIT = 9.313225746154785e-10;
/** Number of quebibits in one yobibit (Yibit). */
export const QUEBIBITS_IN_YIBIT = 9.5367431640625e-7;
/** Number of quebibits in one robibit (Ribit). */
export const QUEBIBITS_IN_RIBIT = 0.0009765625;

/**
 * Data sizes expressed in quebibits.
 *
 * @example
 * ```ts
 * import { Quebibits } from "magic-numbers/data/quebibits";
 *
 * const factor = Quebibits.QB; // 6.310887241768095
 * ```
 */
export enum Quebibits {
  /** One bit. */
  BIT = QUEBIBITS_IN_BIT,
  /** One nibble. */
  NIBBLE = QUEBIBITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = QUEBIBITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = QUEBIBITS_IN_KB,
  /** One megabyte (MB). */
  MB = QUEBIBITS_IN_MB,
  /** One gigabyte (GB). */
  GB = QUEBIBITS_IN_GB,
  /** One terabyte (TB). */
  TB = QUEBIBITS_IN_TB,
  /** One petabyte (PB). */
  PB = QUEBIBITS_IN_PB,
  /** One exabyte (EB). */
  EB = QUEBIBITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = QUEBIBITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = QUEBIBITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = QUEBIBITS_IN_RB,
  /** One quettabyte (QB). */
  QB = QUEBIBITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = QUEBIBITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = QUEBIBITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = QUEBIBITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = QUEBIBITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = QUEBIBITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = QUEBIBITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = QUEBIBITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = QUEBIBITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = QUEBIBITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = QUEBIBITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = QUEBIBITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = QUEBIBITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = QUEBIBITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = QUEBIBITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = QUEBIBITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = QUEBIBITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = QUEBIBITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = QUEBIBITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = QUEBIBITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = QUEBIBITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = QUEBIBITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = QUEBIBITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = QUEBIBITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = QUEBIBITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = QUEBIBITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = QUEBIBITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = QUEBIBITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = QUEBIBITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = QUEBIBITS_IN_RIBIT,
}
