/** Number of petabits in one bit. */
export const PETABITS_IN_BIT = 1e-15;
/** Number of petabits in one nibble. */
export const PETABITS_IN_NIBBLE = 4e-15;
/** Number of petabits in one byte (B). */
export const PETABITS_IN_BYTE = 8e-15;
/** Number of petabits in one kilobyte (kB). */
export const PETABITS_IN_KB = 8e-12;
/** Number of petabits in one megabyte (MB). */
export const PETABITS_IN_MB = 8e-9;
/** Number of petabits in one gigabyte (GB). */
export const PETABITS_IN_GB = 0.000008;
/** Number of petabits in one terabyte (TB). */
export const PETABITS_IN_TB = 0.008;
/** Number of petabits in one petabyte (PB). */
export const PETABITS_IN_PB = 8;
/** Number of petabits in one exabyte (EB). */
export const PETABITS_IN_EB = 8000;
/** Number of petabits in one zettabyte (ZB). */
export const PETABITS_IN_ZB = 8_000_000;
/** Number of petabits in one yottabyte (YB). */
export const PETABITS_IN_YB = 8_000_000_000;
/** Number of petabits in one ronnabyte (RB). */
export const PETABITS_IN_RB = 8_000_000_000_000;
/** Number of petabits in one quettabyte (QB). */
export const PETABITS_IN_QB = 8_000_000_000_000_000;
/** Number of petabits in one kibibyte (KiB). */
export const PETABITS_IN_KIB = 8.192e-12;
/** Number of petabits in one mebibyte (MiB). */
export const PETABITS_IN_MIB = 8.388608e-9;
/** Number of petabits in one gibibyte (GiB). */
export const PETABITS_IN_GIB = 0.000008589934592;
/** Number of petabits in one tebibyte (TiB). */
export const PETABITS_IN_TIB = 0.008796093022208;
/** Number of petabits in one pebibyte (PiB). */
export const PETABITS_IN_PIB = 9.007199254740993;
/** Number of petabits in one exbibyte (EiB). */
export const PETABITS_IN_EIB = 9223.372036854777;
/** Number of petabits in one zebibyte (ZiB). */
export const PETABITS_IN_ZIB = 9_444_732.965739291;
/** Number of petabits in one yobibyte (YiB). */
export const PETABITS_IN_YIB = 9_671_406_556.917034;
/** Number of petabits in one robibyte (RiB). */
export const PETABITS_IN_RIB = 9_903_520_314_283.043;
/** Number of petabits in one quebibyte (QiB). */
export const PETABITS_IN_QIB = 1.0141204801825836e16;
/** Number of petabits in one kilobit (kbit). */
export const PETABITS_IN_KBIT = 1e-12;
/** Number of petabits in one megabit (Mbit). */
export const PETABITS_IN_MBIT = 1e-9;
/** Number of petabits in one gigabit (Gbit). */
export const PETABITS_IN_GBIT = 0.000001;
/** Number of petabits in one terabit (Tbit). */
export const PETABITS_IN_TBIT = 0.001;
/** Number of petabits in one exabit (Ebit). */
export const PETABITS_IN_EBIT = 1000;
/** Number of petabits in one zettabit (Zbit). */
export const PETABITS_IN_ZBIT = 1_000_000;
/** Number of petabits in one yottabit (Ybit). */
export const PETABITS_IN_YBIT = 1_000_000_000;
/** Number of petabits in one ronnabit (Rbit). */
export const PETABITS_IN_RBIT = 1_000_000_000_000;
/** Number of petabits in one quettabit (Qbit). */
export const PETABITS_IN_QBIT = 1_000_000_000_000_000;
/** Number of petabits in one kibibit (Kibit). */
export const PETABITS_IN_KIBIT = 1.024e-12;
/** Number of petabits in one mebibit (Mibit). */
export const PETABITS_IN_MIBIT = 1.048576e-9;
/** Number of petabits in one gibibit (Gibit). */
export const PETABITS_IN_GIBIT = 0.000001073741824;
/** Number of petabits in one tebibit (Tibit). */
export const PETABITS_IN_TIBIT = 0.001099511627776;
/** Number of petabits in one pebibit (Pibit). */
export const PETABITS_IN_PIBIT = 1.125899906842624;
/** Number of petabits in one exbibit (Eibit). */
export const PETABITS_IN_EIBIT = 1152.921504606847;
/** Number of petabits in one zebibit (Zibit). */
export const PETABITS_IN_ZIBIT = 1_180_591.6207174114;
/** Number of petabits in one yobibit (Yibit). */
export const PETABITS_IN_YIBIT = 1_208_925_819.6146293;
/** Number of petabits in one robibit (Ribit). */
export const PETABITS_IN_RIBIT = 1_237_940_039_285.3804;
/** Number of petabits in one quebibit (Qibit). */
export const PETABITS_IN_QIBIT = 1_267_650_600_228_229.5;

/**
 * Data sizes expressed in petabits.
 *
 * @example
 * ```ts
 * import { Petabits } from "magic-numbers/data/petabits";
 *
 * const factor = Petabits.PB; // 8
 * ```
 */
export enum Petabits {
  /** One bit. */
  BIT = PETABITS_IN_BIT,
  /** One nibble. */
  NIBBLE = PETABITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = PETABITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = PETABITS_IN_KB,
  /** One megabyte (MB). */
  MB = PETABITS_IN_MB,
  /** One gigabyte (GB). */
  GB = PETABITS_IN_GB,
  /** One terabyte (TB). */
  TB = PETABITS_IN_TB,
  /** One petabyte (PB). */
  PB = PETABITS_IN_PB,
  /** One exabyte (EB). */
  EB = PETABITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = PETABITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = PETABITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = PETABITS_IN_RB,
  /** One quettabyte (QB). */
  QB = PETABITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = PETABITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = PETABITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = PETABITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = PETABITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = PETABITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = PETABITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = PETABITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = PETABITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = PETABITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = PETABITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = PETABITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = PETABITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = PETABITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = PETABITS_IN_TBIT,
  /** One exabit (Ebit). */
  EBIT = PETABITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = PETABITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = PETABITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = PETABITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = PETABITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = PETABITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = PETABITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = PETABITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = PETABITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = PETABITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = PETABITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = PETABITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = PETABITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = PETABITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = PETABITS_IN_QIBIT,
}
