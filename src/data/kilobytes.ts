/** Number of kilobytes in one bit. */
export const KILOBYTES_IN_BIT = 0.000125;
/** Number of kilobytes in one nibble. */
export const KILOBYTES_IN_NIBBLE = 0.0005;
/** Number of kilobytes in one byte (B). */
export const KILOBYTES_IN_BYTE = 0.001;
/** Number of kilobytes in one megabyte (MB). */
export const KILOBYTES_IN_MB = 1000;
/** Number of kilobytes in one gigabyte (GB). */
export const KILOBYTES_IN_GB = 1_000_000;
/** Number of kilobytes in one terabyte (TB). */
export const KILOBYTES_IN_TB = 1_000_000_000;
/** Number of kilobytes in one petabyte (PB). */
export const KILOBYTES_IN_PB = 1_000_000_000_000;
/** Number of kilobytes in one exabyte (EB). */
export const KILOBYTES_IN_EB = 1_000_000_000_000_000;
/** Number of kilobytes in one zettabyte (ZB). */
export const KILOBYTES_IN_ZB = 1e18;
/** Number of kilobytes in one yottabyte (YB). */
export const KILOBYTES_IN_YB = 1e21;
/** Number of kilobytes in one ronnabyte (RB). */
export const KILOBYTES_IN_RB = 1e24;
/** Number of kilobytes in one quettabyte (QB). */
export const KILOBYTES_IN_QB = 1e27;
/** Number of kilobytes in one kibibyte (KiB). */
export const KILOBYTES_IN_KIB = 1.024;
/** Number of kilobytes in one mebibyte (MiB). */
export const KILOBYTES_IN_MIB = 1048.576;
/** Number of kilobytes in one gibibyte (GiB). */
export const KILOBYTES_IN_GIB = 1_073_741.824;
/** Number of kilobytes in one tebibyte (TiB). */
export const KILOBYTES_IN_TIB = 1_099_511_627.776;
/** Number of kilobytes in one pebibyte (PiB). */
export const KILOBYTES_IN_PIB = 1_125_899_906_842.624;
/** Number of kilobytes in one exbibyte (EiB). */
export const KILOBYTES_IN_EIB = 1_152_921_504_606_847;
/** Number of kilobytes in one zebibyte (ZiB). */
export const KILOBYTES_IN_ZIB = 1.1805916207174113e18;
/** Number of kilobytes in one yobibyte (YiB). */
export const KILOBYTES_IN_YIB = 1.2089258196146292e21;
/** Number of kilobytes in one robibyte (RiB). */
export const KILOBYTES_IN_RIB = 1.2379400392853803e24;
/** Number of kilobytes in one quebibyte (QiB). */
export const KILOBYTES_IN_QIB = 1.2676506002282294e27;
/** Number of kilobytes in one kilobit (kbit). */
export const KILOBYTES_IN_KBIT = 0.125;
/** Number of kilobytes in one megabit (Mbit). */
export const KILOBYTES_IN_MBIT = 125;
/** Number of kilobytes in one gigabit (Gbit). */
export const KILOBYTES_IN_GBIT = 125_000;
/** Number of kilobytes in one terabit (Tbit). */
export const KILOBYTES_IN_TBIT = 125_000_000;
/** Number of kilobytes in one petabit (Pbit). */
export const KILOBYTES_IN_PBIT = 125_000_000_000;
/** Number of kilobytes in one exabit (Ebit). */
export const KILOBYTES_IN_EBIT = 125_000_000_000_000;
/** Number of kilobytes in one zettabit (Zbit). */
export const KILOBYTES_IN_ZBIT = 1.25e17;
/** Number of kilobytes in one yottabit (Ybit). */
export const KILOBYTES_IN_YBIT = 1.25e20;
/** Number of kilobytes in one ronnabit (Rbit). */
export const KILOBYTES_IN_RBIT = 1.25e23;
/** Number of kilobytes in one quettabit (Qbit). */
export const KILOBYTES_IN_QBIT = 1.25e26;
/** Number of kilobytes in one kibibit (Kibit). */
export const KILOBYTES_IN_KIBIT = 0.128;
/** Number of kilobytes in one mebibit (Mibit). */
export const KILOBYTES_IN_MIBIT = 131.072;
/** Number of kilobytes in one gibibit (Gibit). */
export const KILOBYTES_IN_GIBIT = 134_217.728;
/** Number of kilobytes in one tebibit (Tibit). */
export const KILOBYTES_IN_TIBIT = 137_438_953.472;
/** Number of kilobytes in one pebibit (Pibit). */
export const KILOBYTES_IN_PIBIT = 140_737_488_355.328;
/** Number of kilobytes in one exbibit (Eibit). */
export const KILOBYTES_IN_EIBIT = 144_115_188_075_855.88;
/** Number of kilobytes in one zebibit (Zibit). */
export const KILOBYTES_IN_ZIBIT = 1.475739525896764e17;
/** Number of kilobytes in one yobibit (Yibit). */
export const KILOBYTES_IN_YIBIT = 1.5111572745182865e20;
/** Number of kilobytes in one robibit (Ribit). */
export const KILOBYTES_IN_RIBIT = 1.5474250491067254e23;
/** Number of kilobytes in one quebibit (Qibit). */
export const KILOBYTES_IN_QIBIT = 1.5845632502852868e26;

/**
 * Data sizes expressed in kilobytes.
 *
 * @example
 * ```ts
 * import { Kilobytes } from "magic-numbers/data/kilobytes";
 *
 * const factor = Kilobytes.MB; // 1000
 * ```
 */
export enum Kilobytes {
  /** One bit. */
  BIT = KILOBYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = KILOBYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = KILOBYTES_IN_BYTE,
  /** One megabyte (MB). */
  MB = KILOBYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = KILOBYTES_IN_GB,
  /** One terabyte (TB). */
  TB = KILOBYTES_IN_TB,
  /** One petabyte (PB). */
  PB = KILOBYTES_IN_PB,
  /** One exabyte (EB). */
  EB = KILOBYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = KILOBYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = KILOBYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = KILOBYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = KILOBYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = KILOBYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = KILOBYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = KILOBYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = KILOBYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = KILOBYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = KILOBYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = KILOBYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = KILOBYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = KILOBYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = KILOBYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = KILOBYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = KILOBYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = KILOBYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = KILOBYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = KILOBYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = KILOBYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = KILOBYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = KILOBYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = KILOBYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = KILOBYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = KILOBYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = KILOBYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = KILOBYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = KILOBYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = KILOBYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = KILOBYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = KILOBYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = KILOBYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = KILOBYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = KILOBYTES_IN_QIBIT,
}
