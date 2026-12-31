/** Number of petabytes in one bit. */
export const PETABYTES_IN_BIT = 1.25e-16;
/** Number of petabytes in one nibble. */
export const PETABYTES_IN_NIBBLE = 5e-16;
/** Number of petabytes in one byte (B). */
export const PETABYTES_IN_BYTE = 1e-15;
/** Number of petabytes in one kilobyte (kB). */
export const PETABYTES_IN_KB = 1e-12;
/** Number of petabytes in one megabyte (MB). */
export const PETABYTES_IN_MB = 1e-9;
/** Number of petabytes in one gigabyte (GB). */
export const PETABYTES_IN_GB = 0.000001;
/** Number of petabytes in one terabyte (TB). */
export const PETABYTES_IN_TB = 0.001;
/** Number of petabytes in one exabyte (EB). */
export const PETABYTES_IN_EB = 1000;
/** Number of petabytes in one zettabyte (ZB). */
export const PETABYTES_IN_ZB = 1_000_000;
/** Number of petabytes in one yottabyte (YB). */
export const PETABYTES_IN_YB = 1_000_000_000;
/** Number of petabytes in one ronnabyte (RB). */
export const PETABYTES_IN_RB = 1_000_000_000_000;
/** Number of petabytes in one quettabyte (QB). */
export const PETABYTES_IN_QB = 1_000_000_000_000_000;
/** Number of petabytes in one kibibyte (KiB). */
export const PETABYTES_IN_KIB = 1.024e-12;
/** Number of petabytes in one mebibyte (MiB). */
export const PETABYTES_IN_MIB = 1.048576e-9;
/** Number of petabytes in one gibibyte (GiB). */
export const PETABYTES_IN_GIB = 0.000001073741824;
/** Number of petabytes in one tebibyte (TiB). */
export const PETABYTES_IN_TIB = 0.001099511627776;
/** Number of petabytes in one pebibyte (PiB). */
export const PETABYTES_IN_PIB = 1.125899906842624;
/** Number of petabytes in one exbibyte (EiB). */
export const PETABYTES_IN_EIB = 1152.921504606847;
/** Number of petabytes in one zebibyte (ZiB). */
export const PETABYTES_IN_ZIB = 1_180_591.6207174114;
/** Number of petabytes in one yobibyte (YiB). */
export const PETABYTES_IN_YIB = 1_208_925_819.6146293;
/** Number of petabytes in one robibyte (RiB). */
export const PETABYTES_IN_RIB = 1_237_940_039_285.3804;
/** Number of petabytes in one quebibyte (QiB). */
export const PETABYTES_IN_QIB = 1_267_650_600_228_229.5;
/** Number of petabytes in one kilobit (kbit). */
export const PETABYTES_IN_KBIT = 1.25e-13;
/** Number of petabytes in one megabit (Mbit). */
export const PETABYTES_IN_MBIT = 1.25e-10;
/** Number of petabytes in one gigabit (Gbit). */
export const PETABYTES_IN_GBIT = 1.25e-7;
/** Number of petabytes in one terabit (Tbit). */
export const PETABYTES_IN_TBIT = 0.000125;
/** Number of petabytes in one petabit (Pbit). */
export const PETABYTES_IN_PBIT = 0.125;
/** Number of petabytes in one exabit (Ebit). */
export const PETABYTES_IN_EBIT = 125;
/** Number of petabytes in one zettabit (Zbit). */
export const PETABYTES_IN_ZBIT = 125_000;
/** Number of petabytes in one yottabit (Ybit). */
export const PETABYTES_IN_YBIT = 125_000_000;
/** Number of petabytes in one ronnabit (Rbit). */
export const PETABYTES_IN_RBIT = 125_000_000_000;
/** Number of petabytes in one quettabit (Qbit). */
export const PETABYTES_IN_QBIT = 125_000_000_000_000;
/** Number of petabytes in one kibibit (Kibit). */
export const PETABYTES_IN_KIBIT = 1.28e-13;
/** Number of petabytes in one mebibit (Mibit). */
export const PETABYTES_IN_MIBIT = 1.31072e-10;
/** Number of petabytes in one gibibit (Gibit). */
export const PETABYTES_IN_GIBIT = 1.34217728e-7;
/** Number of petabytes in one tebibit (Tibit). */
export const PETABYTES_IN_TIBIT = 0.000137438953472;
/** Number of petabytes in one pebibit (Pibit). */
export const PETABYTES_IN_PIBIT = 0.140737488355328;
/** Number of petabytes in one exbibit (Eibit). */
export const PETABYTES_IN_EIBIT = 144.11518807585588;
/** Number of petabytes in one zebibit (Zibit). */
export const PETABYTES_IN_ZIBIT = 147_573.95258967642;
/** Number of petabytes in one yobibit (Yibit). */
export const PETABYTES_IN_YIBIT = 151_115_727.45182866;
/** Number of petabytes in one robibit (Ribit). */
export const PETABYTES_IN_RIBIT = 154_742_504_910.67255;
/** Number of petabytes in one quebibit (Qibit). */
export const PETABYTES_IN_QIBIT = 158_456_325_028_528.7;

/**
 * Data sizes expressed in petabytes.
 *
 * @example
 * ```ts
 * import { Petabytes } from "magic-numbers/data/petabytes";
 *
 * const factor = Petabytes.EB; // 1000
 * ```
 */
export enum Petabytes {
  /** One bit. */
  BIT = PETABYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = PETABYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = PETABYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = PETABYTES_IN_KB,
  /** One megabyte (MB). */
  MB = PETABYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = PETABYTES_IN_GB,
  /** One terabyte (TB). */
  TB = PETABYTES_IN_TB,
  /** One exabyte (EB). */
  EB = PETABYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = PETABYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = PETABYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = PETABYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = PETABYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = PETABYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = PETABYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = PETABYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = PETABYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = PETABYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = PETABYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = PETABYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = PETABYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = PETABYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = PETABYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = PETABYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = PETABYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = PETABYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = PETABYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = PETABYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = PETABYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = PETABYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = PETABYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = PETABYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = PETABYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = PETABYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = PETABYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = PETABYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = PETABYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = PETABYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = PETABYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = PETABYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = PETABYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = PETABYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = PETABYTES_IN_QIBIT,
}
