/** Number of megabits in one bit. */
export const MEGABITS_IN_BIT = 0.000001;
/** Number of megabits in one nibble. */
export const MEGABITS_IN_NIBBLE = 0.000004;
/** Number of megabits in one byte (B). */
export const MEGABITS_IN_BYTE = 0.000008;
/** Number of megabits in one kilobyte (kB). */
export const MEGABITS_IN_KB = 0.008;
/** Number of megabits in one megabyte (MB). */
export const MEGABITS_IN_MB = 8;
/** Number of megabits in one gigabyte (GB). */
export const MEGABITS_IN_GB = 8000;
/** Number of megabits in one terabyte (TB). */
export const MEGABITS_IN_TB = 8_000_000;
/** Number of megabits in one petabyte (PB). */
export const MEGABITS_IN_PB = 8_000_000_000;
/** Number of megabits in one exabyte (EB). */
export const MEGABITS_IN_EB = 8_000_000_000_000;
/** Number of megabits in one zettabyte (ZB). */
export const MEGABITS_IN_ZB = 8_000_000_000_000_000;
/** Number of megabits in one yottabyte (YB). */
export const MEGABITS_IN_YB = 8e18;
/** Number of megabits in one ronnabyte (RB). */
export const MEGABITS_IN_RB = 8e21;
/** Number of megabits in one quettabyte (QB). */
export const MEGABITS_IN_QB = 8e24;
/** Number of megabits in one kibibyte (KiB). */
export const MEGABITS_IN_KIB = 0.008192;
/** Number of megabits in one mebibyte (MiB). */
export const MEGABITS_IN_MIB = 8.388608;
/** Number of megabits in one gibibyte (GiB). */
export const MEGABITS_IN_GIB = 8589.934592;
/** Number of megabits in one tebibyte (TiB). */
export const MEGABITS_IN_TIB = 8_796_093.022208;
/** Number of megabits in one pebibyte (PiB). */
export const MEGABITS_IN_PIB = 9_007_199_254.740992;
/** Number of megabits in one exbibyte (EiB). */
export const MEGABITS_IN_EIB = 9_223_372_036_854.775;
/** Number of megabits in one zebibyte (ZiB). */
export const MEGABITS_IN_ZIB = 9.44473296573929e15;
/** Number of megabits in one yobibyte (YiB). */
export const MEGABITS_IN_YIB = 9.671406556917033e18;
/** Number of megabits in one robibyte (RiB). */
export const MEGABITS_IN_RIB = 9.903520314283042e21;
/** Number of megabits in one quebibyte (QiB). */
export const MEGABITS_IN_QIB = 1.0141204801825835e25;
/** Number of megabits in one kilobit (kbit). */
export const MEGABITS_IN_KBIT = 0.001;
/** Number of megabits in one gigabit (Gbit). */
export const MEGABITS_IN_GBIT = 1000;
/** Number of megabits in one terabit (Tbit). */
export const MEGABITS_IN_TBIT = 1_000_000;
/** Number of megabits in one petabit (Pbit). */
export const MEGABITS_IN_PBIT = 1_000_000_000;
/** Number of megabits in one exabit (Ebit). */
export const MEGABITS_IN_EBIT = 1_000_000_000_000;
/** Number of megabits in one zettabit (Zbit). */
export const MEGABITS_IN_ZBIT = 1_000_000_000_000_000;
/** Number of megabits in one yottabit (Ybit). */
export const MEGABITS_IN_YBIT = 1e18;
/** Number of megabits in one ronnabit (Rbit). */
export const MEGABITS_IN_RBIT = 1e21;
/** Number of megabits in one quettabit (Qbit). */
export const MEGABITS_IN_QBIT = 1e24;
/** Number of megabits in one kibibit (Kibit). */
export const MEGABITS_IN_KIBIT = 0.001024;
/** Number of megabits in one mebibit (Mibit). */
export const MEGABITS_IN_MIBIT = 1.048576;
/** Number of megabits in one gibibit (Gibit). */
export const MEGABITS_IN_GIBIT = 1073.741824;
/** Number of megabits in one tebibit (Tibit). */
export const MEGABITS_IN_TIBIT = 1_099_511.627776;
/** Number of megabits in one pebibit (Pibit). */
export const MEGABITS_IN_PIBIT = 1_125_899_906.842624;
/** Number of megabits in one exbibit (Eibit). */
export const MEGABITS_IN_EIBIT = 1_152_921_504_606.847;
/** Number of megabits in one zebibit (Zibit). */
export const MEGABITS_IN_ZIBIT = 1_180_591_620_717_411.25;
/** Number of megabits in one yobibit (Yibit). */
export const MEGABITS_IN_YIBIT = 1.208925819614629e18;
/** Number of megabits in one robibit (Ribit). */
export const MEGABITS_IN_RIBIT = 1.2379400392853802e21;
/** Number of megabits in one quebibit (Qibit). */
export const MEGABITS_IN_QIBIT = 1.2676506002282293e24;

/**
 * Data sizes expressed in megabits.
 *
 * @example
 * ```ts
 * import { Megabits } from "magic-numbers/data/megabits";
 *
 * const factor = Megabits.MB; // 8
 * ```
 */
export enum Megabits {
  /** One bit. */
  BIT = MEGABITS_IN_BIT,
  /** One nibble. */
  NIBBLE = MEGABITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = MEGABITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = MEGABITS_IN_KB,
  /** One megabyte (MB). */
  MB = MEGABITS_IN_MB,
  /** One gigabyte (GB). */
  GB = MEGABITS_IN_GB,
  /** One terabyte (TB). */
  TB = MEGABITS_IN_TB,
  /** One petabyte (PB). */
  PB = MEGABITS_IN_PB,
  /** One exabyte (EB). */
  EB = MEGABITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = MEGABITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = MEGABITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = MEGABITS_IN_RB,
  /** One quettabyte (QB). */
  QB = MEGABITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = MEGABITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = MEGABITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = MEGABITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = MEGABITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = MEGABITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = MEGABITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = MEGABITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = MEGABITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = MEGABITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = MEGABITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = MEGABITS_IN_KBIT,
  /** One gigabit (Gbit). */
  GBIT = MEGABITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = MEGABITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = MEGABITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = MEGABITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = MEGABITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = MEGABITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = MEGABITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = MEGABITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = MEGABITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = MEGABITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = MEGABITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = MEGABITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = MEGABITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = MEGABITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = MEGABITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = MEGABITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = MEGABITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = MEGABITS_IN_QIBIT,
}
