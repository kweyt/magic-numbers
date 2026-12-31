/** Number of gigabits in one bit. */
export const GIGABITS_IN_BIT = 1e-9;
/** Number of gigabits in one nibble. */
export const GIGABITS_IN_NIBBLE = 4e-9;
/** Number of gigabits in one byte (B). */
export const GIGABITS_IN_BYTE = 8e-9;
/** Number of gigabits in one kilobyte (kB). */
export const GIGABITS_IN_KB = 0.000008;
/** Number of gigabits in one megabyte (MB). */
export const GIGABITS_IN_MB = 0.008;
/** Number of gigabits in one gigabyte (GB). */
export const GIGABITS_IN_GB = 8;
/** Number of gigabits in one terabyte (TB). */
export const GIGABITS_IN_TB = 8000;
/** Number of gigabits in one petabyte (PB). */
export const GIGABITS_IN_PB = 8_000_000;
/** Number of gigabits in one exabyte (EB). */
export const GIGABITS_IN_EB = 8_000_000_000;
/** Number of gigabits in one zettabyte (ZB). */
export const GIGABITS_IN_ZB = 8_000_000_000_000;
/** Number of gigabits in one yottabyte (YB). */
export const GIGABITS_IN_YB = 8_000_000_000_000_000;
/** Number of gigabits in one ronnabyte (RB). */
export const GIGABITS_IN_RB = 8e18;
/** Number of gigabits in one quettabyte (QB). */
export const GIGABITS_IN_QB = 8e21;
/** Number of gigabits in one kibibyte (KiB). */
export const GIGABITS_IN_KIB = 0.000008192;
/** Number of gigabits in one mebibyte (MiB). */
export const GIGABITS_IN_MIB = 0.008388608;
/** Number of gigabits in one gibibyte (GiB). */
export const GIGABITS_IN_GIB = 8.589934592;
/** Number of gigabits in one tebibyte (TiB). */
export const GIGABITS_IN_TIB = 8796.093022208;
/** Number of gigabits in one pebibyte (PiB). */
export const GIGABITS_IN_PIB = 9_007_199.254740993;
/** Number of gigabits in one exbibyte (EiB). */
export const GIGABITS_IN_EIB = 9_223_372_036.854776;
/** Number of gigabits in one zebibyte (ZiB). */
export const GIGABITS_IN_ZIB = 9_444_732_965_739.291;
/** Number of gigabits in one yobibyte (YiB). */
export const GIGABITS_IN_YIB = 9.671406556917034e15;
/** Number of gigabits in one robibyte (RiB). */
export const GIGABITS_IN_RIB = 9.903520314283043e18;
/** Number of gigabits in one quebibyte (QiB). */
export const GIGABITS_IN_QIB = 1.0141204801825836e22;
/** Number of gigabits in one kilobit (kbit). */
export const GIGABITS_IN_KBIT = 0.000001;
/** Number of gigabits in one megabit (Mbit). */
export const GIGABITS_IN_MBIT = 0.001;
/** Number of gigabits in one terabit (Tbit). */
export const GIGABITS_IN_TBIT = 1000;
/** Number of gigabits in one petabit (Pbit). */
export const GIGABITS_IN_PBIT = 1_000_000;
/** Number of gigabits in one exabit (Ebit). */
export const GIGABITS_IN_EBIT = 1_000_000_000;
/** Number of gigabits in one zettabit (Zbit). */
export const GIGABITS_IN_ZBIT = 1_000_000_000_000;
/** Number of gigabits in one yottabit (Ybit). */
export const GIGABITS_IN_YBIT = 1_000_000_000_000_000;
/** Number of gigabits in one ronnabit (Rbit). */
export const GIGABITS_IN_RBIT = 1e18;
/** Number of gigabits in one quettabit (Qbit). */
export const GIGABITS_IN_QBIT = 1e21;
/** Number of gigabits in one kibibit (Kibit). */
export const GIGABITS_IN_KIBIT = 0.000001024;
/** Number of gigabits in one mebibit (Mibit). */
export const GIGABITS_IN_MIBIT = 0.001048576;
/** Number of gigabits in one gibibit (Gibit). */
export const GIGABITS_IN_GIBIT = 1.073741824;
/** Number of gigabits in one tebibit (Tibit). */
export const GIGABITS_IN_TIBIT = 1099.511627776;
/** Number of gigabits in one pebibit (Pibit). */
export const GIGABITS_IN_PIBIT = 1_125_899.906842624;
/** Number of gigabits in one exbibit (Eibit). */
export const GIGABITS_IN_EIBIT = 1_152_921_504.606847;
/** Number of gigabits in one zebibit (Zibit). */
export const GIGABITS_IN_ZIBIT = 1_180_591_620_717.4114;
/** Number of gigabits in one yobibit (Yibit). */
export const GIGABITS_IN_YIBIT = 1_208_925_819_614_629.25;
/** Number of gigabits in one robibit (Ribit). */
export const GIGABITS_IN_RIBIT = 1.2379400392853804e18;
/** Number of gigabits in one quebibit (Qibit). */
export const GIGABITS_IN_QIBIT = 1.2676506002282295e21;

/**
 * Data sizes expressed in gigabits.
 *
 * @example
 * ```ts
 * import { Gigabits } from "magic-numbers/data/gigabits";
 *
 * const factor = Gigabits.GB; // 8
 * ```
 */
export enum Gigabits {
  /** One bit. */
  BIT = GIGABITS_IN_BIT,
  /** One nibble. */
  NIBBLE = GIGABITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = GIGABITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = GIGABITS_IN_KB,
  /** One megabyte (MB). */
  MB = GIGABITS_IN_MB,
  /** One gigabyte (GB). */
  GB = GIGABITS_IN_GB,
  /** One terabyte (TB). */
  TB = GIGABITS_IN_TB,
  /** One petabyte (PB). */
  PB = GIGABITS_IN_PB,
  /** One exabyte (EB). */
  EB = GIGABITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = GIGABITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = GIGABITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = GIGABITS_IN_RB,
  /** One quettabyte (QB). */
  QB = GIGABITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = GIGABITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = GIGABITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = GIGABITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = GIGABITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = GIGABITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = GIGABITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = GIGABITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = GIGABITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = GIGABITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = GIGABITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = GIGABITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = GIGABITS_IN_MBIT,
  /** One terabit (Tbit). */
  TBIT = GIGABITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = GIGABITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = GIGABITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = GIGABITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = GIGABITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = GIGABITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = GIGABITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = GIGABITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = GIGABITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = GIGABITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = GIGABITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = GIGABITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = GIGABITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = GIGABITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = GIGABITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = GIGABITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = GIGABITS_IN_QIBIT,
}
