/** Number of exabytes in one bit. */
export const EXABYTES_IN_BIT = 1.25e-19;
/** Number of exabytes in one nibble. */
export const EXABYTES_IN_NIBBLE = 5e-19;
/** Number of exabytes in one byte (B). */
export const EXABYTES_IN_BYTE = 1e-18;
/** Number of exabytes in one kilobyte (kB). */
export const EXABYTES_IN_KB = 1e-15;
/** Number of exabytes in one megabyte (MB). */
export const EXABYTES_IN_MB = 1e-12;
/** Number of exabytes in one gigabyte (GB). */
export const EXABYTES_IN_GB = 1e-9;
/** Number of exabytes in one terabyte (TB). */
export const EXABYTES_IN_TB = 0.000001;
/** Number of exabytes in one petabyte (PB). */
export const EXABYTES_IN_PB = 0.001;
/** Number of exabytes in one zettabyte (ZB). */
export const EXABYTES_IN_ZB = 1000;
/** Number of exabytes in one yottabyte (YB). */
export const EXABYTES_IN_YB = 1_000_000;
/** Number of exabytes in one ronnabyte (RB). */
export const EXABYTES_IN_RB = 1_000_000_000;
/** Number of exabytes in one quettabyte (QB). */
export const EXABYTES_IN_QB = 1_000_000_000_000;
/** Number of exabytes in one kibibyte (KiB). */
export const EXABYTES_IN_KIB = 1.024e-15;
/** Number of exabytes in one mebibyte (MiB). */
export const EXABYTES_IN_MIB = 1.048576e-12;
/** Number of exabytes in one gibibyte (GiB). */
export const EXABYTES_IN_GIB = 1.073741824e-9;
/** Number of exabytes in one tebibyte (TiB). */
export const EXABYTES_IN_TIB = 0.000001099511627776;
/** Number of exabytes in one pebibyte (PiB). */
export const EXABYTES_IN_PIB = 0.001125899906842624;
/** Number of exabytes in one exbibyte (EiB). */
export const EXABYTES_IN_EIB = 1.152921504606847;
/** Number of exabytes in one zebibyte (ZiB). */
export const EXABYTES_IN_ZIB = 1180.5916207174114;
/** Number of exabytes in one yobibyte (YiB). */
export const EXABYTES_IN_YIB = 1_208_925.8196146293;
/** Number of exabytes in one robibyte (RiB). */
export const EXABYTES_IN_RIB = 1_237_940_039.2853804;
/** Number of exabytes in one quebibyte (QiB). */
export const EXABYTES_IN_QIB = 1_267_650_600_228.2295;
/** Number of exabytes in one kilobit (kbit). */
export const EXABYTES_IN_KBIT = 1.25e-16;
/** Number of exabytes in one megabit (Mbit). */
export const EXABYTES_IN_MBIT = 1.25e-13;
/** Number of exabytes in one gigabit (Gbit). */
export const EXABYTES_IN_GBIT = 1.25e-10;
/** Number of exabytes in one terabit (Tbit). */
export const EXABYTES_IN_TBIT = 1.25e-7;
/** Number of exabytes in one petabit (Pbit). */
export const EXABYTES_IN_PBIT = 0.000125;
/** Number of exabytes in one exabit (Ebit). */
export const EXABYTES_IN_EBIT = 0.125;
/** Number of exabytes in one zettabit (Zbit). */
export const EXABYTES_IN_ZBIT = 125;
/** Number of exabytes in one yottabit (Ybit). */
export const EXABYTES_IN_YBIT = 125_000;
/** Number of exabytes in one ronnabit (Rbit). */
export const EXABYTES_IN_RBIT = 125_000_000;
/** Number of exabytes in one quettabit (Qbit). */
export const EXABYTES_IN_QBIT = 125_000_000_000;
/** Number of exabytes in one kibibit (Kibit). */
export const EXABYTES_IN_KIBIT = 1.28e-16;
/** Number of exabytes in one mebibit (Mibit). */
export const EXABYTES_IN_MIBIT = 1.31072e-13;
/** Number of exabytes in one gibibit (Gibit). */
export const EXABYTES_IN_GIBIT = 1.34217728e-10;
/** Number of exabytes in one tebibit (Tibit). */
export const EXABYTES_IN_TIBIT = 1.37438953472e-7;
/** Number of exabytes in one pebibit (Pibit). */
export const EXABYTES_IN_PIBIT = 0.000140737488355328;
/** Number of exabytes in one exbibit (Eibit). */
export const EXABYTES_IN_EIBIT = 0.14411518807585588;
/** Number of exabytes in one zebibit (Zibit). */
export const EXABYTES_IN_ZIBIT = 147.57395258967642;
/** Number of exabytes in one yobibit (Yibit). */
export const EXABYTES_IN_YIBIT = 151_115.72745182866;
/** Number of exabytes in one robibit (Ribit). */
export const EXABYTES_IN_RIBIT = 154_742_504.91067255;
/** Number of exabytes in one quebibit (Qibit). */
export const EXABYTES_IN_QIBIT = 158_456_325_028.5287;

/**
 * Data sizes expressed in exabytes.
 *
 * @example
 * ```ts
 * import { Exabytes } from "magic-numbers/data/exabytes";
 *
 * const factor = Exabytes.ZB; // 1000
 * ```
 */
export enum Exabytes {
  /** One bit. */
  BIT = EXABYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = EXABYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = EXABYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = EXABYTES_IN_KB,
  /** One megabyte (MB). */
  MB = EXABYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = EXABYTES_IN_GB,
  /** One terabyte (TB). */
  TB = EXABYTES_IN_TB,
  /** One petabyte (PB). */
  PB = EXABYTES_IN_PB,
  /** One zettabyte (ZB). */
  ZB = EXABYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = EXABYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = EXABYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = EXABYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = EXABYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = EXABYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = EXABYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = EXABYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = EXABYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = EXABYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = EXABYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = EXABYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = EXABYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = EXABYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = EXABYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = EXABYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = EXABYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = EXABYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = EXABYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = EXABYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = EXABYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = EXABYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = EXABYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = EXABYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = EXABYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = EXABYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = EXABYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = EXABYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = EXABYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = EXABYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = EXABYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = EXABYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = EXABYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = EXABYTES_IN_QIBIT,
}
