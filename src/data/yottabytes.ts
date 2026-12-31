/** Number of yottabytes in one bit. */
export const YOTTABYTES_IN_BIT = 1.25e-25;
/** Number of yottabytes in one nibble. */
export const YOTTABYTES_IN_NIBBLE = 5e-25;
/** Number of yottabytes in one byte (B). */
export const YOTTABYTES_IN_BYTE = 1e-24;
/** Number of yottabytes in one kilobyte (kB). */
export const YOTTABYTES_IN_KB = 1e-21;
/** Number of yottabytes in one megabyte (MB). */
export const YOTTABYTES_IN_MB = 1e-18;
/** Number of yottabytes in one gigabyte (GB). */
export const YOTTABYTES_IN_GB = 1e-15;
/** Number of yottabytes in one terabyte (TB). */
export const YOTTABYTES_IN_TB = 1e-12;
/** Number of yottabytes in one petabyte (PB). */
export const YOTTABYTES_IN_PB = 1e-9;
/** Number of yottabytes in one exabyte (EB). */
export const YOTTABYTES_IN_EB = 0.000001;
/** Number of yottabytes in one zettabyte (ZB). */
export const YOTTABYTES_IN_ZB = 0.001;
/** Number of yottabytes in one ronnabyte (RB). */
export const YOTTABYTES_IN_RB = 1000;
/** Number of yottabytes in one quettabyte (QB). */
export const YOTTABYTES_IN_QB = 1_000_000;
/** Number of yottabytes in one kibibyte (KiB). */
export const YOTTABYTES_IN_KIB = 1.024e-21;
/** Number of yottabytes in one mebibyte (MiB). */
export const YOTTABYTES_IN_MIB = 1.048576e-18;
/** Number of yottabytes in one gibibyte (GiB). */
export const YOTTABYTES_IN_GIB = 1.073741824e-15;
/** Number of yottabytes in one tebibyte (TiB). */
export const YOTTABYTES_IN_TIB = 1.099511627776e-12;
/** Number of yottabytes in one pebibyte (PiB). */
export const YOTTABYTES_IN_PIB = 1.125899906842624e-9;
/** Number of yottabytes in one exbibyte (EiB). */
export const YOTTABYTES_IN_EIB = 0.0000011529215046068469;
/** Number of yottabytes in one zebibyte (ZiB). */
export const YOTTABYTES_IN_ZIB = 0.0011805916207174112;
/** Number of yottabytes in one yobibyte (YiB). */
export const YOTTABYTES_IN_YIB = 1.208925819614629;
/** Number of yottabytes in one robibyte (RiB). */
export const YOTTABYTES_IN_RIB = 1237.9400392853802;
/** Number of yottabytes in one quebibyte (QiB). */
export const YOTTABYTES_IN_QIB = 1_267_650.6002282293;
/** Number of yottabytes in one kilobit (kbit). */
export const YOTTABYTES_IN_KBIT = 1.25e-22;
/** Number of yottabytes in one megabit (Mbit). */
export const YOTTABYTES_IN_MBIT = 1.25e-19;
/** Number of yottabytes in one gigabit (Gbit). */
export const YOTTABYTES_IN_GBIT = 1.25e-16;
/** Number of yottabytes in one terabit (Tbit). */
export const YOTTABYTES_IN_TBIT = 1.25e-13;
/** Number of yottabytes in one petabit (Pbit). */
export const YOTTABYTES_IN_PBIT = 1.25e-10;
/** Number of yottabytes in one exabit (Ebit). */
export const YOTTABYTES_IN_EBIT = 1.25e-7;
/** Number of yottabytes in one zettabit (Zbit). */
export const YOTTABYTES_IN_ZBIT = 0.000125;
/** Number of yottabytes in one yottabit (Ybit). */
export const YOTTABYTES_IN_YBIT = 0.125;
/** Number of yottabytes in one ronnabit (Rbit). */
export const YOTTABYTES_IN_RBIT = 125;
/** Number of yottabytes in one quettabit (Qbit). */
export const YOTTABYTES_IN_QBIT = 125_000;
/** Number of yottabytes in one kibibit (Kibit). */
export const YOTTABYTES_IN_KIBIT = 1.28e-22;
/** Number of yottabytes in one mebibit (Mibit). */
export const YOTTABYTES_IN_MIBIT = 1.31072e-19;
/** Number of yottabytes in one gibibit (Gibit). */
export const YOTTABYTES_IN_GIBIT = 1.34217728e-16;
/** Number of yottabytes in one tebibit (Tibit). */
export const YOTTABYTES_IN_TIBIT = 1.37438953472e-13;
/** Number of yottabytes in one pebibit (Pibit). */
export const YOTTABYTES_IN_PIBIT = 1.40737488355328e-10;
/** Number of yottabytes in one exbibit (Eibit). */
export const YOTTABYTES_IN_EIBIT = 1.4411518807585586e-7;
/** Number of yottabytes in one zebibit (Zibit). */
export const YOTTABYTES_IN_ZIBIT = 0.0001475739525896764;
/** Number of yottabytes in one yobibit (Yibit). */
export const YOTTABYTES_IN_YIBIT = 0.15111572745182864;
/** Number of yottabytes in one robibit (Ribit). */
export const YOTTABYTES_IN_RIBIT = 154.74250491067252;
/** Number of yottabytes in one quebibit (Qibit). */
export const YOTTABYTES_IN_QIBIT = 158_456.32502852866;

/**
 * Data sizes expressed in yottabytes.
 *
 * @example
 * ```ts
 * import { Yottabytes } from "magic-numbers/data/yottabytes";
 *
 * const factor = Yottabytes.RB; // 1000
 * ```
 */
export enum Yottabytes {
  /** One bit. */
  BIT = YOTTABYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = YOTTABYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = YOTTABYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = YOTTABYTES_IN_KB,
  /** One megabyte (MB). */
  MB = YOTTABYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = YOTTABYTES_IN_GB,
  /** One terabyte (TB). */
  TB = YOTTABYTES_IN_TB,
  /** One petabyte (PB). */
  PB = YOTTABYTES_IN_PB,
  /** One exabyte (EB). */
  EB = YOTTABYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = YOTTABYTES_IN_ZB,
  /** One ronnabyte (RB). */
  RB = YOTTABYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = YOTTABYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = YOTTABYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = YOTTABYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = YOTTABYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = YOTTABYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = YOTTABYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = YOTTABYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = YOTTABYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = YOTTABYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = YOTTABYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = YOTTABYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = YOTTABYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = YOTTABYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = YOTTABYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = YOTTABYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = YOTTABYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = YOTTABYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = YOTTABYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = YOTTABYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = YOTTABYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = YOTTABYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = YOTTABYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = YOTTABYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = YOTTABYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = YOTTABYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = YOTTABYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = YOTTABYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = YOTTABYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = YOTTABYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = YOTTABYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = YOTTABYTES_IN_QIBIT,
}
