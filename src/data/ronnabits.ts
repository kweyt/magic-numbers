/** Number of ronnabits in one bit. */
export const RONNABITS_IN_BIT = 1e-27;
/** Number of ronnabits in one nibble. */
export const RONNABITS_IN_NIBBLE = 4e-27;
/** Number of ronnabits in one byte (B). */
export const RONNABITS_IN_BYTE = 8e-27;
/** Number of ronnabits in one kilobyte (kB). */
export const RONNABITS_IN_KB = 8e-24;
/** Number of ronnabits in one megabyte (MB). */
export const RONNABITS_IN_MB = 8e-21;
/** Number of ronnabits in one gigabyte (GB). */
export const RONNABITS_IN_GB = 8e-18;
/** Number of ronnabits in one terabyte (TB). */
export const RONNABITS_IN_TB = 8e-15;
/** Number of ronnabits in one petabyte (PB). */
export const RONNABITS_IN_PB = 8e-12;
/** Number of ronnabits in one exabyte (EB). */
export const RONNABITS_IN_EB = 8e-9;
/** Number of ronnabits in one zettabyte (ZB). */
export const RONNABITS_IN_ZB = 0.000008;
/** Number of ronnabits in one yottabyte (YB). */
export const RONNABITS_IN_YB = 0.008;
/** Number of ronnabits in one ronnabyte (RB). */
export const RONNABITS_IN_RB = 8;
/** Number of ronnabits in one quettabyte (QB). */
export const RONNABITS_IN_QB = 8000;
/** Number of ronnabits in one kibibyte (KiB). */
export const RONNABITS_IN_KIB = 8.192e-24;
/** Number of ronnabits in one mebibyte (MiB). */
export const RONNABITS_IN_MIB = 8.388608e-21;
/** Number of ronnabits in one gibibyte (GiB). */
export const RONNABITS_IN_GIB = 8.589934592e-18;
/** Number of ronnabits in one tebibyte (TiB). */
export const RONNABITS_IN_TIB = 8.796093022208e-15;
/** Number of ronnabits in one pebibyte (PiB). */
export const RONNABITS_IN_PIB = 9.007199254740992e-12;
/** Number of ronnabits in one exbibyte (EiB). */
export const RONNABITS_IN_EIB = 9.223372036854776e-9;
/** Number of ronnabits in one zebibyte (ZiB). */
export const RONNABITS_IN_ZIB = 0.00000944473296573929;
/** Number of ronnabits in one yobibyte (YiB). */
export const RONNABITS_IN_YIB = 0.009671406556917034;
/** Number of ronnabits in one robibyte (RiB). */
export const RONNABITS_IN_RIB = 9.903520314283043;
/** Number of ronnabits in one quebibyte (QiB). */
export const RONNABITS_IN_QIB = 10_141.204801825836;
/** Number of ronnabits in one kilobit (kbit). */
export const RONNABITS_IN_KBIT = 1e-24;
/** Number of ronnabits in one megabit (Mbit). */
export const RONNABITS_IN_MBIT = 1e-21;
/** Number of ronnabits in one gigabit (Gbit). */
export const RONNABITS_IN_GBIT = 1e-18;
/** Number of ronnabits in one terabit (Tbit). */
export const RONNABITS_IN_TBIT = 1e-15;
/** Number of ronnabits in one petabit (Pbit). */
export const RONNABITS_IN_PBIT = 1e-12;
/** Number of ronnabits in one exabit (Ebit). */
export const RONNABITS_IN_EBIT = 1e-9;
/** Number of ronnabits in one zettabit (Zbit). */
export const RONNABITS_IN_ZBIT = 0.000001;
/** Number of ronnabits in one yottabit (Ybit). */
export const RONNABITS_IN_YBIT = 0.001;
/** Number of ronnabits in one quettabit (Qbit). */
export const RONNABITS_IN_QBIT = 1000;
/** Number of ronnabits in one kibibit (Kibit). */
export const RONNABITS_IN_KIBIT = 1.024e-24;
/** Number of ronnabits in one mebibit (Mibit). */
export const RONNABITS_IN_MIBIT = 1.048576e-21;
/** Number of ronnabits in one gibibit (Gibit). */
export const RONNABITS_IN_GIBIT = 1.073741824e-18;
/** Number of ronnabits in one tebibit (Tibit). */
export const RONNABITS_IN_TIBIT = 1.099511627776e-15;
/** Number of ronnabits in one pebibit (Pibit). */
export const RONNABITS_IN_PIBIT = 1.125899906842624e-12;
/** Number of ronnabits in one exbibit (Eibit). */
export const RONNABITS_IN_EIBIT = 1.152921504606847e-9;
/** Number of ronnabits in one zebibit (Zibit). */
export const RONNABITS_IN_ZIBIT = 0.0000011805916207174113;
/** Number of ronnabits in one yobibit (Yibit). */
export const RONNABITS_IN_YIBIT = 0.0012089258196146292;
/** Number of ronnabits in one robibit (Ribit). */
export const RONNABITS_IN_RIBIT = 1.2379400392853803;
/** Number of ronnabits in one quebibit (Qibit). */
export const RONNABITS_IN_QIBIT = 1267.6506002282295;

/**
 * Data sizes expressed in ronnabits.
 *
 * @example
 * ```ts
 * import { Ronnabits } from "magic-numbers/data/ronnabits";
 *
 * const factor = Ronnabits.RB; // 8
 * ```
 */
export enum Ronnabits {
  /** One bit. */
  BIT = RONNABITS_IN_BIT,
  /** One nibble. */
  NIBBLE = RONNABITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = RONNABITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = RONNABITS_IN_KB,
  /** One megabyte (MB). */
  MB = RONNABITS_IN_MB,
  /** One gigabyte (GB). */
  GB = RONNABITS_IN_GB,
  /** One terabyte (TB). */
  TB = RONNABITS_IN_TB,
  /** One petabyte (PB). */
  PB = RONNABITS_IN_PB,
  /** One exabyte (EB). */
  EB = RONNABITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = RONNABITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = RONNABITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = RONNABITS_IN_RB,
  /** One quettabyte (QB). */
  QB = RONNABITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = RONNABITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = RONNABITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = RONNABITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = RONNABITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = RONNABITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = RONNABITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = RONNABITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = RONNABITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = RONNABITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = RONNABITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = RONNABITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = RONNABITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = RONNABITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = RONNABITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = RONNABITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = RONNABITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = RONNABITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = RONNABITS_IN_YBIT,
  /** One quettabit (Qbit). */
  QBIT = RONNABITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = RONNABITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = RONNABITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = RONNABITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = RONNABITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = RONNABITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = RONNABITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = RONNABITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = RONNABITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = RONNABITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = RONNABITS_IN_QIBIT,
}
