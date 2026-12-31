/** Number of exbibits in one bit. */
export const EXBIBITS_IN_BIT = 8.673617379884035e-19;
/** Number of exbibits in one nibble. */
export const EXBIBITS_IN_NIBBLE = 3.469446951953614e-18;
/** Number of exbibits in one byte (B). */
export const EXBIBITS_IN_BYTE = 6.938893903907228e-18;
/** Number of exbibits in one kilobyte (kB). */
export const EXBIBITS_IN_KB = 6.938893903907228e-15;
/** Number of exbibits in one megabyte (MB). */
export const EXBIBITS_IN_MB = 6.938893903907228e-12;
/** Number of exbibits in one gigabyte (GB). */
export const EXBIBITS_IN_GB = 6.938893903907228e-9;
/** Number of exbibits in one terabyte (TB). */
export const EXBIBITS_IN_TB = 0.000006938893903907228;
/** Number of exbibits in one petabyte (PB). */
export const EXBIBITS_IN_PB = 0.006938893903907228;
/** Number of exbibits in one exabyte (EB). */
export const EXBIBITS_IN_EB = 6.938893903907228;
/** Number of exbibits in one zettabyte (ZB). */
export const EXBIBITS_IN_ZB = 6938.893903907228;
/** Number of exbibits in one yottabyte (YB). */
export const EXBIBITS_IN_YB = 6_938_893.903907228;
/** Number of exbibits in one ronnabyte (RB). */
export const EXBIBITS_IN_RB = 6_938_893_903.907228;
/** Number of exbibits in one quettabyte (QB). */
export const EXBIBITS_IN_QB = 6_938_893_903_907.229;
/** Number of exbibits in one kibibyte (KiB). */
export const EXBIBITS_IN_KIB = 7.105427357601002e-15;
/** Number of exbibits in one mebibyte (MiB). */
export const EXBIBITS_IN_MIB = 7.275957614183426e-12;
/** Number of exbibits in one gibibyte (GiB). */
export const EXBIBITS_IN_GIB = 7.450580596923828e-9;
/** Number of exbibits in one tebibyte (TiB). */
export const EXBIBITS_IN_TIB = 0.00000762939453125;
/** Number of exbibits in one pebibyte (PiB). */
export const EXBIBITS_IN_PIB = 0.0078125;
/** Number of exbibits in one exbibyte (EiB). */
export const EXBIBITS_IN_EIB = 8;
/** Number of exbibits in one zebibyte (ZiB). */
export const EXBIBITS_IN_ZIB = 8192;
/** Number of exbibits in one yobibyte (YiB). */
export const EXBIBITS_IN_YIB = 8_388_608;
/** Number of exbibits in one robibyte (RiB). */
export const EXBIBITS_IN_RIB = 8_589_934_592;
/** Number of exbibits in one quebibyte (QiB). */
export const EXBIBITS_IN_QIB = 8_796_093_022_208;
/** Number of exbibits in one kilobit (kbit). */
export const EXBIBITS_IN_KBIT = 8.673617379884035e-16;
/** Number of exbibits in one megabit (Mbit). */
export const EXBIBITS_IN_MBIT = 8.673617379884035e-13;
/** Number of exbibits in one gigabit (Gbit). */
export const EXBIBITS_IN_GBIT = 8.673617379884035e-10;
/** Number of exbibits in one terabit (Tbit). */
export const EXBIBITS_IN_TBIT = 8.673617379884035e-7;
/** Number of exbibits in one petabit (Pbit). */
export const EXBIBITS_IN_PBIT = 0.0008673617379884035;
/** Number of exbibits in one exabit (Ebit). */
export const EXBIBITS_IN_EBIT = 0.8673617379884035;
/** Number of exbibits in one zettabit (Zbit). */
export const EXBIBITS_IN_ZBIT = 867.3617379884035;
/** Number of exbibits in one yottabit (Ybit). */
export const EXBIBITS_IN_YBIT = 867_361.7379884035;
/** Number of exbibits in one ronnabit (Rbit). */
export const EXBIBITS_IN_RBIT = 867_361_737.9884036;
/** Number of exbibits in one quettabit (Qbit). */
export const EXBIBITS_IN_QBIT = 867_361_737_988.4036;
/** Number of exbibits in one kibibit (Kibit). */
export const EXBIBITS_IN_KIBIT = 8.881784197001252e-16;
/** Number of exbibits in one mebibit (Mibit). */
export const EXBIBITS_IN_MIBIT = 9.094947017729282e-13;
/** Number of exbibits in one gibibit (Gibit). */
export const EXBIBITS_IN_GIBIT = 9.313225746154785e-10;
/** Number of exbibits in one tebibit (Tibit). */
export const EXBIBITS_IN_TIBIT = 9.5367431640625e-7;
/** Number of exbibits in one pebibit (Pibit). */
export const EXBIBITS_IN_PIBIT = 0.0009765625;
/** Number of exbibits in one zebibit (Zibit). */
export const EXBIBITS_IN_ZIBIT = 1024;
/** Number of exbibits in one yobibit (Yibit). */
export const EXBIBITS_IN_YIBIT = 1_048_576;
/** Number of exbibits in one robibit (Ribit). */
export const EXBIBITS_IN_RIBIT = 1_073_741_824;
/** Number of exbibits in one quebibit (Qibit). */
export const EXBIBITS_IN_QIBIT = 1_099_511_627_776;

/**
 * Data sizes expressed in exbibits.
 *
 * @example
 * ```ts
 * import { Exbibits } from "magic-numbers/data/exbibits";
 *
 * const factor = Exbibits.EB; // 6.938893903907228
 * ```
 */
export enum Exbibits {
  /** One bit. */
  BIT = EXBIBITS_IN_BIT,
  /** One nibble. */
  NIBBLE = EXBIBITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = EXBIBITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = EXBIBITS_IN_KB,
  /** One megabyte (MB). */
  MB = EXBIBITS_IN_MB,
  /** One gigabyte (GB). */
  GB = EXBIBITS_IN_GB,
  /** One terabyte (TB). */
  TB = EXBIBITS_IN_TB,
  /** One petabyte (PB). */
  PB = EXBIBITS_IN_PB,
  /** One exabyte (EB). */
  EB = EXBIBITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = EXBIBITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = EXBIBITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = EXBIBITS_IN_RB,
  /** One quettabyte (QB). */
  QB = EXBIBITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = EXBIBITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = EXBIBITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = EXBIBITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = EXBIBITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = EXBIBITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = EXBIBITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = EXBIBITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = EXBIBITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = EXBIBITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = EXBIBITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = EXBIBITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = EXBIBITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = EXBIBITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = EXBIBITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = EXBIBITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = EXBIBITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = EXBIBITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = EXBIBITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = EXBIBITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = EXBIBITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = EXBIBITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = EXBIBITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = EXBIBITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = EXBIBITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = EXBIBITS_IN_PIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = EXBIBITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = EXBIBITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = EXBIBITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = EXBIBITS_IN_QIBIT,
}
