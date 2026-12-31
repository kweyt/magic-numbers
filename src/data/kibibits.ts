/** Number of kibibits in one bit. */
export const KIBIBITS_IN_BIT = 0.0009765625;
/** Number of kibibits in one nibble. */
export const KIBIBITS_IN_NIBBLE = 0.00390625;
/** Number of kibibits in one byte (B). */
export const KIBIBITS_IN_BYTE = 0.0078125;
/** Number of kibibits in one kilobyte (kB). */
export const KIBIBITS_IN_KB = 7.8125;
/** Number of kibibits in one megabyte (MB). */
export const KIBIBITS_IN_MB = 7812.5;
/** Number of kibibits in one gigabyte (GB). */
export const KIBIBITS_IN_GB = 7_812_500;
/** Number of kibibits in one terabyte (TB). */
export const KIBIBITS_IN_TB = 7_812_500_000;
/** Number of kibibits in one petabyte (PB). */
export const KIBIBITS_IN_PB = 7_812_500_000_000;
/** Number of kibibits in one exabyte (EB). */
export const KIBIBITS_IN_EB = 7_812_500_000_000_000;
/** Number of kibibits in one zettabyte (ZB). */
export const KIBIBITS_IN_ZB = 7.8125e18;
/** Number of kibibits in one yottabyte (YB). */
export const KIBIBITS_IN_YB = 7.8125e21;
/** Number of kibibits in one ronnabyte (RB). */
export const KIBIBITS_IN_RB = 7.8125e24;
/** Number of kibibits in one quettabyte (QB). */
export const KIBIBITS_IN_QB = 7.8125e27;
/** Number of kibibits in one kibibyte (KiB). */
export const KIBIBITS_IN_KIB = 8;
/** Number of kibibits in one mebibyte (MiB). */
export const KIBIBITS_IN_MIB = 8192;
/** Number of kibibits in one gibibyte (GiB). */
export const KIBIBITS_IN_GIB = 8_388_608;
/** Number of kibibits in one tebibyte (TiB). */
export const KIBIBITS_IN_TIB = 8_589_934_592;
/** Number of kibibits in one pebibyte (PiB). */
export const KIBIBITS_IN_PIB = 8_796_093_022_208;
/** Number of kibibits in one exbibyte (EiB). */
export const KIBIBITS_IN_EIB = 9.007199254740992e15;
/** Number of kibibits in one zebibyte (ZiB). */
export const KIBIBITS_IN_ZIB = 9.223372036854776e18;
/** Number of kibibits in one yobibyte (YiB). */
export const KIBIBITS_IN_YIB = 9.44473296573929e21;
/** Number of kibibits in one robibyte (RiB). */
export const KIBIBITS_IN_RIB = 9.671406556917033e24;
/** Number of kibibits in one quebibyte (QiB). */
export const KIBIBITS_IN_QIB = 9.903520314283042e27;
/** Number of kibibits in one kilobit (kbit). */
export const KIBIBITS_IN_KBIT = 0.9765625;
/** Number of kibibits in one megabit (Mbit). */
export const KIBIBITS_IN_MBIT = 976.5625;
/** Number of kibibits in one gigabit (Gbit). */
export const KIBIBITS_IN_GBIT = 976_562.5;
/** Number of kibibits in one terabit (Tbit). */
export const KIBIBITS_IN_TBIT = 976_562_500;
/** Number of kibibits in one petabit (Pbit). */
export const KIBIBITS_IN_PBIT = 976_562_500_000;
/** Number of kibibits in one exabit (Ebit). */
export const KIBIBITS_IN_EBIT = 976_562_500_000_000;
/** Number of kibibits in one zettabit (Zbit). */
export const KIBIBITS_IN_ZBIT = 9.765625e17;
/** Number of kibibits in one yottabit (Ybit). */
export const KIBIBITS_IN_YBIT = 9.765625e20;
/** Number of kibibits in one ronnabit (Rbit). */
export const KIBIBITS_IN_RBIT = 9.765625e23;
/** Number of kibibits in one quettabit (Qbit). */
export const KIBIBITS_IN_QBIT = 9.765625e26;
/** Number of kibibits in one mebibit (Mibit). */
export const KIBIBITS_IN_MIBIT = 1024;
/** Number of kibibits in one gibibit (Gibit). */
export const KIBIBITS_IN_GIBIT = 1_048_576;
/** Number of kibibits in one tebibit (Tibit). */
export const KIBIBITS_IN_TIBIT = 1_073_741_824;
/** Number of kibibits in one pebibit (Pibit). */
export const KIBIBITS_IN_PIBIT = 1_099_511_627_776;
/** Number of kibibits in one exbibit (Eibit). */
export const KIBIBITS_IN_EIBIT = 1_125_899_906_842_624;
/** Number of kibibits in one zebibit (Zibit). */
export const KIBIBITS_IN_ZIBIT = 1.152921504606847e18;
/** Number of kibibits in one yobibit (Yibit). */
export const KIBIBITS_IN_YIBIT = 1.1805916207174113e21;
/** Number of kibibits in one robibit (Ribit). */
export const KIBIBITS_IN_RIBIT = 1.2089258196146292e24;
/** Number of kibibits in one quebibit (Qibit). */
export const KIBIBITS_IN_QIBIT = 1.2379400392853803e27;

/**
 * Data sizes expressed in kibibits.
 *
 * @example
 * ```ts
 * import { Kibibits } from "magic-numbers/data/kibibits";
 *
 * const factor = Kibibits.KB; // 7.8125
 * ```
 */
export enum Kibibits {
  /** One bit. */
  BIT = KIBIBITS_IN_BIT,
  /** One nibble. */
  NIBBLE = KIBIBITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = KIBIBITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = KIBIBITS_IN_KB,
  /** One megabyte (MB). */
  MB = KIBIBITS_IN_MB,
  /** One gigabyte (GB). */
  GB = KIBIBITS_IN_GB,
  /** One terabyte (TB). */
  TB = KIBIBITS_IN_TB,
  /** One petabyte (PB). */
  PB = KIBIBITS_IN_PB,
  /** One exabyte (EB). */
  EB = KIBIBITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = KIBIBITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = KIBIBITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = KIBIBITS_IN_RB,
  /** One quettabyte (QB). */
  QB = KIBIBITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = KIBIBITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = KIBIBITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = KIBIBITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = KIBIBITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = KIBIBITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = KIBIBITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = KIBIBITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = KIBIBITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = KIBIBITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = KIBIBITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = KIBIBITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = KIBIBITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = KIBIBITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = KIBIBITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = KIBIBITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = KIBIBITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = KIBIBITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = KIBIBITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = KIBIBITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = KIBIBITS_IN_QBIT,
  /** One mebibit (Mibit). */
  MIBIT = KIBIBITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = KIBIBITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = KIBIBITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = KIBIBITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = KIBIBITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = KIBIBITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = KIBIBITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = KIBIBITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = KIBIBITS_IN_QIBIT,
}
