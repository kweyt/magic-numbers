/** Number of yottabits in one bit. */
export const YOTTABITS_IN_BIT = 1e-24;
/** Number of yottabits in one nibble. */
export const YOTTABITS_IN_NIBBLE = 4e-24;
/** Number of yottabits in one byte (B). */
export const YOTTABITS_IN_BYTE = 8e-24;
/** Number of yottabits in one kilobyte (kB). */
export const YOTTABITS_IN_KB = 8e-21;
/** Number of yottabits in one megabyte (MB). */
export const YOTTABITS_IN_MB = 8e-18;
/** Number of yottabits in one gigabyte (GB). */
export const YOTTABITS_IN_GB = 8e-15;
/** Number of yottabits in one terabyte (TB). */
export const YOTTABITS_IN_TB = 8e-12;
/** Number of yottabits in one petabyte (PB). */
export const YOTTABITS_IN_PB = 8e-9;
/** Number of yottabits in one exabyte (EB). */
export const YOTTABITS_IN_EB = 0.000008;
/** Number of yottabits in one zettabyte (ZB). */
export const YOTTABITS_IN_ZB = 0.008;
/** Number of yottabits in one yottabyte (YB). */
export const YOTTABITS_IN_YB = 8;
/** Number of yottabits in one ronnabyte (RB). */
export const YOTTABITS_IN_RB = 8000;
/** Number of yottabits in one quettabyte (QB). */
export const YOTTABITS_IN_QB = 8_000_000;
/** Number of yottabits in one kibibyte (KiB). */
export const YOTTABITS_IN_KIB = 8.192e-21;
/** Number of yottabits in one mebibyte (MiB). */
export const YOTTABITS_IN_MIB = 8.388608e-18;
/** Number of yottabits in one gibibyte (GiB). */
export const YOTTABITS_IN_GIB = 8.589934592e-15;
/** Number of yottabits in one tebibyte (TiB). */
export const YOTTABITS_IN_TIB = 8.796093022208e-12;
/** Number of yottabits in one pebibyte (PiB). */
export const YOTTABITS_IN_PIB = 9.007199254740991e-9;
/** Number of yottabits in one exbibyte (EiB). */
export const YOTTABITS_IN_EIB = 0.000009223372036854775;
/** Number of yottabits in one zebibyte (ZiB). */
export const YOTTABITS_IN_ZIB = 0.00944473296573929;
/** Number of yottabits in one yobibyte (YiB). */
export const YOTTABITS_IN_YIB = 9.671406556917033;
/** Number of yottabits in one robibyte (RiB). */
export const YOTTABITS_IN_RIB = 9903.520314283041;
/** Number of yottabits in one quebibyte (QiB). */
export const YOTTABITS_IN_QIB = 10_141_204.801825834;
/** Number of yottabits in one kilobit (kbit). */
export const YOTTABITS_IN_KBIT = 1e-21;
/** Number of yottabits in one megabit (Mbit). */
export const YOTTABITS_IN_MBIT = 1e-18;
/** Number of yottabits in one gigabit (Gbit). */
export const YOTTABITS_IN_GBIT = 1e-15;
/** Number of yottabits in one terabit (Tbit). */
export const YOTTABITS_IN_TBIT = 1e-12;
/** Number of yottabits in one petabit (Pbit). */
export const YOTTABITS_IN_PBIT = 1e-9;
/** Number of yottabits in one exabit (Ebit). */
export const YOTTABITS_IN_EBIT = 0.000001;
/** Number of yottabits in one zettabit (Zbit). */
export const YOTTABITS_IN_ZBIT = 0.001;
/** Number of yottabits in one ronnabit (Rbit). */
export const YOTTABITS_IN_RBIT = 1000;
/** Number of yottabits in one quettabit (Qbit). */
export const YOTTABITS_IN_QBIT = 1_000_000;
/** Number of yottabits in one kibibit (Kibit). */
export const YOTTABITS_IN_KIBIT = 1.024e-21;
/** Number of yottabits in one mebibit (Mibit). */
export const YOTTABITS_IN_MIBIT = 1.048576e-18;
/** Number of yottabits in one gibibit (Gibit). */
export const YOTTABITS_IN_GIBIT = 1.073741824e-15;
/** Number of yottabits in one tebibit (Tibit). */
export const YOTTABITS_IN_TIBIT = 1.099511627776e-12;
/** Number of yottabits in one pebibit (Pibit). */
export const YOTTABITS_IN_PIBIT = 1.125899906842624e-9;
/** Number of yottabits in one exbibit (Eibit). */
export const YOTTABITS_IN_EIBIT = 0.0000011529215046068469;
/** Number of yottabits in one zebibit (Zibit). */
export const YOTTABITS_IN_ZIBIT = 0.0011805916207174112;
/** Number of yottabits in one yobibit (Yibit). */
export const YOTTABITS_IN_YIBIT = 1.208925819614629;
/** Number of yottabits in one robibit (Ribit). */
export const YOTTABITS_IN_RIBIT = 1237.9400392853802;
/** Number of yottabits in one quebibit (Qibit). */
export const YOTTABITS_IN_QIBIT = 1_267_650.6002282293;

/**
 * Data sizes expressed in yottabits.
 *
 * @example
 * ```ts
 * import { Yottabits } from "magic-numbers/data/yottabits";
 *
 * const factor = Yottabits.YB; // 8
 * ```
 */
export enum Yottabits {
  /** One bit. */
  BIT = YOTTABITS_IN_BIT,
  /** One nibble. */
  NIBBLE = YOTTABITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = YOTTABITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = YOTTABITS_IN_KB,
  /** One megabyte (MB). */
  MB = YOTTABITS_IN_MB,
  /** One gigabyte (GB). */
  GB = YOTTABITS_IN_GB,
  /** One terabyte (TB). */
  TB = YOTTABITS_IN_TB,
  /** One petabyte (PB). */
  PB = YOTTABITS_IN_PB,
  /** One exabyte (EB). */
  EB = YOTTABITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = YOTTABITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = YOTTABITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = YOTTABITS_IN_RB,
  /** One quettabyte (QB). */
  QB = YOTTABITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = YOTTABITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = YOTTABITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = YOTTABITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = YOTTABITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = YOTTABITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = YOTTABITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = YOTTABITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = YOTTABITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = YOTTABITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = YOTTABITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = YOTTABITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = YOTTABITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = YOTTABITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = YOTTABITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = YOTTABITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = YOTTABITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = YOTTABITS_IN_ZBIT,
  /** One ronnabit (Rbit). */
  RBIT = YOTTABITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = YOTTABITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = YOTTABITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = YOTTABITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = YOTTABITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = YOTTABITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = YOTTABITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = YOTTABITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = YOTTABITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = YOTTABITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = YOTTABITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = YOTTABITS_IN_QIBIT,
}
