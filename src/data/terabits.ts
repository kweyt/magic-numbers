/** Number of terabits in one bit. */
export const TERABITS_IN_BIT = 1e-12;
/** Number of terabits in one nibble. */
export const TERABITS_IN_NIBBLE = 4e-12;
/** Number of terabits in one byte (B). */
export const TERABITS_IN_BYTE = 8e-12;
/** Number of terabits in one kilobyte (kB). */
export const TERABITS_IN_KB = 8e-9;
/** Number of terabits in one megabyte (MB). */
export const TERABITS_IN_MB = 0.000008;
/** Number of terabits in one gigabyte (GB). */
export const TERABITS_IN_GB = 0.008;
/** Number of terabits in one terabyte (TB). */
export const TERABITS_IN_TB = 8;
/** Number of terabits in one petabyte (PB). */
export const TERABITS_IN_PB = 8000;
/** Number of terabits in one exabyte (EB). */
export const TERABITS_IN_EB = 8_000_000;
/** Number of terabits in one zettabyte (ZB). */
export const TERABITS_IN_ZB = 8_000_000_000;
/** Number of terabits in one yottabyte (YB). */
export const TERABITS_IN_YB = 8_000_000_000_000;
/** Number of terabits in one ronnabyte (RB). */
export const TERABITS_IN_RB = 8_000_000_000_000_000;
/** Number of terabits in one quettabyte (QB). */
export const TERABITS_IN_QB = 8e18;
/** Number of terabits in one kibibyte (KiB). */
export const TERABITS_IN_KIB = 8.192e-9;
/** Number of terabits in one mebibyte (MiB). */
export const TERABITS_IN_MIB = 0.000008388608;
/** Number of terabits in one gibibyte (GiB). */
export const TERABITS_IN_GIB = 0.008589934592;
/** Number of terabits in one tebibyte (TiB). */
export const TERABITS_IN_TIB = 8.796093022208;
/** Number of terabits in one pebibyte (PiB). */
export const TERABITS_IN_PIB = 9007.199254740992;
/** Number of terabits in one exbibyte (EiB). */
export const TERABITS_IN_EIB = 9_223_372.036854776;
/** Number of terabits in one zebibyte (ZiB). */
export const TERABITS_IN_ZIB = 9_444_732_965.73929;
/** Number of terabits in one yobibyte (YiB). */
export const TERABITS_IN_YIB = 9_671_406_556_917.033;
/** Number of terabits in one robibyte (RiB). */
export const TERABITS_IN_RIB = 9.903520314283042e15;
/** Number of terabits in one quebibyte (QiB). */
export const TERABITS_IN_QIB = 1.0141204801825835e19;
/** Number of terabits in one kilobit (kbit). */
export const TERABITS_IN_KBIT = 1e-9;
/** Number of terabits in one megabit (Mbit). */
export const TERABITS_IN_MBIT = 0.000001;
/** Number of terabits in one gigabit (Gbit). */
export const TERABITS_IN_GBIT = 0.001;
/** Number of terabits in one petabit (Pbit). */
export const TERABITS_IN_PBIT = 1000;
/** Number of terabits in one exabit (Ebit). */
export const TERABITS_IN_EBIT = 1_000_000;
/** Number of terabits in one zettabit (Zbit). */
export const TERABITS_IN_ZBIT = 1_000_000_000;
/** Number of terabits in one yottabit (Ybit). */
export const TERABITS_IN_YBIT = 1_000_000_000_000;
/** Number of terabits in one ronnabit (Rbit). */
export const TERABITS_IN_RBIT = 1_000_000_000_000_000;
/** Number of terabits in one quettabit (Qbit). */
export const TERABITS_IN_QBIT = 1e18;
/** Number of terabits in one kibibit (Kibit). */
export const TERABITS_IN_KIBIT = 1.024e-9;
/** Number of terabits in one mebibit (Mibit). */
export const TERABITS_IN_MIBIT = 0.000001048576;
/** Number of terabits in one gibibit (Gibit). */
export const TERABITS_IN_GIBIT = 0.001073741824;
/** Number of terabits in one tebibit (Tibit). */
export const TERABITS_IN_TIBIT = 1.099511627776;
/** Number of terabits in one pebibit (Pibit). */
export const TERABITS_IN_PIBIT = 1125.899906842624;
/** Number of terabits in one exbibit (Eibit). */
export const TERABITS_IN_EIBIT = 1_152_921.504606847;
/** Number of terabits in one zebibit (Zibit). */
export const TERABITS_IN_ZIBIT = 1_180_591_620.7174113;
/** Number of terabits in one yobibit (Yibit). */
export const TERABITS_IN_YIBIT = 1_208_925_819_614.6292;
/** Number of terabits in one robibit (Ribit). */
export const TERABITS_IN_RIBIT = 1_237_940_039_285_380.25;
/** Number of terabits in one quebibit (Qibit). */
export const TERABITS_IN_QIBIT = 1.2676506002282294e18;

/**
 * Data sizes expressed in terabits.
 *
 * @example
 * ```ts
 * import { Terabits } from "magic-numbers/data/terabits";
 *
 * const factor = Terabits.TB; // 8
 * ```
 */
export enum Terabits {
  /** One bit. */
  BIT = TERABITS_IN_BIT,
  /** One nibble. */
  NIBBLE = TERABITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = TERABITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = TERABITS_IN_KB,
  /** One megabyte (MB). */
  MB = TERABITS_IN_MB,
  /** One gigabyte (GB). */
  GB = TERABITS_IN_GB,
  /** One terabyte (TB). */
  TB = TERABITS_IN_TB,
  /** One petabyte (PB). */
  PB = TERABITS_IN_PB,
  /** One exabyte (EB). */
  EB = TERABITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = TERABITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = TERABITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = TERABITS_IN_RB,
  /** One quettabyte (QB). */
  QB = TERABITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = TERABITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = TERABITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = TERABITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = TERABITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = TERABITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = TERABITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = TERABITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = TERABITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = TERABITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = TERABITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = TERABITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = TERABITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = TERABITS_IN_GBIT,
  /** One petabit (Pbit). */
  PBIT = TERABITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = TERABITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = TERABITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = TERABITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = TERABITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = TERABITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = TERABITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = TERABITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = TERABITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = TERABITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = TERABITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = TERABITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = TERABITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = TERABITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = TERABITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = TERABITS_IN_QIBIT,
}
