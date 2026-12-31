/** Number of ronnabytes in one bit. */
export const RONNABYTES_IN_BIT = 1.25e-28;
/** Number of ronnabytes in one nibble. */
export const RONNABYTES_IN_NIBBLE = 5e-28;
/** Number of ronnabytes in one byte (B). */
export const RONNABYTES_IN_BYTE = 1e-27;
/** Number of ronnabytes in one kilobyte (kB). */
export const RONNABYTES_IN_KB = 1e-24;
/** Number of ronnabytes in one megabyte (MB). */
export const RONNABYTES_IN_MB = 1e-21;
/** Number of ronnabytes in one gigabyte (GB). */
export const RONNABYTES_IN_GB = 1e-18;
/** Number of ronnabytes in one terabyte (TB). */
export const RONNABYTES_IN_TB = 1e-15;
/** Number of ronnabytes in one petabyte (PB). */
export const RONNABYTES_IN_PB = 1e-12;
/** Number of ronnabytes in one exabyte (EB). */
export const RONNABYTES_IN_EB = 1e-9;
/** Number of ronnabytes in one zettabyte (ZB). */
export const RONNABYTES_IN_ZB = 0.000001;
/** Number of ronnabytes in one yottabyte (YB). */
export const RONNABYTES_IN_YB = 0.001;
/** Number of ronnabytes in one quettabyte (QB). */
export const RONNABYTES_IN_QB = 1000;
/** Number of ronnabytes in one kibibyte (KiB). */
export const RONNABYTES_IN_KIB = 1.024e-24;
/** Number of ronnabytes in one mebibyte (MiB). */
export const RONNABYTES_IN_MIB = 1.048576e-21;
/** Number of ronnabytes in one gibibyte (GiB). */
export const RONNABYTES_IN_GIB = 1.073741824e-18;
/** Number of ronnabytes in one tebibyte (TiB). */
export const RONNABYTES_IN_TIB = 1.099511627776e-15;
/** Number of ronnabytes in one pebibyte (PiB). */
export const RONNABYTES_IN_PIB = 1.125899906842624e-12;
/** Number of ronnabytes in one exbibyte (EiB). */
export const RONNABYTES_IN_EIB = 1.152921504606847e-9;
/** Number of ronnabytes in one zebibyte (ZiB). */
export const RONNABYTES_IN_ZIB = 0.0000011805916207174113;
/** Number of ronnabytes in one yobibyte (YiB). */
export const RONNABYTES_IN_YIB = 0.0012089258196146292;
/** Number of ronnabytes in one robibyte (RiB). */
export const RONNABYTES_IN_RIB = 1.2379400392853803;
/** Number of ronnabytes in one quebibyte (QiB). */
export const RONNABYTES_IN_QIB = 1267.6506002282295;
/** Number of ronnabytes in one kilobit (kbit). */
export const RONNABYTES_IN_KBIT = 1.25e-25;
/** Number of ronnabytes in one megabit (Mbit). */
export const RONNABYTES_IN_MBIT = 1.25e-22;
/** Number of ronnabytes in one gigabit (Gbit). */
export const RONNABYTES_IN_GBIT = 1.25e-19;
/** Number of ronnabytes in one terabit (Tbit). */
export const RONNABYTES_IN_TBIT = 1.25e-16;
/** Number of ronnabytes in one petabit (Pbit). */
export const RONNABYTES_IN_PBIT = 1.25e-13;
/** Number of ronnabytes in one exabit (Ebit). */
export const RONNABYTES_IN_EBIT = 1.25e-10;
/** Number of ronnabytes in one zettabit (Zbit). */
export const RONNABYTES_IN_ZBIT = 1.25e-7;
/** Number of ronnabytes in one yottabit (Ybit). */
export const RONNABYTES_IN_YBIT = 0.000125;
/** Number of ronnabytes in one ronnabit (Rbit). */
export const RONNABYTES_IN_RBIT = 0.125;
/** Number of ronnabytes in one quettabit (Qbit). */
export const RONNABYTES_IN_QBIT = 125;
/** Number of ronnabytes in one kibibit (Kibit). */
export const RONNABYTES_IN_KIBIT = 1.28e-25;
/** Number of ronnabytes in one mebibit (Mibit). */
export const RONNABYTES_IN_MIBIT = 1.31072e-22;
/** Number of ronnabytes in one gibibit (Gibit). */
export const RONNABYTES_IN_GIBIT = 1.34217728e-19;
/** Number of ronnabytes in one tebibit (Tibit). */
export const RONNABYTES_IN_TIBIT = 1.37438953472e-16;
/** Number of ronnabytes in one pebibit (Pibit). */
export const RONNABYTES_IN_PIBIT = 1.40737488355328e-13;
/** Number of ronnabytes in one exbibit (Eibit). */
export const RONNABYTES_IN_EIBIT = 1.4411518807585588e-10;
/** Number of ronnabytes in one zebibit (Zibit). */
export const RONNABYTES_IN_ZIBIT = 1.4757395258967642e-7;
/** Number of ronnabytes in one yobibit (Yibit). */
export const RONNABYTES_IN_YIBIT = 0.00015111572745182865;
/** Number of ronnabytes in one robibit (Ribit). */
export const RONNABYTES_IN_RIBIT = 0.15474250491067254;
/** Number of ronnabytes in one quebibit (Qibit). */
export const RONNABYTES_IN_QIBIT = 158.45632502852868;

/**
 * Data sizes expressed in ronnabytes.
 *
 * @example
 * ```ts
 * import { Ronnabytes } from "magic-numbers/data/ronnabytes";
 *
 * const factor = Ronnabytes.QB; // 1000
 * ```
 */
export enum Ronnabytes {
  /** One bit. */
  BIT = RONNABYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = RONNABYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = RONNABYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = RONNABYTES_IN_KB,
  /** One megabyte (MB). */
  MB = RONNABYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = RONNABYTES_IN_GB,
  /** One terabyte (TB). */
  TB = RONNABYTES_IN_TB,
  /** One petabyte (PB). */
  PB = RONNABYTES_IN_PB,
  /** One exabyte (EB). */
  EB = RONNABYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = RONNABYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = RONNABYTES_IN_YB,
  /** One quettabyte (QB). */
  QB = RONNABYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = RONNABYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = RONNABYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = RONNABYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = RONNABYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = RONNABYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = RONNABYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = RONNABYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = RONNABYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = RONNABYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = RONNABYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = RONNABYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = RONNABYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = RONNABYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = RONNABYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = RONNABYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = RONNABYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = RONNABYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = RONNABYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = RONNABYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = RONNABYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = RONNABYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = RONNABYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = RONNABYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = RONNABYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = RONNABYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = RONNABYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = RONNABYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = RONNABYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = RONNABYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = RONNABYTES_IN_QIBIT,
}
