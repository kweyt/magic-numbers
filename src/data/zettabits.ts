/** Number of zettabits in one bit. */
export const ZETTABITS_IN_BIT = 1e-21;
/** Number of zettabits in one nibble. */
export const ZETTABITS_IN_NIBBLE = 4e-21;
/** Number of zettabits in one byte (B). */
export const ZETTABITS_IN_BYTE = 8e-21;
/** Number of zettabits in one kilobyte (kB). */
export const ZETTABITS_IN_KB = 8e-18;
/** Number of zettabits in one megabyte (MB). */
export const ZETTABITS_IN_MB = 8e-15;
/** Number of zettabits in one gigabyte (GB). */
export const ZETTABITS_IN_GB = 8e-12;
/** Number of zettabits in one terabyte (TB). */
export const ZETTABITS_IN_TB = 8e-9;
/** Number of zettabits in one petabyte (PB). */
export const ZETTABITS_IN_PB = 0.000008;
/** Number of zettabits in one exabyte (EB). */
export const ZETTABITS_IN_EB = 0.008;
/** Number of zettabits in one zettabyte (ZB). */
export const ZETTABITS_IN_ZB = 8;
/** Number of zettabits in one yottabyte (YB). */
export const ZETTABITS_IN_YB = 8000;
/** Number of zettabits in one ronnabyte (RB). */
export const ZETTABITS_IN_RB = 8_000_000;
/** Number of zettabits in one quettabyte (QB). */
export const ZETTABITS_IN_QB = 8_000_000_000;
/** Number of zettabits in one kibibyte (KiB). */
export const ZETTABITS_IN_KIB = 8.192e-18;
/** Number of zettabits in one mebibyte (MiB). */
export const ZETTABITS_IN_MIB = 8.388608e-15;
/** Number of zettabits in one gibibyte (GiB). */
export const ZETTABITS_IN_GIB = 8.589934592e-12;
/** Number of zettabits in one tebibyte (TiB). */
export const ZETTABITS_IN_TIB = 8.796093022208e-9;
/** Number of zettabits in one pebibyte (PiB). */
export const ZETTABITS_IN_PIB = 0.000009007199254740991;
/** Number of zettabits in one exbibyte (EiB). */
export const ZETTABITS_IN_EIB = 0.009223372036854775;
/** Number of zettabits in one zebibyte (ZiB). */
export const ZETTABITS_IN_ZIB = 9.44473296573929;
/** Number of zettabits in one yobibyte (YiB). */
export const ZETTABITS_IN_YIB = 9671.406556917033;
/** Number of zettabits in one robibyte (RiB). */
export const ZETTABITS_IN_RIB = 9_903_520.314283041;
/** Number of zettabits in one quebibyte (QiB). */
export const ZETTABITS_IN_QIB = 10_141_204_801.825834;
/** Number of zettabits in one kilobit (kbit). */
export const ZETTABITS_IN_KBIT = 1e-18;
/** Number of zettabits in one megabit (Mbit). */
export const ZETTABITS_IN_MBIT = 1e-15;
/** Number of zettabits in one gigabit (Gbit). */
export const ZETTABITS_IN_GBIT = 1e-12;
/** Number of zettabits in one terabit (Tbit). */
export const ZETTABITS_IN_TBIT = 1e-9;
/** Number of zettabits in one petabit (Pbit). */
export const ZETTABITS_IN_PBIT = 0.000001;
/** Number of zettabits in one exabit (Ebit). */
export const ZETTABITS_IN_EBIT = 0.001;
/** Number of zettabits in one yottabit (Ybit). */
export const ZETTABITS_IN_YBIT = 1000;
/** Number of zettabits in one ronnabit (Rbit). */
export const ZETTABITS_IN_RBIT = 1_000_000;
/** Number of zettabits in one quettabit (Qbit). */
export const ZETTABITS_IN_QBIT = 1_000_000_000;
/** Number of zettabits in one kibibit (Kibit). */
export const ZETTABITS_IN_KIBIT = 1.024e-18;
/** Number of zettabits in one mebibit (Mibit). */
export const ZETTABITS_IN_MIBIT = 1.048576e-15;
/** Number of zettabits in one gibibit (Gibit). */
export const ZETTABITS_IN_GIBIT = 1.073741824e-12;
/** Number of zettabits in one tebibit (Tibit). */
export const ZETTABITS_IN_TIBIT = 1.099511627776e-9;
/** Number of zettabits in one pebibit (Pibit). */
export const ZETTABITS_IN_PIBIT = 0.000001125899906842624;
/** Number of zettabits in one exbibit (Eibit). */
export const ZETTABITS_IN_EIBIT = 0.0011529215046068469;
/** Number of zettabits in one zebibit (Zibit). */
export const ZETTABITS_IN_ZIBIT = 1.1805916207174112;
/** Number of zettabits in one yobibit (Yibit). */
export const ZETTABITS_IN_YIBIT = 1208.925819614629;
/** Number of zettabits in one robibit (Ribit). */
export const ZETTABITS_IN_RIBIT = 1_237_940.0392853802;
/** Number of zettabits in one quebibit (Qibit). */
export const ZETTABITS_IN_QIBIT = 1_267_650_600.2282293;

/**
 * Data sizes expressed in zettabits.
 *
 * @example
 * ```ts
 * import { Zettabits } from "magic-numbers/data/zettabits";
 *
 * const factor = Zettabits.ZB; // 8
 * ```
 */
export enum Zettabits {
  /** One bit. */
  BIT = ZETTABITS_IN_BIT,
  /** One nibble. */
  NIBBLE = ZETTABITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = ZETTABITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = ZETTABITS_IN_KB,
  /** One megabyte (MB). */
  MB = ZETTABITS_IN_MB,
  /** One gigabyte (GB). */
  GB = ZETTABITS_IN_GB,
  /** One terabyte (TB). */
  TB = ZETTABITS_IN_TB,
  /** One petabyte (PB). */
  PB = ZETTABITS_IN_PB,
  /** One exabyte (EB). */
  EB = ZETTABITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = ZETTABITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = ZETTABITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = ZETTABITS_IN_RB,
  /** One quettabyte (QB). */
  QB = ZETTABITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = ZETTABITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = ZETTABITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = ZETTABITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = ZETTABITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = ZETTABITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = ZETTABITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = ZETTABITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = ZETTABITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = ZETTABITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = ZETTABITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = ZETTABITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = ZETTABITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = ZETTABITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = ZETTABITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = ZETTABITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = ZETTABITS_IN_EBIT,
  /** One yottabit (Ybit). */
  YBIT = ZETTABITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = ZETTABITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = ZETTABITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = ZETTABITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = ZETTABITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = ZETTABITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = ZETTABITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = ZETTABITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = ZETTABITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = ZETTABITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = ZETTABITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = ZETTABITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = ZETTABITS_IN_QIBIT,
}
