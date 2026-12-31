/** Number of kilobits in one bit. */
export const KILOBITS_IN_BIT = 0.001;
/** Number of kilobits in one nibble. */
export const KILOBITS_IN_NIBBLE = 0.004;
/** Number of kilobits in one byte (B). */
export const KILOBITS_IN_BYTE = 0.008;
/** Number of kilobits in one kilobyte (kB). */
export const KILOBITS_IN_KB = 8;
/** Number of kilobits in one megabyte (MB). */
export const KILOBITS_IN_MB = 8000;
/** Number of kilobits in one gigabyte (GB). */
export const KILOBITS_IN_GB = 8_000_000;
/** Number of kilobits in one terabyte (TB). */
export const KILOBITS_IN_TB = 8_000_000_000;
/** Number of kilobits in one petabyte (PB). */
export const KILOBITS_IN_PB = 8_000_000_000_000;
/** Number of kilobits in one exabyte (EB). */
export const KILOBITS_IN_EB = 8_000_000_000_000_000;
/** Number of kilobits in one zettabyte (ZB). */
export const KILOBITS_IN_ZB = 8e18;
/** Number of kilobits in one yottabyte (YB). */
export const KILOBITS_IN_YB = 8e21;
/** Number of kilobits in one ronnabyte (RB). */
export const KILOBITS_IN_RB = 8e24;
/** Number of kilobits in one quettabyte (QB). */
export const KILOBITS_IN_QB = 8e27;
/** Number of kilobits in one kibibyte (KiB). */
export const KILOBITS_IN_KIB = 8.192;
/** Number of kilobits in one mebibyte (MiB). */
export const KILOBITS_IN_MIB = 8388.608;
/** Number of kilobits in one gibibyte (GiB). */
export const KILOBITS_IN_GIB = 8_589_934.592;
/** Number of kilobits in one tebibyte (TiB). */
export const KILOBITS_IN_TIB = 8_796_093_022.208;
/** Number of kilobits in one pebibyte (PiB). */
export const KILOBITS_IN_PIB = 9_007_199_254_740.992;
/** Number of kilobits in one exbibyte (EiB). */
export const KILOBITS_IN_EIB = 9.223372036854776e15;
/** Number of kilobits in one zebibyte (ZiB). */
export const KILOBITS_IN_ZIB = 9.44473296573929e18;
/** Number of kilobits in one yobibyte (YiB). */
export const KILOBITS_IN_YIB = 9.671406556917034e21;
/** Number of kilobits in one robibyte (RiB). */
export const KILOBITS_IN_RIB = 9.903520314283042e24;
/** Number of kilobits in one quebibyte (QiB). */
export const KILOBITS_IN_QIB = 1.0141204801825835e28;
/** Number of kilobits in one megabit (Mbit). */
export const KILOBITS_IN_MBIT = 1000;
/** Number of kilobits in one gigabit (Gbit). */
export const KILOBITS_IN_GBIT = 1_000_000;
/** Number of kilobits in one terabit (Tbit). */
export const KILOBITS_IN_TBIT = 1_000_000_000;
/** Number of kilobits in one petabit (Pbit). */
export const KILOBITS_IN_PBIT = 1_000_000_000_000;
/** Number of kilobits in one exabit (Ebit). */
export const KILOBITS_IN_EBIT = 1_000_000_000_000_000;
/** Number of kilobits in one zettabit (Zbit). */
export const KILOBITS_IN_ZBIT = 1e18;
/** Number of kilobits in one yottabit (Ybit). */
export const KILOBITS_IN_YBIT = 1e21;
/** Number of kilobits in one ronnabit (Rbit). */
export const KILOBITS_IN_RBIT = 1e24;
/** Number of kilobits in one quettabit (Qbit). */
export const KILOBITS_IN_QBIT = 1e27;
/** Number of kilobits in one kibibit (Kibit). */
export const KILOBITS_IN_KIBIT = 1.024;
/** Number of kilobits in one mebibit (Mibit). */
export const KILOBITS_IN_MIBIT = 1048.576;
/** Number of kilobits in one gibibit (Gibit). */
export const KILOBITS_IN_GIBIT = 1_073_741.824;
/** Number of kilobits in one tebibit (Tibit). */
export const KILOBITS_IN_TIBIT = 1_099_511_627.776;
/** Number of kilobits in one pebibit (Pibit). */
export const KILOBITS_IN_PIBIT = 1_125_899_906_842.624;
/** Number of kilobits in one exbibit (Eibit). */
export const KILOBITS_IN_EIBIT = 1_152_921_504_606_847;
/** Number of kilobits in one zebibit (Zibit). */
export const KILOBITS_IN_ZIBIT = 1.1805916207174113e18;
/** Number of kilobits in one yobibit (Yibit). */
export const KILOBITS_IN_YIBIT = 1.2089258196146292e21;
/** Number of kilobits in one robibit (Ribit). */
export const KILOBITS_IN_RIBIT = 1.2379400392853803e24;
/** Number of kilobits in one quebibit (Qibit). */
export const KILOBITS_IN_QIBIT = 1.2676506002282294e27;

/**
 * Data sizes expressed in kilobits.
 *
 * @example
 * ```ts
 * import { Kilobits } from "magic-numbers/data/kilobits";
 *
 * const factor = Kilobits.KB; // 8
 * ```
 */
export enum Kilobits {
  /** One bit. */
  BIT = KILOBITS_IN_BIT,
  /** One nibble. */
  NIBBLE = KILOBITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = KILOBITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = KILOBITS_IN_KB,
  /** One megabyte (MB). */
  MB = KILOBITS_IN_MB,
  /** One gigabyte (GB). */
  GB = KILOBITS_IN_GB,
  /** One terabyte (TB). */
  TB = KILOBITS_IN_TB,
  /** One petabyte (PB). */
  PB = KILOBITS_IN_PB,
  /** One exabyte (EB). */
  EB = KILOBITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = KILOBITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = KILOBITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = KILOBITS_IN_RB,
  /** One quettabyte (QB). */
  QB = KILOBITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = KILOBITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = KILOBITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = KILOBITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = KILOBITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = KILOBITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = KILOBITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = KILOBITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = KILOBITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = KILOBITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = KILOBITS_IN_QIB,
  /** One megabit (Mbit). */
  MBIT = KILOBITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = KILOBITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = KILOBITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = KILOBITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = KILOBITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = KILOBITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = KILOBITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = KILOBITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = KILOBITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = KILOBITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = KILOBITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = KILOBITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = KILOBITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = KILOBITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = KILOBITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = KILOBITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = KILOBITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = KILOBITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = KILOBITS_IN_QIBIT,
}
