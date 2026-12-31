/** Number of gigabytes in one bit. */
export const GIGABYTES_IN_BIT = 1.25e-10;
/** Number of gigabytes in one nibble. */
export const GIGABYTES_IN_NIBBLE = 5e-10;
/** Number of gigabytes in one byte (B). */
export const GIGABYTES_IN_BYTE = 1e-9;
/** Number of gigabytes in one kilobyte (kB). */
export const GIGABYTES_IN_KB = 0.000001;
/** Number of gigabytes in one megabyte (MB). */
export const GIGABYTES_IN_MB = 0.001;
/** Number of gigabytes in one terabyte (TB). */
export const GIGABYTES_IN_TB = 1000;
/** Number of gigabytes in one petabyte (PB). */
export const GIGABYTES_IN_PB = 1_000_000;
/** Number of gigabytes in one exabyte (EB). */
export const GIGABYTES_IN_EB = 1_000_000_000;
/** Number of gigabytes in one zettabyte (ZB). */
export const GIGABYTES_IN_ZB = 1_000_000_000_000;
/** Number of gigabytes in one yottabyte (YB). */
export const GIGABYTES_IN_YB = 1_000_000_000_000_000;
/** Number of gigabytes in one ronnabyte (RB). */
export const GIGABYTES_IN_RB = 1e18;
/** Number of gigabytes in one quettabyte (QB). */
export const GIGABYTES_IN_QB = 1e21;
/** Number of gigabytes in one kibibyte (KiB). */
export const GIGABYTES_IN_KIB = 0.000001024;
/** Number of gigabytes in one mebibyte (MiB). */
export const GIGABYTES_IN_MIB = 0.001048576;
/** Number of gigabytes in one gibibyte (GiB). */
export const GIGABYTES_IN_GIB = 1.073741824;
/** Number of gigabytes in one tebibyte (TiB). */
export const GIGABYTES_IN_TIB = 1099.511627776;
/** Number of gigabytes in one pebibyte (PiB). */
export const GIGABYTES_IN_PIB = 1_125_899.906842624;
/** Number of gigabytes in one exbibyte (EiB). */
export const GIGABYTES_IN_EIB = 1_152_921_504.606847;
/** Number of gigabytes in one zebibyte (ZiB). */
export const GIGABYTES_IN_ZIB = 1_180_591_620_717.4114;
/** Number of gigabytes in one yobibyte (YiB). */
export const GIGABYTES_IN_YIB = 1_208_925_819_614_629.25;
/** Number of gigabytes in one robibyte (RiB). */
export const GIGABYTES_IN_RIB = 1.2379400392853804e18;
/** Number of gigabytes in one quebibyte (QiB). */
export const GIGABYTES_IN_QIB = 1.2676506002282295e21;
/** Number of gigabytes in one kilobit (kbit). */
export const GIGABYTES_IN_KBIT = 1.25e-7;
/** Number of gigabytes in one megabit (Mbit). */
export const GIGABYTES_IN_MBIT = 0.000125;
/** Number of gigabytes in one gigabit (Gbit). */
export const GIGABYTES_IN_GBIT = 0.125;
/** Number of gigabytes in one terabit (Tbit). */
export const GIGABYTES_IN_TBIT = 125;
/** Number of gigabytes in one petabit (Pbit). */
export const GIGABYTES_IN_PBIT = 125_000;
/** Number of gigabytes in one exabit (Ebit). */
export const GIGABYTES_IN_EBIT = 125_000_000;
/** Number of gigabytes in one zettabit (Zbit). */
export const GIGABYTES_IN_ZBIT = 125_000_000_000;
/** Number of gigabytes in one yottabit (Ybit). */
export const GIGABYTES_IN_YBIT = 125_000_000_000_000;
/** Number of gigabytes in one ronnabit (Rbit). */
export const GIGABYTES_IN_RBIT = 1.25e17;
/** Number of gigabytes in one quettabit (Qbit). */
export const GIGABYTES_IN_QBIT = 1.25e20;
/** Number of gigabytes in one kibibit (Kibit). */
export const GIGABYTES_IN_KIBIT = 1.28e-7;
/** Number of gigabytes in one mebibit (Mibit). */
export const GIGABYTES_IN_MIBIT = 0.000131072;
/** Number of gigabytes in one gibibit (Gibit). */
export const GIGABYTES_IN_GIBIT = 0.134217728;
/** Number of gigabytes in one tebibit (Tibit). */
export const GIGABYTES_IN_TIBIT = 137.438953472;
/** Number of gigabytes in one pebibit (Pibit). */
export const GIGABYTES_IN_PIBIT = 140_737.488355328;
/** Number of gigabytes in one exbibit (Eibit). */
export const GIGABYTES_IN_EIBIT = 144_115_188.07585588;
/** Number of gigabytes in one zebibit (Zibit). */
export const GIGABYTES_IN_ZIBIT = 147_573_952_589.67642;
/** Number of gigabytes in one yobibit (Yibit). */
export const GIGABYTES_IN_YIBIT = 151_115_727_451_828.66;
/** Number of gigabytes in one robibit (Ribit). */
export const GIGABYTES_IN_RIBIT = 1.5474250491067254e17;
/** Number of gigabytes in one quebibit (Qibit). */
export const GIGABYTES_IN_QIBIT = 1.584563250285287e20;

/**
 * Data sizes expressed in gigabytes.
 *
 * @example
 * ```ts
 * import { Gigabytes } from "magic-numbers/data/gigabytes";
 *
 * const factor = Gigabytes.TB; // 1000
 * ```
 */
export enum Gigabytes {
  /** One bit. */
  BIT = GIGABYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = GIGABYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = GIGABYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = GIGABYTES_IN_KB,
  /** One megabyte (MB). */
  MB = GIGABYTES_IN_MB,
  /** One terabyte (TB). */
  TB = GIGABYTES_IN_TB,
  /** One petabyte (PB). */
  PB = GIGABYTES_IN_PB,
  /** One exabyte (EB). */
  EB = GIGABYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = GIGABYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = GIGABYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = GIGABYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = GIGABYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = GIGABYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = GIGABYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = GIGABYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = GIGABYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = GIGABYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = GIGABYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = GIGABYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = GIGABYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = GIGABYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = GIGABYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = GIGABYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = GIGABYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = GIGABYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = GIGABYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = GIGABYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = GIGABYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = GIGABYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = GIGABYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = GIGABYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = GIGABYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = GIGABYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = GIGABYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = GIGABYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = GIGABYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = GIGABYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = GIGABYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = GIGABYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = GIGABYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = GIGABYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = GIGABYTES_IN_QIBIT,
}
