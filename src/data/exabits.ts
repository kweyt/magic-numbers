/** Number of exabits in one bit. */
export const EXABITS_IN_BIT = 1e-18;
/** Number of exabits in one nibble. */
export const EXABITS_IN_NIBBLE = 4e-18;
/** Number of exabits in one byte (B). */
export const EXABITS_IN_BYTE = 8e-18;
/** Number of exabits in one kilobyte (kB). */
export const EXABITS_IN_KB = 8e-15;
/** Number of exabits in one megabyte (MB). */
export const EXABITS_IN_MB = 8e-12;
/** Number of exabits in one gigabyte (GB). */
export const EXABITS_IN_GB = 8e-9;
/** Number of exabits in one terabyte (TB). */
export const EXABITS_IN_TB = 0.000008;
/** Number of exabits in one petabyte (PB). */
export const EXABITS_IN_PB = 0.008;
/** Number of exabits in one exabyte (EB). */
export const EXABITS_IN_EB = 8;
/** Number of exabits in one zettabyte (ZB). */
export const EXABITS_IN_ZB = 8000;
/** Number of exabits in one yottabyte (YB). */
export const EXABITS_IN_YB = 8_000_000;
/** Number of exabits in one ronnabyte (RB). */
export const EXABITS_IN_RB = 8_000_000_000;
/** Number of exabits in one quettabyte (QB). */
export const EXABITS_IN_QB = 8_000_000_000_000;
/** Number of exabits in one kibibyte (KiB). */
export const EXABITS_IN_KIB = 8.192e-15;
/** Number of exabits in one mebibyte (MiB). */
export const EXABITS_IN_MIB = 8.388608e-12;
/** Number of exabits in one gibibyte (GiB). */
export const EXABITS_IN_GIB = 8.589934592e-9;
/** Number of exabits in one tebibyte (TiB). */
export const EXABITS_IN_TIB = 0.000008796093022208;
/** Number of exabits in one pebibyte (PiB). */
export const EXABITS_IN_PIB = 0.009007199254740993;
/** Number of exabits in one exbibyte (EiB). */
export const EXABITS_IN_EIB = 9.223372036854776;
/** Number of exabits in one zebibyte (ZiB). */
export const EXABITS_IN_ZIB = 9444.732965739291;
/** Number of exabits in one yobibyte (YiB). */
export const EXABITS_IN_YIB = 9_671_406.556917034;
/** Number of exabits in one robibyte (RiB). */
export const EXABITS_IN_RIB = 9_903_520_314.283043;
/** Number of exabits in one quebibyte (QiB). */
export const EXABITS_IN_QIB = 10_141_204_801_825.836;
/** Number of exabits in one kilobit (kbit). */
export const EXABITS_IN_KBIT = 1e-15;
/** Number of exabits in one megabit (Mbit). */
export const EXABITS_IN_MBIT = 1e-12;
/** Number of exabits in one gigabit (Gbit). */
export const EXABITS_IN_GBIT = 1e-9;
/** Number of exabits in one terabit (Tbit). */
export const EXABITS_IN_TBIT = 0.000001;
/** Number of exabits in one petabit (Pbit). */
export const EXABITS_IN_PBIT = 0.001;
/** Number of exabits in one zettabit (Zbit). */
export const EXABITS_IN_ZBIT = 1000;
/** Number of exabits in one yottabit (Ybit). */
export const EXABITS_IN_YBIT = 1_000_000;
/** Number of exabits in one ronnabit (Rbit). */
export const EXABITS_IN_RBIT = 1_000_000_000;
/** Number of exabits in one quettabit (Qbit). */
export const EXABITS_IN_QBIT = 1_000_000_000_000;
/** Number of exabits in one kibibit (Kibit). */
export const EXABITS_IN_KIBIT = 1.024e-15;
/** Number of exabits in one mebibit (Mibit). */
export const EXABITS_IN_MIBIT = 1.048576e-12;
/** Number of exabits in one gibibit (Gibit). */
export const EXABITS_IN_GIBIT = 1.073741824e-9;
/** Number of exabits in one tebibit (Tibit). */
export const EXABITS_IN_TIBIT = 0.000001099511627776;
/** Number of exabits in one pebibit (Pibit). */
export const EXABITS_IN_PIBIT = 0.001125899906842624;
/** Number of exabits in one exbibit (Eibit). */
export const EXABITS_IN_EIBIT = 1.152921504606847;
/** Number of exabits in one zebibit (Zibit). */
export const EXABITS_IN_ZIBIT = 1180.5916207174114;
/** Number of exabits in one yobibit (Yibit). */
export const EXABITS_IN_YIBIT = 1_208_925.8196146293;
/** Number of exabits in one robibit (Ribit). */
export const EXABITS_IN_RIBIT = 1_237_940_039.2853804;
/** Number of exabits in one quebibit (Qibit). */
export const EXABITS_IN_QIBIT = 1_267_650_600_228.2295;

/**
 * Data sizes expressed in exabits.
 *
 * @example
 * ```ts
 * import { Exabits } from "magic-numbers/data/exabits";
 *
 * const factor = Exabits.EB; // 8
 * ```
 */
export enum Exabits {
  /** One bit. */
  BIT = EXABITS_IN_BIT,
  /** One nibble. */
  NIBBLE = EXABITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = EXABITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = EXABITS_IN_KB,
  /** One megabyte (MB). */
  MB = EXABITS_IN_MB,
  /** One gigabyte (GB). */
  GB = EXABITS_IN_GB,
  /** One terabyte (TB). */
  TB = EXABITS_IN_TB,
  /** One petabyte (PB). */
  PB = EXABITS_IN_PB,
  /** One exabyte (EB). */
  EB = EXABITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = EXABITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = EXABITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = EXABITS_IN_RB,
  /** One quettabyte (QB). */
  QB = EXABITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = EXABITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = EXABITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = EXABITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = EXABITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = EXABITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = EXABITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = EXABITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = EXABITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = EXABITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = EXABITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = EXABITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = EXABITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = EXABITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = EXABITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = EXABITS_IN_PBIT,
  /** One zettabit (Zbit). */
  ZBIT = EXABITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = EXABITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = EXABITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = EXABITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = EXABITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = EXABITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = EXABITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = EXABITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = EXABITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = EXABITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = EXABITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = EXABITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = EXABITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = EXABITS_IN_QIBIT,
}
