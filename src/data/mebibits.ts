/** Number of mebibits in one bit. */
export const MEBIBITS_IN_BIT = 9.5367431640625e-7;
/** Number of mebibits in one nibble. */
export const MEBIBITS_IN_NIBBLE = 0.000003814697265625;
/** Number of mebibits in one byte (B). */
export const MEBIBITS_IN_BYTE = 0.00000762939453125;
/** Number of mebibits in one kilobyte (kB). */
export const MEBIBITS_IN_KB = 0.00762939453125;
/** Number of mebibits in one megabyte (MB). */
export const MEBIBITS_IN_MB = 7.62939453125;
/** Number of mebibits in one gigabyte (GB). */
export const MEBIBITS_IN_GB = 7629.39453125;
/** Number of mebibits in one terabyte (TB). */
export const MEBIBITS_IN_TB = 7_629_394.53125;
/** Number of mebibits in one petabyte (PB). */
export const MEBIBITS_IN_PB = 7_629_394_531.25;
/** Number of mebibits in one exabyte (EB). */
export const MEBIBITS_IN_EB = 7_629_394_531_250;
/** Number of mebibits in one zettabyte (ZB). */
export const MEBIBITS_IN_ZB = 7_629_394_531_250_000;
/** Number of mebibits in one yottabyte (YB). */
export const MEBIBITS_IN_YB = 7.62939453125e18;
/** Number of mebibits in one ronnabyte (RB). */
export const MEBIBITS_IN_RB = 7.62939453125e21;
/** Number of mebibits in one quettabyte (QB). */
export const MEBIBITS_IN_QB = 7.62939453125e24;
/** Number of mebibits in one kibibyte (KiB). */
export const MEBIBITS_IN_KIB = 0.0078125;
/** Number of mebibits in one mebibyte (MiB). */
export const MEBIBITS_IN_MIB = 8;
/** Number of mebibits in one gibibyte (GiB). */
export const MEBIBITS_IN_GIB = 8192;
/** Number of mebibits in one tebibyte (TiB). */
export const MEBIBITS_IN_TIB = 8_388_608;
/** Number of mebibits in one pebibyte (PiB). */
export const MEBIBITS_IN_PIB = 8_589_934_592;
/** Number of mebibits in one exbibyte (EiB). */
export const MEBIBITS_IN_EIB = 8_796_093_022_208;
/** Number of mebibits in one zebibyte (ZiB). */
export const MEBIBITS_IN_ZIB = 9.007199254740992e15;
/** Number of mebibits in one yobibyte (YiB). */
export const MEBIBITS_IN_YIB = 9.223372036854776e18;
/** Number of mebibits in one robibyte (RiB). */
export const MEBIBITS_IN_RIB = 9.44473296573929e21;
/** Number of mebibits in one quebibyte (QiB). */
export const MEBIBITS_IN_QIB = 9.671406556917033e24;
/** Number of mebibits in one kilobit (kbit). */
export const MEBIBITS_IN_KBIT = 0.00095367431640625;
/** Number of mebibits in one megabit (Mbit). */
export const MEBIBITS_IN_MBIT = 0.95367431640625;
/** Number of mebibits in one gigabit (Gbit). */
export const MEBIBITS_IN_GBIT = 953.67431640625;
/** Number of mebibits in one terabit (Tbit). */
export const MEBIBITS_IN_TBIT = 953_674.31640625;
/** Number of mebibits in one petabit (Pbit). */
export const MEBIBITS_IN_PBIT = 953_674_316.40625;
/** Number of mebibits in one exabit (Ebit). */
export const MEBIBITS_IN_EBIT = 953_674_316_406.25;
/** Number of mebibits in one zettabit (Zbit). */
export const MEBIBITS_IN_ZBIT = 953_674_316_406_250;
/** Number of mebibits in one yottabit (Ybit). */
export const MEBIBITS_IN_YBIT = 9.5367431640625e17;
/** Number of mebibits in one ronnabit (Rbit). */
export const MEBIBITS_IN_RBIT = 9.5367431640625e20;
/** Number of mebibits in one quettabit (Qbit). */
export const MEBIBITS_IN_QBIT = 9.5367431640625e23;
/** Number of mebibits in one kibibit (Kibit). */
export const MEBIBITS_IN_KIBIT = 0.0009765625;
/** Number of mebibits in one gibibit (Gibit). */
export const MEBIBITS_IN_GIBIT = 1024;
/** Number of mebibits in one tebibit (Tibit). */
export const MEBIBITS_IN_TIBIT = 1_048_576;
/** Number of mebibits in one pebibit (Pibit). */
export const MEBIBITS_IN_PIBIT = 1_073_741_824;
/** Number of mebibits in one exbibit (Eibit). */
export const MEBIBITS_IN_EIBIT = 1_099_511_627_776;
/** Number of mebibits in one zebibit (Zibit). */
export const MEBIBITS_IN_ZIBIT = 1_125_899_906_842_624;
/** Number of mebibits in one yobibit (Yibit). */
export const MEBIBITS_IN_YIBIT = 1.152921504606847e18;
/** Number of mebibits in one robibit (Ribit). */
export const MEBIBITS_IN_RIBIT = 1.1805916207174113e21;
/** Number of mebibits in one quebibit (Qibit). */
export const MEBIBITS_IN_QIBIT = 1.2089258196146292e24;

/**
 * Data sizes expressed in mebibits.
 *
 * @example
 * ```ts
 * import { Mebibits } from "magic-numbers/data/mebibits";
 *
 * const factor = Mebibits.MB; // 7.62939453125
 * ```
 */
export enum Mebibits {
  /** One bit. */
  BIT = MEBIBITS_IN_BIT,
  /** One nibble. */
  NIBBLE = MEBIBITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = MEBIBITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = MEBIBITS_IN_KB,
  /** One megabyte (MB). */
  MB = MEBIBITS_IN_MB,
  /** One gigabyte (GB). */
  GB = MEBIBITS_IN_GB,
  /** One terabyte (TB). */
  TB = MEBIBITS_IN_TB,
  /** One petabyte (PB). */
  PB = MEBIBITS_IN_PB,
  /** One exabyte (EB). */
  EB = MEBIBITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = MEBIBITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = MEBIBITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = MEBIBITS_IN_RB,
  /** One quettabyte (QB). */
  QB = MEBIBITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = MEBIBITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = MEBIBITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = MEBIBITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = MEBIBITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = MEBIBITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = MEBIBITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = MEBIBITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = MEBIBITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = MEBIBITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = MEBIBITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = MEBIBITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = MEBIBITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = MEBIBITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = MEBIBITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = MEBIBITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = MEBIBITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = MEBIBITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = MEBIBITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = MEBIBITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = MEBIBITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = MEBIBITS_IN_KIBIT,
  /** One gibibit (Gibit). */
  GIBIT = MEBIBITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = MEBIBITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = MEBIBITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = MEBIBITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = MEBIBITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = MEBIBITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = MEBIBITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = MEBIBITS_IN_QIBIT,
}
