/** Number of tebibits in one bit. */
export const TEBIBITS_IN_BIT = 9.094947017729282e-13;
/** Number of tebibits in one nibble. */
export const TEBIBITS_IN_NIBBLE = 3.637978807091713e-12;
/** Number of tebibits in one byte (B). */
export const TEBIBITS_IN_BYTE = 7.275957614183426e-12;
/** Number of tebibits in one kilobyte (kB). */
export const TEBIBITS_IN_KB = 7.275957614183426e-9;
/** Number of tebibits in one megabyte (MB). */
export const TEBIBITS_IN_MB = 0.000007275957614183426;
/** Number of tebibits in one gigabyte (GB). */
export const TEBIBITS_IN_GB = 0.007275957614183426;
/** Number of tebibits in one terabyte (TB). */
export const TEBIBITS_IN_TB = 7.275957614183426;
/** Number of tebibits in one petabyte (PB). */
export const TEBIBITS_IN_PB = 7275.957614183426;
/** Number of tebibits in one exabyte (EB). */
export const TEBIBITS_IN_EB = 7_275_957.614183426;
/** Number of tebibits in one zettabyte (ZB). */
export const TEBIBITS_IN_ZB = 7_275_957_614.183426;
/** Number of tebibits in one yottabyte (YB). */
export const TEBIBITS_IN_YB = 7_275_957_614_183.426;
/** Number of tebibits in one ronnabyte (RB). */
export const TEBIBITS_IN_RB = 7_275_957_614_183_426;
/** Number of tebibits in one quettabyte (QB). */
export const TEBIBITS_IN_QB = 7.275957614183426e18;
/** Number of tebibits in one kibibyte (KiB). */
export const TEBIBITS_IN_KIB = 7.450580596923828e-9;
/** Number of tebibits in one mebibyte (MiB). */
export const TEBIBITS_IN_MIB = 0.00000762939453125;
/** Number of tebibits in one gibibyte (GiB). */
export const TEBIBITS_IN_GIB = 0.0078125;
/** Number of tebibits in one tebibyte (TiB). */
export const TEBIBITS_IN_TIB = 8;
/** Number of tebibits in one pebibyte (PiB). */
export const TEBIBITS_IN_PIB = 8192;
/** Number of tebibits in one exbibyte (EiB). */
export const TEBIBITS_IN_EIB = 8_388_608;
/** Number of tebibits in one zebibyte (ZiB). */
export const TEBIBITS_IN_ZIB = 8_589_934_592;
/** Number of tebibits in one yobibyte (YiB). */
export const TEBIBITS_IN_YIB = 8_796_093_022_208;
/** Number of tebibits in one robibyte (RiB). */
export const TEBIBITS_IN_RIB = 9.007199254740992e15;
/** Number of tebibits in one quebibyte (QiB). */
export const TEBIBITS_IN_QIB = 9.223372036854776e18;
/** Number of tebibits in one kilobit (kbit). */
export const TEBIBITS_IN_KBIT = 9.094947017729282e-10;
/** Number of tebibits in one megabit (Mbit). */
export const TEBIBITS_IN_MBIT = 9.094947017729282e-7;
/** Number of tebibits in one gigabit (Gbit). */
export const TEBIBITS_IN_GBIT = 0.0009094947017729282;
/** Number of tebibits in one terabit (Tbit). */
export const TEBIBITS_IN_TBIT = 0.9094947017729282;
/** Number of tebibits in one petabit (Pbit). */
export const TEBIBITS_IN_PBIT = 909.4947017729282;
/** Number of tebibits in one exabit (Ebit). */
export const TEBIBITS_IN_EBIT = 909_494.7017729282;
/** Number of tebibits in one zettabit (Zbit). */
export const TEBIBITS_IN_ZBIT = 909_494_701.7729282;
/** Number of tebibits in one yottabit (Ybit). */
export const TEBIBITS_IN_YBIT = 909_494_701_772.9282;
/** Number of tebibits in one ronnabit (Rbit). */
export const TEBIBITS_IN_RBIT = 909_494_701_772_928.25;
/** Number of tebibits in one quettabit (Qbit). */
export const TEBIBITS_IN_QBIT = 9.094947017729283e17;
/** Number of tebibits in one kibibit (Kibit). */
export const TEBIBITS_IN_KIBIT = 9.313225746154785e-10;
/** Number of tebibits in one mebibit (Mibit). */
export const TEBIBITS_IN_MIBIT = 9.5367431640625e-7;
/** Number of tebibits in one gibibit (Gibit). */
export const TEBIBITS_IN_GIBIT = 0.0009765625;
/** Number of tebibits in one pebibit (Pibit). */
export const TEBIBITS_IN_PIBIT = 1024;
/** Number of tebibits in one exbibit (Eibit). */
export const TEBIBITS_IN_EIBIT = 1_048_576;
/** Number of tebibits in one zebibit (Zibit). */
export const TEBIBITS_IN_ZIBIT = 1_073_741_824;
/** Number of tebibits in one yobibit (Yibit). */
export const TEBIBITS_IN_YIBIT = 1_099_511_627_776;
/** Number of tebibits in one robibit (Ribit). */
export const TEBIBITS_IN_RIBIT = 1_125_899_906_842_624;
/** Number of tebibits in one quebibit (Qibit). */
export const TEBIBITS_IN_QIBIT = 1.152921504606847e18;

/**
 * Data sizes expressed in tebibits.
 *
 * @example
 * ```ts
 * import { Tebibits } from "magic-numbers/data/tebibits";
 *
 * const factor = Tebibits.TB; // 7.275957614183426
 * ```
 */
export enum Tebibits {
  /** One bit. */
  BIT = TEBIBITS_IN_BIT,
  /** One nibble. */
  NIBBLE = TEBIBITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = TEBIBITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = TEBIBITS_IN_KB,
  /** One megabyte (MB). */
  MB = TEBIBITS_IN_MB,
  /** One gigabyte (GB). */
  GB = TEBIBITS_IN_GB,
  /** One terabyte (TB). */
  TB = TEBIBITS_IN_TB,
  /** One petabyte (PB). */
  PB = TEBIBITS_IN_PB,
  /** One exabyte (EB). */
  EB = TEBIBITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = TEBIBITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = TEBIBITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = TEBIBITS_IN_RB,
  /** One quettabyte (QB). */
  QB = TEBIBITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = TEBIBITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = TEBIBITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = TEBIBITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = TEBIBITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = TEBIBITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = TEBIBITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = TEBIBITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = TEBIBITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = TEBIBITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = TEBIBITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = TEBIBITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = TEBIBITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = TEBIBITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = TEBIBITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = TEBIBITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = TEBIBITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = TEBIBITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = TEBIBITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = TEBIBITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = TEBIBITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = TEBIBITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = TEBIBITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = TEBIBITS_IN_GIBIT,
  /** One pebibit (Pibit). */
  PIBIT = TEBIBITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = TEBIBITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = TEBIBITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = TEBIBITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = TEBIBITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = TEBIBITS_IN_QIBIT,
}
