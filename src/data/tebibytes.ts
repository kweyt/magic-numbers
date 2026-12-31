/** Number of tebibytes in one bit. */
export const TEBIBYTES_IN_BIT = 1.1368683772161603e-13;
/** Number of tebibytes in one nibble. */
export const TEBIBYTES_IN_NIBBLE = 4.547473508864641e-13;
/** Number of tebibytes in one byte (B). */
export const TEBIBYTES_IN_BYTE = 9.094947017729282e-13;
/** Number of tebibytes in one kilobyte (kB). */
export const TEBIBYTES_IN_KB = 9.094947017729282e-10;
/** Number of tebibytes in one megabyte (MB). */
export const TEBIBYTES_IN_MB = 9.094947017729282e-7;
/** Number of tebibytes in one gigabyte (GB). */
export const TEBIBYTES_IN_GB = 0.0009094947017729282;
/** Number of tebibytes in one terabyte (TB). */
export const TEBIBYTES_IN_TB = 0.9094947017729282;
/** Number of tebibytes in one petabyte (PB). */
export const TEBIBYTES_IN_PB = 909.4947017729282;
/** Number of tebibytes in one exabyte (EB). */
export const TEBIBYTES_IN_EB = 909_494.7017729282;
/** Number of tebibytes in one zettabyte (ZB). */
export const TEBIBYTES_IN_ZB = 909_494_701.7729282;
/** Number of tebibytes in one yottabyte (YB). */
export const TEBIBYTES_IN_YB = 909_494_701_772.9282;
/** Number of tebibytes in one ronnabyte (RB). */
export const TEBIBYTES_IN_RB = 909_494_701_772_928.25;
/** Number of tebibytes in one quettabyte (QB). */
export const TEBIBYTES_IN_QB = 9.094947017729283e17;
/** Number of tebibytes in one kibibyte (KiB). */
export const TEBIBYTES_IN_KIB = 9.313225746154785e-10;
/** Number of tebibytes in one mebibyte (MiB). */
export const TEBIBYTES_IN_MIB = 9.5367431640625e-7;
/** Number of tebibytes in one gibibyte (GiB). */
export const TEBIBYTES_IN_GIB = 0.0009765625;
/** Number of tebibytes in one pebibyte (PiB). */
export const TEBIBYTES_IN_PIB = 1024;
/** Number of tebibytes in one exbibyte (EiB). */
export const TEBIBYTES_IN_EIB = 1_048_576;
/** Number of tebibytes in one zebibyte (ZiB). */
export const TEBIBYTES_IN_ZIB = 1_073_741_824;
/** Number of tebibytes in one yobibyte (YiB). */
export const TEBIBYTES_IN_YIB = 1_099_511_627_776;
/** Number of tebibytes in one robibyte (RiB). */
export const TEBIBYTES_IN_RIB = 1_125_899_906_842_624;
/** Number of tebibytes in one quebibyte (QiB). */
export const TEBIBYTES_IN_QIB = 1.152921504606847e18;
/** Number of tebibytes in one kilobit (kbit). */
export const TEBIBYTES_IN_KBIT = 1.1368683772161603e-10;
/** Number of tebibytes in one megabit (Mbit). */
export const TEBIBYTES_IN_MBIT = 1.1368683772161603e-7;
/** Number of tebibytes in one gigabit (Gbit). */
export const TEBIBYTES_IN_GBIT = 0.00011368683772161603;
/** Number of tebibytes in one terabit (Tbit). */
export const TEBIBYTES_IN_TBIT = 0.11368683772161603;
/** Number of tebibytes in one petabit (Pbit). */
export const TEBIBYTES_IN_PBIT = 113.68683772161603;
/** Number of tebibytes in one exabit (Ebit). */
export const TEBIBYTES_IN_EBIT = 113_686.83772161603;
/** Number of tebibytes in one zettabit (Zbit). */
export const TEBIBYTES_IN_ZBIT = 113_686_837.72161603;
/** Number of tebibytes in one yottabit (Ybit). */
export const TEBIBYTES_IN_YBIT = 113_686_837_721.61603;
/** Number of tebibytes in one ronnabit (Rbit). */
export const TEBIBYTES_IN_RBIT = 113_686_837_721_616.03;
/** Number of tebibytes in one quettabit (Qbit). */
export const TEBIBYTES_IN_QBIT = 1.1368683772161603e17;
/** Number of tebibytes in one kibibit (Kibit). */
export const TEBIBYTES_IN_KIBIT = 1.1641532182693481e-10;
/** Number of tebibytes in one mebibit (Mibit). */
export const TEBIBYTES_IN_MIBIT = 1.1920928955078125e-7;
/** Number of tebibytes in one gibibit (Gibit). */
export const TEBIBYTES_IN_GIBIT = 0.0001220703125;
/** Number of tebibytes in one tebibit (Tibit). */
export const TEBIBYTES_IN_TIBIT = 0.125;
/** Number of tebibytes in one pebibit (Pibit). */
export const TEBIBYTES_IN_PIBIT = 128;
/** Number of tebibytes in one exbibit (Eibit). */
export const TEBIBYTES_IN_EIBIT = 131_072;
/** Number of tebibytes in one zebibit (Zibit). */
export const TEBIBYTES_IN_ZIBIT = 134_217_728;
/** Number of tebibytes in one yobibit (Yibit). */
export const TEBIBYTES_IN_YIBIT = 137_438_953_472;
/** Number of tebibytes in one robibit (Ribit). */
export const TEBIBYTES_IN_RIBIT = 140_737_488_355_328;
/** Number of tebibytes in one quebibit (Qibit). */
export const TEBIBYTES_IN_QIBIT = 1.4411518807585587e17;

/**
 * Data sizes expressed in tebibytes.
 *
 * @example
 * ```ts
 * import { Tebibytes } from "magic-numbers/data/tebibytes";
 *
 * const factor = Tebibytes.PB; // 909.4947017729282
 * ```
 */
export enum Tebibytes {
  /** One bit. */
  BIT = TEBIBYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = TEBIBYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = TEBIBYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = TEBIBYTES_IN_KB,
  /** One megabyte (MB). */
  MB = TEBIBYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = TEBIBYTES_IN_GB,
  /** One terabyte (TB). */
  TB = TEBIBYTES_IN_TB,
  /** One petabyte (PB). */
  PB = TEBIBYTES_IN_PB,
  /** One exabyte (EB). */
  EB = TEBIBYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = TEBIBYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = TEBIBYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = TEBIBYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = TEBIBYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = TEBIBYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = TEBIBYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = TEBIBYTES_IN_GIB,
  /** One pebibyte (PiB). */
  PIB = TEBIBYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = TEBIBYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = TEBIBYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = TEBIBYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = TEBIBYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = TEBIBYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = TEBIBYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = TEBIBYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = TEBIBYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = TEBIBYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = TEBIBYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = TEBIBYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = TEBIBYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = TEBIBYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = TEBIBYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = TEBIBYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = TEBIBYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = TEBIBYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = TEBIBYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = TEBIBYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = TEBIBYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = TEBIBYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = TEBIBYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = TEBIBYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = TEBIBYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = TEBIBYTES_IN_QIBIT,
}
