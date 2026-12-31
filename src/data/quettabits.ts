/** Number of quettabits in one bit. */
export const QUETTABITS_IN_BIT = 1e-30;
/** Number of quettabits in one nibble. */
export const QUETTABITS_IN_NIBBLE = 4e-30;
/** Number of quettabits in one byte (B). */
export const QUETTABITS_IN_BYTE = 8e-30;
/** Number of quettabits in one kilobyte (kB). */
export const QUETTABITS_IN_KB = 8e-27;
/** Number of quettabits in one megabyte (MB). */
export const QUETTABITS_IN_MB = 8e-24;
/** Number of quettabits in one gigabyte (GB). */
export const QUETTABITS_IN_GB = 8e-21;
/** Number of quettabits in one terabyte (TB). */
export const QUETTABITS_IN_TB = 8e-18;
/** Number of quettabits in one petabyte (PB). */
export const QUETTABITS_IN_PB = 8e-15;
/** Number of quettabits in one exabyte (EB). */
export const QUETTABITS_IN_EB = 8e-12;
/** Number of quettabits in one zettabyte (ZB). */
export const QUETTABITS_IN_ZB = 8e-9;
/** Number of quettabits in one yottabyte (YB). */
export const QUETTABITS_IN_YB = 0.000008;
/** Number of quettabits in one ronnabyte (RB). */
export const QUETTABITS_IN_RB = 0.008;
/** Number of quettabits in one quettabyte (QB). */
export const QUETTABITS_IN_QB = 8;
/** Number of quettabits in one kibibyte (KiB). */
export const QUETTABITS_IN_KIB = 8.192e-27;
/** Number of quettabits in one mebibyte (MiB). */
export const QUETTABITS_IN_MIB = 8.388608e-24;
/** Number of quettabits in one gibibyte (GiB). */
export const QUETTABITS_IN_GIB = 8.589934592e-21;
/** Number of quettabits in one tebibyte (TiB). */
export const QUETTABITS_IN_TIB = 8.796093022208e-18;
/** Number of quettabits in one pebibyte (PiB). */
export const QUETTABITS_IN_PIB = 9.007199254740993e-15;
/** Number of quettabits in one exbibyte (EiB). */
export const QUETTABITS_IN_EIB = 9.223372036854777e-12;
/** Number of quettabits in one zebibyte (ZiB). */
export const QUETTABITS_IN_ZIB = 9.444732965739291e-9;
/** Number of quettabits in one yobibyte (YiB). */
export const QUETTABITS_IN_YIB = 0.000009671406556917034;
/** Number of quettabits in one robibyte (RiB). */
export const QUETTABITS_IN_RIB = 0.009903520314283043;
/** Number of quettabits in one quebibyte (QiB). */
export const QUETTABITS_IN_QIB = 10.141204801825836;
/** Number of quettabits in one kilobit (kbit). */
export const QUETTABITS_IN_KBIT = 1e-27;
/** Number of quettabits in one megabit (Mbit). */
export const QUETTABITS_IN_MBIT = 1e-24;
/** Number of quettabits in one gigabit (Gbit). */
export const QUETTABITS_IN_GBIT = 1e-21;
/** Number of quettabits in one terabit (Tbit). */
export const QUETTABITS_IN_TBIT = 1e-18;
/** Number of quettabits in one petabit (Pbit). */
export const QUETTABITS_IN_PBIT = 1e-15;
/** Number of quettabits in one exabit (Ebit). */
export const QUETTABITS_IN_EBIT = 1e-12;
/** Number of quettabits in one zettabit (Zbit). */
export const QUETTABITS_IN_ZBIT = 1e-9;
/** Number of quettabits in one yottabit (Ybit). */
export const QUETTABITS_IN_YBIT = 0.000001;
/** Number of quettabits in one ronnabit (Rbit). */
export const QUETTABITS_IN_RBIT = 0.001;
/** Number of quettabits in one kibibit (Kibit). */
export const QUETTABITS_IN_KIBIT = 1.024e-27;
/** Number of quettabits in one mebibit (Mibit). */
export const QUETTABITS_IN_MIBIT = 1.048576e-24;
/** Number of quettabits in one gibibit (Gibit). */
export const QUETTABITS_IN_GIBIT = 1.073741824e-21;
/** Number of quettabits in one tebibit (Tibit). */
export const QUETTABITS_IN_TIBIT = 1.099511627776e-18;
/** Number of quettabits in one pebibit (Pibit). */
export const QUETTABITS_IN_PIBIT = 1.125899906842624e-15;
/** Number of quettabits in one exbibit (Eibit). */
export const QUETTABITS_IN_EIBIT = 1.152921504606847e-12;
/** Number of quettabits in one zebibit (Zibit). */
export const QUETTABITS_IN_ZIBIT = 1.1805916207174114e-9;
/** Number of quettabits in one yobibit (Yibit). */
export const QUETTABITS_IN_YIBIT = 0.0000012089258196146293;
/** Number of quettabits in one robibit (Ribit). */
export const QUETTABITS_IN_RIBIT = 0.0012379400392853804;
/** Number of quettabits in one quebibit (Qibit). */
export const QUETTABITS_IN_QIBIT = 1.2676506002282295;

/**
 * Data sizes expressed in quettabits.
 *
 * @example
 * ```ts
 * import { Quettabits } from "magic-numbers/data/quettabits";
 *
 * const factor = Quettabits.QB; // 8
 * ```
 */
export enum Quettabits {
  /** One bit. */
  BIT = QUETTABITS_IN_BIT,
  /** One nibble. */
  NIBBLE = QUETTABITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = QUETTABITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = QUETTABITS_IN_KB,
  /** One megabyte (MB). */
  MB = QUETTABITS_IN_MB,
  /** One gigabyte (GB). */
  GB = QUETTABITS_IN_GB,
  /** One terabyte (TB). */
  TB = QUETTABITS_IN_TB,
  /** One petabyte (PB). */
  PB = QUETTABITS_IN_PB,
  /** One exabyte (EB). */
  EB = QUETTABITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = QUETTABITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = QUETTABITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = QUETTABITS_IN_RB,
  /** One quettabyte (QB). */
  QB = QUETTABITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = QUETTABITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = QUETTABITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = QUETTABITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = QUETTABITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = QUETTABITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = QUETTABITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = QUETTABITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = QUETTABITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = QUETTABITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = QUETTABITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = QUETTABITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = QUETTABITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = QUETTABITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = QUETTABITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = QUETTABITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = QUETTABITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = QUETTABITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = QUETTABITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = QUETTABITS_IN_RBIT,
  /** One kibibit (Kibit). */
  KIBIT = QUETTABITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = QUETTABITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = QUETTABITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = QUETTABITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = QUETTABITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = QUETTABITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = QUETTABITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = QUETTABITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = QUETTABITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = QUETTABITS_IN_QIBIT,
}
