/** Number of kibibytes in one bit. */
export const KIBIBYTES_IN_BIT = 0.0001220703125;
/** Number of kibibytes in one nibble. */
export const KIBIBYTES_IN_NIBBLE = 0.00048828125;
/** Number of kibibytes in one byte (B). */
export const KIBIBYTES_IN_BYTE = 0.0009765625;
/** Number of kibibytes in one kilobyte (kB). */
export const KIBIBYTES_IN_KB = 0.9765625;
/** Number of kibibytes in one megabyte (MB). */
export const KIBIBYTES_IN_MB = 976.5625;
/** Number of kibibytes in one gigabyte (GB). */
export const KIBIBYTES_IN_GB = 976_562.5;
/** Number of kibibytes in one terabyte (TB). */
export const KIBIBYTES_IN_TB = 976_562_500;
/** Number of kibibytes in one petabyte (PB). */
export const KIBIBYTES_IN_PB = 976_562_500_000;
/** Number of kibibytes in one exabyte (EB). */
export const KIBIBYTES_IN_EB = 976_562_500_000_000;
/** Number of kibibytes in one zettabyte (ZB). */
export const KIBIBYTES_IN_ZB = 9.765625e17;
/** Number of kibibytes in one yottabyte (YB). */
export const KIBIBYTES_IN_YB = 9.765625e20;
/** Number of kibibytes in one ronnabyte (RB). */
export const KIBIBYTES_IN_RB = 9.765625e23;
/** Number of kibibytes in one quettabyte (QB). */
export const KIBIBYTES_IN_QB = 9.765625e26;
/** Number of kibibytes in one mebibyte (MiB). */
export const KIBIBYTES_IN_MIB = 1024;
/** Number of kibibytes in one gibibyte (GiB). */
export const KIBIBYTES_IN_GIB = 1_048_576;
/** Number of kibibytes in one tebibyte (TiB). */
export const KIBIBYTES_IN_TIB = 1_073_741_824;
/** Number of kibibytes in one pebibyte (PiB). */
export const KIBIBYTES_IN_PIB = 1_099_511_627_776;
/** Number of kibibytes in one exbibyte (EiB). */
export const KIBIBYTES_IN_EIB = 1_125_899_906_842_624;
/** Number of kibibytes in one zebibyte (ZiB). */
export const KIBIBYTES_IN_ZIB = 1.152921504606847e18;
/** Number of kibibytes in one yobibyte (YiB). */
export const KIBIBYTES_IN_YIB = 1.1805916207174113e21;
/** Number of kibibytes in one robibyte (RiB). */
export const KIBIBYTES_IN_RIB = 1.2089258196146292e24;
/** Number of kibibytes in one quebibyte (QiB). */
export const KIBIBYTES_IN_QIB = 1.2379400392853803e27;
/** Number of kibibytes in one kilobit (kbit). */
export const KIBIBYTES_IN_KBIT = 0.1220703125;
/** Number of kibibytes in one megabit (Mbit). */
export const KIBIBYTES_IN_MBIT = 122.0703125;
/** Number of kibibytes in one gigabit (Gbit). */
export const KIBIBYTES_IN_GBIT = 122_070.3125;
/** Number of kibibytes in one terabit (Tbit). */
export const KIBIBYTES_IN_TBIT = 122_070_312.5;
/** Number of kibibytes in one petabit (Pbit). */
export const KIBIBYTES_IN_PBIT = 122_070_312_500;
/** Number of kibibytes in one exabit (Ebit). */
export const KIBIBYTES_IN_EBIT = 122_070_312_500_000;
/** Number of kibibytes in one zettabit (Zbit). */
export const KIBIBYTES_IN_ZBIT = 1.220703125e17;
/** Number of kibibytes in one yottabit (Ybit). */
export const KIBIBYTES_IN_YBIT = 1.220703125e20;
/** Number of kibibytes in one ronnabit (Rbit). */
export const KIBIBYTES_IN_RBIT = 1.220703125e23;
/** Number of kibibytes in one quettabit (Qbit). */
export const KIBIBYTES_IN_QBIT = 1.220703125e26;
/** Number of kibibytes in one kibibit (Kibit). */
export const KIBIBYTES_IN_KIBIT = 0.125;
/** Number of kibibytes in one mebibit (Mibit). */
export const KIBIBYTES_IN_MIBIT = 128;
/** Number of kibibytes in one gibibit (Gibit). */
export const KIBIBYTES_IN_GIBIT = 131_072;
/** Number of kibibytes in one tebibit (Tibit). */
export const KIBIBYTES_IN_TIBIT = 134_217_728;
/** Number of kibibytes in one pebibit (Pibit). */
export const KIBIBYTES_IN_PIBIT = 137_438_953_472;
/** Number of kibibytes in one exbibit (Eibit). */
export const KIBIBYTES_IN_EIBIT = 140_737_488_355_328;
/** Number of kibibytes in one zebibit (Zibit). */
export const KIBIBYTES_IN_ZIBIT = 1.4411518807585587e17;
/** Number of kibibytes in one yobibit (Yibit). */
export const KIBIBYTES_IN_YIBIT = 1.4757395258967641e20;
/** Number of kibibytes in one robibit (Ribit). */
export const KIBIBYTES_IN_RIBIT = 1.5111572745182865e23;
/** Number of kibibytes in one quebibit (Qibit). */
export const KIBIBYTES_IN_QIBIT = 1.5474250491067253e26;

/**
 * Data sizes expressed in kibibytes.
 *
 * @example
 * ```ts
 * import { Kibibytes } from "magic-numbers/data/kibibytes";
 *
 * const factor = Kibibytes.MB; // 976.5625
 * ```
 */
export enum Kibibytes {
  /** One bit. */
  BIT = KIBIBYTES_IN_BIT,
  /** One nibble. */
  NIBBLE = KIBIBYTES_IN_NIBBLE,
  /** One byte (B). */
  BYTE = KIBIBYTES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = KIBIBYTES_IN_KB,
  /** One megabyte (MB). */
  MB = KIBIBYTES_IN_MB,
  /** One gigabyte (GB). */
  GB = KIBIBYTES_IN_GB,
  /** One terabyte (TB). */
  TB = KIBIBYTES_IN_TB,
  /** One petabyte (PB). */
  PB = KIBIBYTES_IN_PB,
  /** One exabyte (EB). */
  EB = KIBIBYTES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = KIBIBYTES_IN_ZB,
  /** One yottabyte (YB). */
  YB = KIBIBYTES_IN_YB,
  /** One ronnabyte (RB). */
  RB = KIBIBYTES_IN_RB,
  /** One quettabyte (QB). */
  QB = KIBIBYTES_IN_QB,
  /** One mebibyte (MiB). */
  MIB = KIBIBYTES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = KIBIBYTES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = KIBIBYTES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = KIBIBYTES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = KIBIBYTES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = KIBIBYTES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = KIBIBYTES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = KIBIBYTES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = KIBIBYTES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = KIBIBYTES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = KIBIBYTES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = KIBIBYTES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = KIBIBYTES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = KIBIBYTES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = KIBIBYTES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = KIBIBYTES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = KIBIBYTES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = KIBIBYTES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = KIBIBYTES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = KIBIBYTES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = KIBIBYTES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = KIBIBYTES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = KIBIBYTES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = KIBIBYTES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = KIBIBYTES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = KIBIBYTES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = KIBIBYTES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = KIBIBYTES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = KIBIBYTES_IN_QIBIT,
}
