/** Number of terabytes in one bit. */
export const TERABYTES_IN_BIT = 1.25e-13;
/** Number of terabytes in one nibble. */
export const TERABYTES_IN_NIBBLE = 5e-13;
/** Number of terabytes in one byte (B). */
export const TERABYTES_IN_BYTE = 1e-12;
/** Number of terabytes in one kilobyte (kB). */
export const TERABYTES_IN_KB = 1e-9;
/** Number of terabytes in one megabyte (MB). */
export const TERABYTES_IN_MB = 0.000001;
/** Number of terabytes in one gigabyte (GB). */
export const TERABYTES_IN_GB = 0.001;
/** Number of terabytes in one petabyte (PB). */
export const TERABYTES_IN_PB = 1000;
/** Number of terabytes in one exabyte (EB). */
export const TERABYTES_IN_EB = 1_000_000;
/** Number of terabytes in one zettabyte (ZB). */
export const TERABYTES_IN_ZB = 1_000_000_000;
/** Number of terabytes in one yottabyte (YB). */
export const TERABYTES_IN_YB = 1_000_000_000_000;
/** Number of terabytes in one ronnabyte (RB). */
export const TERABYTES_IN_RB = 1_000_000_000_000_000;
/** Number of terabytes in one quettabyte (QB). */
export const TERABYTES_IN_QB = 1e18;
/** Number of terabytes in one kibibyte (KiB). */
export const TERABYTES_IN_KIB = 1.024e-9;
/** Number of terabytes in one mebibyte (MiB). */
export const TERABYTES_IN_MIB = 0.000001048576;
/** Number of terabytes in one gibibyte (GiB). */
export const TERABYTES_IN_GIB = 0.001073741824;
/** Number of terabytes in one tebibyte (TiB). */
export const TERABYTES_IN_TIB = 1.099511627776;
/** Number of terabytes in one pebibyte (PiB). */
export const TERABYTES_IN_PIB = 1125.899906842624;
/** Number of terabytes in one exbibyte (EiB). */
export const TERABYTES_IN_EIB = 1_152_921.504606847;
/** Number of terabytes in one zebibyte (ZiB). */
export const TERABYTES_IN_ZIB = 1_180_591_620.7174113;
/** Number of terabytes in one yobibyte (YiB). */
export const TERABYTES_IN_YIB = 1_208_925_819_614.6292;
/** Number of terabytes in one robibyte (RiB). */
export const TERABYTES_IN_RIB = 1_237_940_039_285_380.25;
/** Number of terabytes in one quebibyte (QiB). */
export const TERABYTES_IN_QIB = 1.2676506002282294e18;
/** Number of terabytes in one kilobit (kbit). */
export const TERABYTES_IN_KBIT = 1.25e-10;
/** Number of terabytes in one megabit (Mbit). */
export const TERABYTES_IN_MBIT = 1.25e-7;
/** Number of terabytes in one gigabit (Gbit). */
export const TERABYTES_IN_GBIT = 0.000125;
/** Number of terabytes in one terabit (Tbit). */
export const TERABYTES_IN_TBIT = 0.125;
/** Number of terabytes in one petabit (Pbit). */
export const TERABYTES_IN_PBIT = 125;
/** Number of terabytes in one exabit (Ebit). */
export const TERABYTES_IN_EBIT = 125_000;
/** Number of terabytes in one zettabit (Zbit). */
export const TERABYTES_IN_ZBIT = 125_000_000;
/** Number of terabytes in one yottabit (Ybit). */
export const TERABYTES_IN_YBIT = 125_000_000_000;
/** Number of terabytes in one ronnabit (Rbit). */
export const TERABYTES_IN_RBIT = 125_000_000_000_000;
/** Number of terabytes in one quettabit (Qbit). */
export const TERABYTES_IN_QBIT = 1.25e17;
/** Number of terabytes in one kibibit (Kibit). */
export const TERABYTES_IN_KIBIT = 1.28e-10;
/** Number of terabytes in one mebibit (Mibit). */
export const TERABYTES_IN_MIBIT = 1.31072e-7;
/** Number of terabytes in one gibibit (Gibit). */
export const TERABYTES_IN_GIBIT = 0.000134217728;
/** Number of terabytes in one tebibit (Tibit). */
export const TERABYTES_IN_TIBIT = 0.137438953472;
/** Number of terabytes in one pebibit (Pibit). */
export const TERABYTES_IN_PIBIT = 140.737488355328;
/** Number of terabytes in one exbibit (Eibit). */
export const TERABYTES_IN_EIBIT = 144_115.18807585587;
/** Number of terabytes in one zebibit (Zibit). */
export const TERABYTES_IN_ZIBIT = 147_573_952.5896764;
/** Number of terabytes in one yobibit (Yibit). */
export const TERABYTES_IN_YIBIT = 151_115_727_451.82864;
/** Number of terabytes in one robibit (Ribit). */
export const TERABYTES_IN_RIBIT = 154_742_504_910_672.53;
/** Number of terabytes in one quebibit (Qibit). */
export const TERABYTES_IN_QIBIT = 1.5845632502852867e17;

/**
 * Data sizes expressed in terabytes.
 *
 * @example
 * ```ts
 * import { Terabytes } from "magic-numbers/data/terabytes";
 *
 * const factor = Terabytes.PB; // 1000
 * ```
 */
export enum Terabytes {
  /** One bit. */
  BIT = TERABYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = TERABYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = TERABYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = TERABYTES_IN_KB,
  /** One megabyte (MB). */
  MB = TERABYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = TERABYTES_IN_GB,
  /** One petabyte (PB). */
  PB = TERABYTES_IN_PB,
  /** One exabyte (EB). */
  EB = TERABYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = TERABYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = TERABYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = TERABYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = TERABYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = TERABYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = TERABYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = TERABYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = TERABYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = TERABYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = TERABYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = TERABYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = TERABYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = TERABYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = TERABYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = TERABYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = TERABYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = TERABYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = TERABYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = TERABYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = TERABYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = TERABYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = TERABYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = TERABYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = TERABYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = TERABYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = TERABYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = TERABYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = TERABYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = TERABYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = TERABYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = TERABYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = TERABYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = TERABYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = TERABYTES_IN_QIBIT,
}
