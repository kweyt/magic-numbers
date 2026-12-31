/** Number of mebibytes in one bit. */
export const MEBIBYTES_IN_BIT = 1.1920928955078125e-7;
/** Number of mebibytes in one nibble. */
export const MEBIBYTES_IN_NIBBLE = 4.76837158203125e-7;
/** Number of mebibytes in one byte (B). */
export const MEBIBYTES_IN_BYTE = 9.5367431640625e-7;
/** Number of mebibytes in one kilobyte (kB). */
export const MEBIBYTES_IN_KB = 0.00095367431640625;
/** Number of mebibytes in one megabyte (MB). */
export const MEBIBYTES_IN_MB = 0.95367431640625;
/** Number of mebibytes in one gigabyte (GB). */
export const MEBIBYTES_IN_GB = 953.67431640625;
/** Number of mebibytes in one terabyte (TB). */
export const MEBIBYTES_IN_TB = 953_674.31640625;
/** Number of mebibytes in one petabyte (PB). */
export const MEBIBYTES_IN_PB = 953_674_316.40625;
/** Number of mebibytes in one exabyte (EB). */
export const MEBIBYTES_IN_EB = 953_674_316_406.25;
/** Number of mebibytes in one zettabyte (ZB). */
export const MEBIBYTES_IN_ZB = 953_674_316_406_250;
/** Number of mebibytes in one yottabyte (YB). */
export const MEBIBYTES_IN_YB = 9.5367431640625e17;
/** Number of mebibytes in one ronnabyte (RB). */
export const MEBIBYTES_IN_RB = 9.5367431640625e20;
/** Number of mebibytes in one quettabyte (QB). */
export const MEBIBYTES_IN_QB = 9.5367431640625e23;
/** Number of mebibytes in one kibibyte (KiB). */
export const MEBIBYTES_IN_KIB = 0.0009765625;
/** Number of mebibytes in one gibibyte (GiB). */
export const MEBIBYTES_IN_GIB = 1024;
/** Number of mebibytes in one tebibyte (TiB). */
export const MEBIBYTES_IN_TIB = 1_048_576;
/** Number of mebibytes in one pebibyte (PiB). */
export const MEBIBYTES_IN_PIB = 1_073_741_824;
/** Number of mebibytes in one exbibyte (EiB). */
export const MEBIBYTES_IN_EIB = 1_099_511_627_776;
/** Number of mebibytes in one zebibyte (ZiB). */
export const MEBIBYTES_IN_ZIB = 1_125_899_906_842_624;
/** Number of mebibytes in one yobibyte (YiB). */
export const MEBIBYTES_IN_YIB = 1.152921504606847e18;
/** Number of mebibytes in one robibyte (RiB). */
export const MEBIBYTES_IN_RIB = 1.1805916207174113e21;
/** Number of mebibytes in one quebibyte (QiB). */
export const MEBIBYTES_IN_QIB = 1.2089258196146292e24;
/** Number of mebibytes in one kilobit (kbit). */
export const MEBIBYTES_IN_KBIT = 0.00011920928955078125;
/** Number of mebibytes in one megabit (Mbit). */
export const MEBIBYTES_IN_MBIT = 0.11920928955078125;
/** Number of mebibytes in one gigabit (Gbit). */
export const MEBIBYTES_IN_GBIT = 119.20928955078125;
/** Number of mebibytes in one terabit (Tbit). */
export const MEBIBYTES_IN_TBIT = 119_209.28955078125;
/** Number of mebibytes in one petabit (Pbit). */
export const MEBIBYTES_IN_PBIT = 119_209_289.55078125;
/** Number of mebibytes in one exabit (Ebit). */
export const MEBIBYTES_IN_EBIT = 119_209_289_550.78125;
/** Number of mebibytes in one zettabit (Zbit). */
export const MEBIBYTES_IN_ZBIT = 119_209_289_550_781.25;
/** Number of mebibytes in one yottabit (Ybit). */
export const MEBIBYTES_IN_YBIT = 1.1920928955078125e17;
/** Number of mebibytes in one ronnabit (Rbit). */
export const MEBIBYTES_IN_RBIT = 1.1920928955078125e20;
/** Number of mebibytes in one quettabit (Qbit). */
export const MEBIBYTES_IN_QBIT = 1.1920928955078125e23;
/** Number of mebibytes in one kibibit (Kibit). */
export const MEBIBYTES_IN_KIBIT = 0.0001220703125;
/** Number of mebibytes in one mebibit (Mibit). */
export const MEBIBYTES_IN_MIBIT = 0.125;
/** Number of mebibytes in one gibibit (Gibit). */
export const MEBIBYTES_IN_GIBIT = 128;
/** Number of mebibytes in one tebibit (Tibit). */
export const MEBIBYTES_IN_TIBIT = 131_072;
/** Number of mebibytes in one pebibit (Pibit). */
export const MEBIBYTES_IN_PIBIT = 134_217_728;
/** Number of mebibytes in one exbibit (Eibit). */
export const MEBIBYTES_IN_EIBIT = 137_438_953_472;
/** Number of mebibytes in one zebibit (Zibit). */
export const MEBIBYTES_IN_ZIBIT = 140_737_488_355_328;
/** Number of mebibytes in one yobibit (Yibit). */
export const MEBIBYTES_IN_YIBIT = 1.4411518807585587e17;
/** Number of mebibytes in one robibit (Ribit). */
export const MEBIBYTES_IN_RIBIT = 1.4757395258967641e20;
/** Number of mebibytes in one quebibit (Qibit). */
export const MEBIBYTES_IN_QIBIT = 1.5111572745182865e23;

/**
 * Data sizes expressed in mebibytes.
 *
 * @example
 * ```ts
 * import { Mebibytes } from "magic-numbers/data/mebibytes";
 *
 * const factor = Mebibytes.GB; // 953.67431640625
 * ```
 */
export enum Mebibytes {
  /** One bit. */
  BIT = MEBIBYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = MEBIBYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = MEBIBYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = MEBIBYTES_IN_KB,
  /** One megabyte (MB). */
  MB = MEBIBYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = MEBIBYTES_IN_GB,
  /** One terabyte (TB). */
  TB = MEBIBYTES_IN_TB,
  /** One petabyte (PB). */
  PB = MEBIBYTES_IN_PB,
  /** One exabyte (EB). */
  EB = MEBIBYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = MEBIBYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = MEBIBYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = MEBIBYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = MEBIBYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = MEBIBYTES_IN_KIB,
  /** One gibibyte (GiB). */
  GIB = MEBIBYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = MEBIBYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = MEBIBYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = MEBIBYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = MEBIBYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = MEBIBYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = MEBIBYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = MEBIBYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = MEBIBYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = MEBIBYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = MEBIBYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = MEBIBYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = MEBIBYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = MEBIBYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = MEBIBYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = MEBIBYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = MEBIBYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = MEBIBYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = MEBIBYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = MEBIBYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = MEBIBYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = MEBIBYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = MEBIBYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = MEBIBYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = MEBIBYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = MEBIBYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = MEBIBYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = MEBIBYTES_IN_QIBIT,
}
