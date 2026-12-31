/** Number of gibibytes in one bit. */
export const GIBIBYTES_IN_BIT = 1.1641532182693481e-10;
/** Number of gibibytes in one nibble. */
export const GIBIBYTES_IN_NIBBLE = 4.656612873077393e-10;
/** Number of gibibytes in one byte (B). */
export const GIBIBYTES_IN_BYTE = 9.313225746154785e-10;
/** Number of gibibytes in one kilobyte (kB). */
export const GIBIBYTES_IN_KB = 9.313225746154785e-7;
/** Number of gibibytes in one megabyte (MB). */
export const GIBIBYTES_IN_MB = 0.0009313225746154785;
/** Number of gibibytes in one gigabyte (GB). */
export const GIBIBYTES_IN_GB = 0.9313225746154785;
/** Number of gibibytes in one terabyte (TB). */
export const GIBIBYTES_IN_TB = 931.3225746154785;
/** Number of gibibytes in one petabyte (PB). */
export const GIBIBYTES_IN_PB = 931_322.5746154785;
/** Number of gibibytes in one exabyte (EB). */
export const GIBIBYTES_IN_EB = 931_322_574.6154785;
/** Number of gibibytes in one zettabyte (ZB). */
export const GIBIBYTES_IN_ZB = 931_322_574_615.4785;
/** Number of gibibytes in one yottabyte (YB). */
export const GIBIBYTES_IN_YB = 931_322_574_615_478.5;
/** Number of gibibytes in one ronnabyte (RB). */
export const GIBIBYTES_IN_RB = 9.313225746154785e17;
/** Number of gibibytes in one quettabyte (QB). */
export const GIBIBYTES_IN_QB = 9.313225746154785e20;
/** Number of gibibytes in one kibibyte (KiB). */
export const GIBIBYTES_IN_KIB = 9.5367431640625e-7;
/** Number of gibibytes in one mebibyte (MiB). */
export const GIBIBYTES_IN_MIB = 0.0009765625;
/** Number of gibibytes in one tebibyte (TiB). */
export const GIBIBYTES_IN_TIB = 1024;
/** Number of gibibytes in one pebibyte (PiB). */
export const GIBIBYTES_IN_PIB = 1_048_576;
/** Number of gibibytes in one exbibyte (EiB). */
export const GIBIBYTES_IN_EIB = 1_073_741_824;
/** Number of gibibytes in one zebibyte (ZiB). */
export const GIBIBYTES_IN_ZIB = 1_099_511_627_776;
/** Number of gibibytes in one yobibyte (YiB). */
export const GIBIBYTES_IN_YIB = 1_125_899_906_842_624;
/** Number of gibibytes in one robibyte (RiB). */
export const GIBIBYTES_IN_RIB = 1.152921504606847e18;
/** Number of gibibytes in one quebibyte (QiB). */
export const GIBIBYTES_IN_QIB = 1.1805916207174113e21;
/** Number of gibibytes in one kilobit (kbit). */
export const GIBIBYTES_IN_KBIT = 1.1641532182693481e-7;
/** Number of gibibytes in one megabit (Mbit). */
export const GIBIBYTES_IN_MBIT = 0.00011641532182693481;
/** Number of gibibytes in one gigabit (Gbit). */
export const GIBIBYTES_IN_GBIT = 0.11641532182693481;
/** Number of gibibytes in one terabit (Tbit). */
export const GIBIBYTES_IN_TBIT = 116.41532182693481;
/** Number of gibibytes in one petabit (Pbit). */
export const GIBIBYTES_IN_PBIT = 116_415.32182693481;
/** Number of gibibytes in one exabit (Ebit). */
export const GIBIBYTES_IN_EBIT = 116_415_321.82693481;
/** Number of gibibytes in one zettabit (Zbit). */
export const GIBIBYTES_IN_ZBIT = 116_415_321_826.93481;
/** Number of gibibytes in one yottabit (Ybit). */
export const GIBIBYTES_IN_YBIT = 116_415_321_826_934.81;
/** Number of gibibytes in one ronnabit (Rbit). */
export const GIBIBYTES_IN_RBIT = 1.1641532182693482e17;
/** Number of gibibytes in one quettabit (Qbit). */
export const GIBIBYTES_IN_QBIT = 1.1641532182693482e20;
/** Number of gibibytes in one kibibit (Kibit). */
export const GIBIBYTES_IN_KIBIT = 1.1920928955078125e-7;
/** Number of gibibytes in one mebibit (Mibit). */
export const GIBIBYTES_IN_MIBIT = 0.0001220703125;
/** Number of gibibytes in one gibibit (Gibit). */
export const GIBIBYTES_IN_GIBIT = 0.125;
/** Number of gibibytes in one tebibit (Tibit). */
export const GIBIBYTES_IN_TIBIT = 128;
/** Number of gibibytes in one pebibit (Pibit). */
export const GIBIBYTES_IN_PIBIT = 131_072;
/** Number of gibibytes in one exbibit (Eibit). */
export const GIBIBYTES_IN_EIBIT = 134_217_728;
/** Number of gibibytes in one zebibit (Zibit). */
export const GIBIBYTES_IN_ZIBIT = 137_438_953_472;
/** Number of gibibytes in one yobibit (Yibit). */
export const GIBIBYTES_IN_YIBIT = 140_737_488_355_328;
/** Number of gibibytes in one robibit (Ribit). */
export const GIBIBYTES_IN_RIBIT = 1.4411518807585587e17;
/** Number of gibibytes in one quebibit (Qibit). */
export const GIBIBYTES_IN_QIBIT = 1.4757395258967641e20;

/**
 * Data sizes expressed in gibibytes.
 *
 * @example
 * ```ts
 * import { Gibibytes } from "magic-numbers/data/gibibytes";
 *
 * const factor = Gibibytes.TB; // 931.3225746154785
 * ```
 */
export enum Gibibytes {
  /** One bit. */
  BIT = GIBIBYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = GIBIBYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = GIBIBYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = GIBIBYTES_IN_KB,
  /** One megabyte (MB). */
  MB = GIBIBYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = GIBIBYTES_IN_GB,
  /** One terabyte (TB). */
  TB = GIBIBYTES_IN_TB,
  /** One petabyte (PB). */
  PB = GIBIBYTES_IN_PB,
  /** One exabyte (EB). */
  EB = GIBIBYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = GIBIBYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = GIBIBYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = GIBIBYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = GIBIBYTES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = GIBIBYTES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = GIBIBYTES_IN_MIB,
  /** One tebibyte (TiB). */
  TIB = GIBIBYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = GIBIBYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = GIBIBYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = GIBIBYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = GIBIBYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = GIBIBYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = GIBIBYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = GIBIBYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = GIBIBYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = GIBIBYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = GIBIBYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = GIBIBYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = GIBIBYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = GIBIBYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = GIBIBYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = GIBIBYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = GIBIBYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = GIBIBYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = GIBIBYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = GIBIBYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = GIBIBYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = GIBIBYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = GIBIBYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = GIBIBYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = GIBIBYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = GIBIBYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = GIBIBYTES_IN_QIBIT,
}
