/** Number of bytes in one bit. */
export const BYTES_IN_BIT = 0.125;
/** Number of bytes in one nibble. */
export const BYTES_IN_NIBBLE = 0.5;
/** Number of bytes in one kilobyte (kB). */
export const BYTES_IN_KB = 1000;
/** Number of bytes in one megabyte (MB). */
export const BYTES_IN_MB = 1_000_000;
/** Number of bytes in one gigabyte (GB). */
export const BYTES_IN_GB = 1_000_000_000;
/** Number of bytes in one terabyte (TB). */
export const BYTES_IN_TB = 1_000_000_000_000;
/** Number of bytes in one petabyte (PB). */
export const BYTES_IN_PB = 1_000_000_000_000_000;
/** Number of bytes in one exabyte (EB). */
export const BYTES_IN_EB = 1e18;
/** Number of bytes in one zettabyte (ZB). */
export const BYTES_IN_ZB = 1e21;
/** Number of bytes in one yottabyte (YB). */
export const BYTES_IN_YB = 1e24;
/** Number of bytes in one ronnabyte (RB). */
export const BYTES_IN_RB = 1e27;
/** Number of bytes in one quettabyte (QB). */
export const BYTES_IN_QB = 1e30;
/** Number of bytes in one kibibyte (KiB). */
export const BYTES_IN_KIB = 1024;
/** Number of bytes in one mebibyte (MiB). */
export const BYTES_IN_MIB = 1_048_576;
/** Number of bytes in one gibibyte (GiB). */
export const BYTES_IN_GIB = 1_073_741_824;
/** Number of bytes in one tebibyte (TiB). */
export const BYTES_IN_TIB = 1_099_511_627_776;
/** Number of bytes in one pebibyte (PiB). */
export const BYTES_IN_PIB = 1_125_899_906_842_624;
/** Number of bytes in one exbibyte (EiB). */
export const BYTES_IN_EIB = 1.152921504606847e18;
/** Number of bytes in one zebibyte (ZiB). */
export const BYTES_IN_ZIB = 1.1805916207174113e21;
/** Number of bytes in one yobibyte (YiB). */
export const BYTES_IN_YIB = 1.2089258196146292e24;
/** Number of bytes in one robibyte (RiB). */
export const BYTES_IN_RIB = 1.2379400392853803e27;
/** Number of bytes in one quebibyte (QiB). */
export const BYTES_IN_QIB = 1.2676506002282294e30;
/** Number of bytes in one kilobit (kbit). */
export const BYTES_IN_KBIT = 125;
/** Number of bytes in one megabit (Mbit). */
export const BYTES_IN_MBIT = 125_000;
/** Number of bytes in one gigabit (Gbit). */
export const BYTES_IN_GBIT = 125_000_000;
/** Number of bytes in one terabit (Tbit). */
export const BYTES_IN_TBIT = 125_000_000_000;
/** Number of bytes in one petabit (Pbit). */
export const BYTES_IN_PBIT = 125_000_000_000_000;
/** Number of bytes in one exabit (Ebit). */
export const BYTES_IN_EBIT = 1.25e17;
/** Number of bytes in one zettabit (Zbit). */
export const BYTES_IN_ZBIT = 1.25e20;
/** Number of bytes in one yottabit (Ybit). */
export const BYTES_IN_YBIT = 1.25e23;
/** Number of bytes in one ronnabit (Rbit). */
export const BYTES_IN_RBIT = 1.25e26;
/** Number of bytes in one quettabit (Qbit). */
export const BYTES_IN_QBIT = 1.25e29;
/** Number of bytes in one kibibit (Kibit). */
export const BYTES_IN_KIBIT = 128;
/** Number of bytes in one mebibit (Mibit). */
export const BYTES_IN_MIBIT = 131_072;
/** Number of bytes in one gibibit (Gibit). */
export const BYTES_IN_GIBIT = 134_217_728;
/** Number of bytes in one tebibit (Tibit). */
export const BYTES_IN_TIBIT = 137_438_953_472;
/** Number of bytes in one pebibit (Pibit). */
export const BYTES_IN_PIBIT = 140_737_488_355_328;
/** Number of bytes in one exbibit (Eibit). */
export const BYTES_IN_EIBIT = 1.4411518807585587e17;
/** Number of bytes in one zebibit (Zibit). */
export const BYTES_IN_ZIBIT = 1.4757395258967641e20;
/** Number of bytes in one yobibit (Yibit). */
export const BYTES_IN_YIBIT = 1.5111572745182865e23;
/** Number of bytes in one robibit (Ribit). */
export const BYTES_IN_RIBIT = 1.5474250491067253e26;
/** Number of bytes in one quebibit (Qibit). */
export const BYTES_IN_QIBIT = 1.5845632502852868e29;

/**
 * Data sizes expressed in bytes.
 *
 * @example
 * ```ts
 * import { Bytes } from "magic-numbers/data/bytes";
 *
 * const factor = Bytes.KB; // 1000
 * ```
 */
export enum Bytes {
  /** One bit. */
  BIT = BYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = BYTES_IN_NIBBLE,
  /** One kilobyte (kB). */
  KB = BYTES_IN_KB,
  /** One megabyte (MB). */
  MB = BYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = BYTES_IN_GB,
  /** One terabyte (TB). */
  TB = BYTES_IN_TB,
  /** One petabyte (PB). */
  PB = BYTES_IN_PB,
  /** One exabyte (EB). */
  EB = BYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = BYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = BYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = BYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = BYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = BYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = BYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = BYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = BYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = BYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = BYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = BYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = BYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = BYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = BYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = BYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = BYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = BYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = BYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = BYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = BYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = BYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = BYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = BYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = BYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = BYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = BYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = BYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = BYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = BYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = BYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = BYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = BYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = BYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = BYTES_IN_QIBIT,
}
