/** Number of gibibits in one bit. */
export const GIBIBITS_IN_BIT = 9.313225746154785e-10;
/** Number of gibibits in one nibble. */
export const GIBIBITS_IN_NIBBLE = 3.725290298461914e-9;
/** Number of gibibits in one byte (B). */
export const GIBIBITS_IN_BYTE = 7.450580596923828e-9;
/** Number of gibibits in one kilobyte (kB). */
export const GIBIBITS_IN_KB = 0.000007450580596923828;
/** Number of gibibits in one megabyte (MB). */
export const GIBIBITS_IN_MB = 0.007450580596923828;
/** Number of gibibits in one gigabyte (GB). */
export const GIBIBITS_IN_GB = 7.450580596923828;
/** Number of gibibits in one terabyte (TB). */
export const GIBIBITS_IN_TB = 7450.580596923828;
/** Number of gibibits in one petabyte (PB). */
export const GIBIBITS_IN_PB = 7_450_580.596923828;
/** Number of gibibits in one exabyte (EB). */
export const GIBIBITS_IN_EB = 7_450_580_596.923828;
/** Number of gibibits in one zettabyte (ZB). */
export const GIBIBITS_IN_ZB = 7_450_580_596_923.828;
/** Number of gibibits in one yottabyte (YB). */
export const GIBIBITS_IN_YB = 7_450_580_596_923_828;
/** Number of gibibits in one ronnabyte (RB). */
export const GIBIBITS_IN_RB = 7.450580596923828e18;
/** Number of gibibits in one quettabyte (QB). */
export const GIBIBITS_IN_QB = 7.450580596923828e21;
/** Number of gibibits in one kibibyte (KiB). */
export const GIBIBITS_IN_KIB = 0.00000762939453125;
/** Number of gibibits in one mebibyte (MiB). */
export const GIBIBITS_IN_MIB = 0.0078125;
/** Number of gibibits in one gibibyte (GiB). */
export const GIBIBITS_IN_GIB = 8;
/** Number of gibibits in one tebibyte (TiB). */
export const GIBIBITS_IN_TIB = 8192;
/** Number of gibibits in one pebibyte (PiB). */
export const GIBIBITS_IN_PIB = 8_388_608;
/** Number of gibibits in one exbibyte (EiB). */
export const GIBIBITS_IN_EIB = 8_589_934_592;
/** Number of gibibits in one zebibyte (ZiB). */
export const GIBIBITS_IN_ZIB = 8_796_093_022_208;
/** Number of gibibits in one yobibyte (YiB). */
export const GIBIBITS_IN_YIB = 9.007199254740992e15;
/** Number of gibibits in one robibyte (RiB). */
export const GIBIBITS_IN_RIB = 9.223372036854776e18;
/** Number of gibibits in one quebibyte (QiB). */
export const GIBIBITS_IN_QIB = 9.44473296573929e21;
/** Number of gibibits in one kilobit (kbit). */
export const GIBIBITS_IN_KBIT = 9.313225746154785e-7;
/** Number of gibibits in one megabit (Mbit). */
export const GIBIBITS_IN_MBIT = 0.0009313225746154785;
/** Number of gibibits in one gigabit (Gbit). */
export const GIBIBITS_IN_GBIT = 0.9313225746154785;
/** Number of gibibits in one terabit (Tbit). */
export const GIBIBITS_IN_TBIT = 931.3225746154785;
/** Number of gibibits in one petabit (Pbit). */
export const GIBIBITS_IN_PBIT = 931_322.5746154785;
/** Number of gibibits in one exabit (Ebit). */
export const GIBIBITS_IN_EBIT = 931_322_574.6154785;
/** Number of gibibits in one zettabit (Zbit). */
export const GIBIBITS_IN_ZBIT = 931_322_574_615.4785;
/** Number of gibibits in one yottabit (Ybit). */
export const GIBIBITS_IN_YBIT = 931_322_574_615_478.5;
/** Number of gibibits in one ronnabit (Rbit). */
export const GIBIBITS_IN_RBIT = 9.313225746154785e17;
/** Number of gibibits in one quettabit (Qbit). */
export const GIBIBITS_IN_QBIT = 9.313225746154785e20;
/** Number of gibibits in one kibibit (Kibit). */
export const GIBIBITS_IN_KIBIT = 9.5367431640625e-7;
/** Number of gibibits in one mebibit (Mibit). */
export const GIBIBITS_IN_MIBIT = 0.0009765625;
/** Number of gibibits in one tebibit (Tibit). */
export const GIBIBITS_IN_TIBIT = 1024;
/** Number of gibibits in one pebibit (Pibit). */
export const GIBIBITS_IN_PIBIT = 1_048_576;
/** Number of gibibits in one exbibit (Eibit). */
export const GIBIBITS_IN_EIBIT = 1_073_741_824;
/** Number of gibibits in one zebibit (Zibit). */
export const GIBIBITS_IN_ZIBIT = 1_099_511_627_776;
/** Number of gibibits in one yobibit (Yibit). */
export const GIBIBITS_IN_YIBIT = 1_125_899_906_842_624;
/** Number of gibibits in one robibit (Ribit). */
export const GIBIBITS_IN_RIBIT = 1.152921504606847e18;
/** Number of gibibits in one quebibit (Qibit). */
export const GIBIBITS_IN_QIBIT = 1.1805916207174113e21;

/**
 * Data sizes expressed in gibibits.
 *
 * @example
 * ```ts
 * import { Gibibits } from "magic-numbers/data/gibibits";
 *
 * const factor = Gibibits.GB; // 7.450580596923828
 * ```
 */
export enum Gibibits {
  /** One bit. */
  BIT = GIBIBITS_IN_BIT,
  /** One nibble. */
  NIBBLE = GIBIBITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = GIBIBITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = GIBIBITS_IN_KB,
  /** One megabyte (MB). */
  MB = GIBIBITS_IN_MB,
  /** One gigabyte (GB). */
  GB = GIBIBITS_IN_GB,
  /** One terabyte (TB). */
  TB = GIBIBITS_IN_TB,
  /** One petabyte (PB). */
  PB = GIBIBITS_IN_PB,
  /** One exabyte (EB). */
  EB = GIBIBITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = GIBIBITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = GIBIBITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = GIBIBITS_IN_RB,
  /** One quettabyte (QB). */
  QB = GIBIBITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = GIBIBITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = GIBIBITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = GIBIBITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = GIBIBITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = GIBIBITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = GIBIBITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = GIBIBITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = GIBIBITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = GIBIBITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = GIBIBITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = GIBIBITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = GIBIBITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = GIBIBITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = GIBIBITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = GIBIBITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = GIBIBITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = GIBIBITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = GIBIBITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = GIBIBITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = GIBIBITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = GIBIBITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = GIBIBITS_IN_MIBIT,
  /** One tebibit (Tibit). */
  TIBIT = GIBIBITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = GIBIBITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = GIBIBITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = GIBIBITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = GIBIBITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = GIBIBITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = GIBIBITS_IN_QIBIT,
}
