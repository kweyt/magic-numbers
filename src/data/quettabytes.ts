/** Number of quettabytes in one bit. */
export const QUETTABYTES_IN_BIT = 1.25e-31;
/** Number of quettabytes in one nibble. */
export const QUETTABYTES_IN_NIBBLE = 5e-31;
/** Number of quettabytes in one byte (B). */
export const QUETTABYTES_IN_BYTE = 1e-30;
/** Number of quettabytes in one kilobyte (kB). */
export const QUETTABYTES_IN_KB = 1e-27;
/** Number of quettabytes in one megabyte (MB). */
export const QUETTABYTES_IN_MB = 1e-24;
/** Number of quettabytes in one gigabyte (GB). */
export const QUETTABYTES_IN_GB = 1e-21;
/** Number of quettabytes in one terabyte (TB). */
export const QUETTABYTES_IN_TB = 1e-18;
/** Number of quettabytes in one petabyte (PB). */
export const QUETTABYTES_IN_PB = 1e-15;
/** Number of quettabytes in one exabyte (EB). */
export const QUETTABYTES_IN_EB = 1e-12;
/** Number of quettabytes in one zettabyte (ZB). */
export const QUETTABYTES_IN_ZB = 1e-9;
/** Number of quettabytes in one yottabyte (YB). */
export const QUETTABYTES_IN_YB = 0.000001;
/** Number of quettabytes in one ronnabyte (RB). */
export const QUETTABYTES_IN_RB = 0.001;
/** Number of quettabytes in one kibibyte (KiB). */
export const QUETTABYTES_IN_KIB = 1.024e-27;
/** Number of quettabytes in one mebibyte (MiB). */
export const QUETTABYTES_IN_MIB = 1.048576e-24;
/** Number of quettabytes in one gibibyte (GiB). */
export const QUETTABYTES_IN_GIB = 1.073741824e-21;
/** Number of quettabytes in one tebibyte (TiB). */
export const QUETTABYTES_IN_TIB = 1.099511627776e-18;
/** Number of quettabytes in one pebibyte (PiB). */
export const QUETTABYTES_IN_PIB = 1.125899906842624e-15;
/** Number of quettabytes in one exbibyte (EiB). */
export const QUETTABYTES_IN_EIB = 1.152921504606847e-12;
/** Number of quettabytes in one zebibyte (ZiB). */
export const QUETTABYTES_IN_ZIB = 1.1805916207174114e-9;
/** Number of quettabytes in one yobibyte (YiB). */
export const QUETTABYTES_IN_YIB = 0.0000012089258196146293;
/** Number of quettabytes in one robibyte (RiB). */
export const QUETTABYTES_IN_RIB = 0.0012379400392853804;
/** Number of quettabytes in one quebibyte (QiB). */
export const QUETTABYTES_IN_QIB = 1.2676506002282295;
/** Number of quettabytes in one kilobit (kbit). */
export const QUETTABYTES_IN_KBIT = 1.25e-28;
/** Number of quettabytes in one megabit (Mbit). */
export const QUETTABYTES_IN_MBIT = 1.25e-25;
/** Number of quettabytes in one gigabit (Gbit). */
export const QUETTABYTES_IN_GBIT = 1.25e-22;
/** Number of quettabytes in one terabit (Tbit). */
export const QUETTABYTES_IN_TBIT = 1.25e-19;
/** Number of quettabytes in one petabit (Pbit). */
export const QUETTABYTES_IN_PBIT = 1.25e-16;
/** Number of quettabytes in one exabit (Ebit). */
export const QUETTABYTES_IN_EBIT = 1.25e-13;
/** Number of quettabytes in one zettabit (Zbit). */
export const QUETTABYTES_IN_ZBIT = 1.25e-10;
/** Number of quettabytes in one yottabit (Ybit). */
export const QUETTABYTES_IN_YBIT = 1.25e-7;
/** Number of quettabytes in one ronnabit (Rbit). */
export const QUETTABYTES_IN_RBIT = 0.000125;
/** Number of quettabytes in one quettabit (Qbit). */
export const QUETTABYTES_IN_QBIT = 0.125;
/** Number of quettabytes in one kibibit (Kibit). */
export const QUETTABYTES_IN_KIBIT = 1.28e-28;
/** Number of quettabytes in one mebibit (Mibit). */
export const QUETTABYTES_IN_MIBIT = 1.31072e-25;
/** Number of quettabytes in one gibibit (Gibit). */
export const QUETTABYTES_IN_GIBIT = 1.34217728e-22;
/** Number of quettabytes in one tebibit (Tibit). */
export const QUETTABYTES_IN_TIBIT = 1.37438953472e-19;
/** Number of quettabytes in one pebibit (Pibit). */
export const QUETTABYTES_IN_PIBIT = 1.40737488355328e-16;
/** Number of quettabytes in one exbibit (Eibit). */
export const QUETTABYTES_IN_EIBIT = 1.4411518807585588e-13;
/** Number of quettabytes in one zebibit (Zibit). */
export const QUETTABYTES_IN_ZIBIT = 1.4757395258967643e-10;
/** Number of quettabytes in one yobibit (Yibit). */
export const QUETTABYTES_IN_YIBIT = 1.5111572745182866e-7;
/** Number of quettabytes in one robibit (Ribit). */
export const QUETTABYTES_IN_RIBIT = 0.00015474250491067255;
/** Number of quettabytes in one quebibit (Qibit). */
export const QUETTABYTES_IN_QIBIT = 0.1584563250285287;

/**
 * Data sizes expressed in quettabytes.
 *
 * @example
 * ```ts
 * import { Quettabytes } from "magic-numbers/data/quettabytes";
 *
 * const factor = Quettabytes.QIB; // 1.2676506002282295
 * ```
 */
export enum Quettabytes {
  /** One bit. */
  BIT = QUETTABYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = QUETTABYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = QUETTABYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = QUETTABYTES_IN_KB,
  /** One megabyte (MB). */
  MB = QUETTABYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = QUETTABYTES_IN_GB,
  /** One terabyte (TB). */
  TB = QUETTABYTES_IN_TB,
  /** One petabyte (PB). */
  PB = QUETTABYTES_IN_PB,
  /** One exabyte (EB). */
  EB = QUETTABYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = QUETTABYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = QUETTABYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = QUETTABYTES_IN_RB,
  /** One kibibyte (KiB). */
  KIB = QUETTABYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = QUETTABYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = QUETTABYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = QUETTABYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = QUETTABYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = QUETTABYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = QUETTABYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = QUETTABYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = QUETTABYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = QUETTABYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = QUETTABYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = QUETTABYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = QUETTABYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = QUETTABYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = QUETTABYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = QUETTABYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = QUETTABYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = QUETTABYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = QUETTABYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = QUETTABYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = QUETTABYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = QUETTABYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = QUETTABYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = QUETTABYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = QUETTABYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = QUETTABYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = QUETTABYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = QUETTABYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = QUETTABYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = QUETTABYTES_IN_QIBIT,
}
