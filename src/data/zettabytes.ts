/** Number of zettabytes in one bit. */
export const ZETTABYTES_IN_BIT = 1.25e-22;
/** Number of zettabytes in one nibble. */
export const ZETTABYTES_IN_NIBBLE = 5e-22;
/** Number of zettabytes in one byte (B). */
export const ZETTABYTES_IN_BYTE = 1e-21;
/** Number of zettabytes in one kilobyte (kB). */
export const ZETTABYTES_IN_KB = 1e-18;
/** Number of zettabytes in one megabyte (MB). */
export const ZETTABYTES_IN_MB = 1e-15;
/** Number of zettabytes in one gigabyte (GB). */
export const ZETTABYTES_IN_GB = 1e-12;
/** Number of zettabytes in one terabyte (TB). */
export const ZETTABYTES_IN_TB = 1e-9;
/** Number of zettabytes in one petabyte (PB). */
export const ZETTABYTES_IN_PB = 0.000001;
/** Number of zettabytes in one exabyte (EB). */
export const ZETTABYTES_IN_EB = 0.001;
/** Number of zettabytes in one yottabyte (YB). */
export const ZETTABYTES_IN_YB = 1000;
/** Number of zettabytes in one ronnabyte (RB). */
export const ZETTABYTES_IN_RB = 1_000_000;
/** Number of zettabytes in one quettabyte (QB). */
export const ZETTABYTES_IN_QB = 1_000_000_000;
/** Number of zettabytes in one kibibyte (KiB). */
export const ZETTABYTES_IN_KIB = 1.024e-18;
/** Number of zettabytes in one mebibyte (MiB). */
export const ZETTABYTES_IN_MIB = 1.048576e-15;
/** Number of zettabytes in one gibibyte (GiB). */
export const ZETTABYTES_IN_GIB = 1.073741824e-12;
/** Number of zettabytes in one tebibyte (TiB). */
export const ZETTABYTES_IN_TIB = 1.099511627776e-9;
/** Number of zettabytes in one pebibyte (PiB). */
export const ZETTABYTES_IN_PIB = 0.000001125899906842624;
/** Number of zettabytes in one exbibyte (EiB). */
export const ZETTABYTES_IN_EIB = 0.0011529215046068469;
/** Number of zettabytes in one zebibyte (ZiB). */
export const ZETTABYTES_IN_ZIB = 1.1805916207174112;
/** Number of zettabytes in one yobibyte (YiB). */
export const ZETTABYTES_IN_YIB = 1208.925819614629;
/** Number of zettabytes in one robibyte (RiB). */
export const ZETTABYTES_IN_RIB = 1_237_940.0392853802;
/** Number of zettabytes in one quebibyte (QiB). */
export const ZETTABYTES_IN_QIB = 1_267_650_600.2282293;
/** Number of zettabytes in one kilobit (kbit). */
export const ZETTABYTES_IN_KBIT = 1.25e-19;
/** Number of zettabytes in one megabit (Mbit). */
export const ZETTABYTES_IN_MBIT = 1.25e-16;
/** Number of zettabytes in one gigabit (Gbit). */
export const ZETTABYTES_IN_GBIT = 1.25e-13;
/** Number of zettabytes in one terabit (Tbit). */
export const ZETTABYTES_IN_TBIT = 1.25e-10;
/** Number of zettabytes in one petabit (Pbit). */
export const ZETTABYTES_IN_PBIT = 1.25e-7;
/** Number of zettabytes in one exabit (Ebit). */
export const ZETTABYTES_IN_EBIT = 0.000125;
/** Number of zettabytes in one zettabit (Zbit). */
export const ZETTABYTES_IN_ZBIT = 0.125;
/** Number of zettabytes in one yottabit (Ybit). */
export const ZETTABYTES_IN_YBIT = 125;
/** Number of zettabytes in one ronnabit (Rbit). */
export const ZETTABYTES_IN_RBIT = 125_000;
/** Number of zettabytes in one quettabit (Qbit). */
export const ZETTABYTES_IN_QBIT = 125_000_000;
/** Number of zettabytes in one kibibit (Kibit). */
export const ZETTABYTES_IN_KIBIT = 1.28e-19;
/** Number of zettabytes in one mebibit (Mibit). */
export const ZETTABYTES_IN_MIBIT = 1.31072e-16;
/** Number of zettabytes in one gibibit (Gibit). */
export const ZETTABYTES_IN_GIBIT = 1.34217728e-13;
/** Number of zettabytes in one tebibit (Tibit). */
export const ZETTABYTES_IN_TIBIT = 1.37438953472e-10;
/** Number of zettabytes in one pebibit (Pibit). */
export const ZETTABYTES_IN_PIBIT = 1.40737488355328e-7;
/** Number of zettabytes in one exbibit (Eibit). */
export const ZETTABYTES_IN_EIBIT = 0.00014411518807585586;
/** Number of zettabytes in one zebibit (Zibit). */
export const ZETTABYTES_IN_ZIBIT = 0.1475739525896764;
/** Number of zettabytes in one yobibit (Yibit). */
export const ZETTABYTES_IN_YIBIT = 151.11572745182863;
/** Number of zettabytes in one robibit (Ribit). */
export const ZETTABYTES_IN_RIBIT = 154_742.50491067252;
/** Number of zettabytes in one quebibit (Qibit). */
export const ZETTABYTES_IN_QIBIT = 158_456_325.02852866;

/**
 * Data sizes expressed in zettabytes.
 *
 * @example
 * ```ts
 * import { Zettabytes } from "magic-numbers/data/zettabytes";
 *
 * const factor = Zettabytes.YB; // 1000
 * ```
 */
export enum Zettabytes {
  /** One bit. */
  BIT = ZETTABYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = ZETTABYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = ZETTABYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = ZETTABYTES_IN_KB,
  /** One megabyte (MB). */
  MB = ZETTABYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = ZETTABYTES_IN_GB,
  /** One terabyte (TB). */
  TB = ZETTABYTES_IN_TB,
  /** One petabyte (PB). */
  PB = ZETTABYTES_IN_PB,
  /** One exabyte (EB). */
  EB = ZETTABYTES_IN_EB,
  /** One yottabyte (YB). */
  YB = ZETTABYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = ZETTABYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = ZETTABYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = ZETTABYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = ZETTABYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = ZETTABYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = ZETTABYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = ZETTABYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = ZETTABYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = ZETTABYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = ZETTABYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = ZETTABYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = ZETTABYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = ZETTABYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = ZETTABYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = ZETTABYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = ZETTABYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = ZETTABYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = ZETTABYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = ZETTABYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = ZETTABYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = ZETTABYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = ZETTABYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = ZETTABYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = ZETTABYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = ZETTABYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = ZETTABYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = ZETTABYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = ZETTABYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = ZETTABYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = ZETTABYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = ZETTABYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = ZETTABYTES_IN_QIBIT,
}
