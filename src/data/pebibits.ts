/** Number of pebibits in one bit. */
export const PEBIBITS_IN_BIT = 8.881784197001252e-16;
/** Number of pebibits in one nibble. */
export const PEBIBITS_IN_NIBBLE = 3.552713678800501e-15;
/** Number of pebibits in one byte (B). */
export const PEBIBITS_IN_BYTE = 7.105427357601002e-15;
/** Number of pebibits in one kilobyte (kB). */
export const PEBIBITS_IN_KB = 7.105427357601002e-12;
/** Number of pebibits in one megabyte (MB). */
export const PEBIBITS_IN_MB = 7.105427357601002e-9;
/** Number of pebibits in one gigabyte (GB). */
export const PEBIBITS_IN_GB = 0.000007105427357601002;
/** Number of pebibits in one terabyte (TB). */
export const PEBIBITS_IN_TB = 0.007105427357601002;
/** Number of pebibits in one petabyte (PB). */
export const PEBIBITS_IN_PB = 7.105427357601002;
/** Number of pebibits in one exabyte (EB). */
export const PEBIBITS_IN_EB = 7105.427357601002;
/** Number of pebibits in one zettabyte (ZB). */
export const PEBIBITS_IN_ZB = 7_105_427.357601002;
/** Number of pebibits in one yottabyte (YB). */
export const PEBIBITS_IN_YB = 7_105_427_357.601002;
/** Number of pebibits in one ronnabyte (RB). */
export const PEBIBITS_IN_RB = 7_105_427_357_601.002;
/** Number of pebibits in one quettabyte (QB). */
export const PEBIBITS_IN_QB = 7_105_427_357_601_002;
/** Number of pebibits in one kibibyte (KiB). */
export const PEBIBITS_IN_KIB = 7.275957614183426e-12;
/** Number of pebibits in one mebibyte (MiB). */
export const PEBIBITS_IN_MIB = 7.450580596923828e-9;
/** Number of pebibits in one gibibyte (GiB). */
export const PEBIBITS_IN_GIB = 0.00000762939453125;
/** Number of pebibits in one tebibyte (TiB). */
export const PEBIBITS_IN_TIB = 0.0078125;
/** Number of pebibits in one pebibyte (PiB). */
export const PEBIBITS_IN_PIB = 8;
/** Number of pebibits in one exbibyte (EiB). */
export const PEBIBITS_IN_EIB = 8192;
/** Number of pebibits in one zebibyte (ZiB). */
export const PEBIBITS_IN_ZIB = 8_388_608;
/** Number of pebibits in one yobibyte (YiB). */
export const PEBIBITS_IN_YIB = 8_589_934_592;
/** Number of pebibits in one robibyte (RiB). */
export const PEBIBITS_IN_RIB = 8_796_093_022_208;
/** Number of pebibits in one quebibyte (QiB). */
export const PEBIBITS_IN_QIB = 9.007199254740992e15;
/** Number of pebibits in one kilobit (kbit). */
export const PEBIBITS_IN_KBIT = 8.881784197001252e-13;
/** Number of pebibits in one megabit (Mbit). */
export const PEBIBITS_IN_MBIT = 8.881784197001252e-10;
/** Number of pebibits in one gigabit (Gbit). */
export const PEBIBITS_IN_GBIT = 8.881784197001252e-7;
/** Number of pebibits in one terabit (Tbit). */
export const PEBIBITS_IN_TBIT = 0.0008881784197001252;
/** Number of pebibits in one petabit (Pbit). */
export const PEBIBITS_IN_PBIT = 0.8881784197001252;
/** Number of pebibits in one exabit (Ebit). */
export const PEBIBITS_IN_EBIT = 888.1784197001252;
/** Number of pebibits in one zettabit (Zbit). */
export const PEBIBITS_IN_ZBIT = 888_178.4197001252;
/** Number of pebibits in one yottabit (Ybit). */
export const PEBIBITS_IN_YBIT = 888_178_419.7001252;
/** Number of pebibits in one ronnabit (Rbit). */
export const PEBIBITS_IN_RBIT = 888_178_419_700.1252;
/** Number of pebibits in one quettabit (Qbit). */
export const PEBIBITS_IN_QBIT = 888_178_419_700_125.25;
/** Number of pebibits in one kibibit (Kibit). */
export const PEBIBITS_IN_KIBIT = 9.094947017729282e-13;
/** Number of pebibits in one mebibit (Mibit). */
export const PEBIBITS_IN_MIBIT = 9.313225746154785e-10;
/** Number of pebibits in one gibibit (Gibit). */
export const PEBIBITS_IN_GIBIT = 9.5367431640625e-7;
/** Number of pebibits in one tebibit (Tibit). */
export const PEBIBITS_IN_TIBIT = 0.0009765625;
/** Number of pebibits in one exbibit (Eibit). */
export const PEBIBITS_IN_EIBIT = 1024;
/** Number of pebibits in one zebibit (Zibit). */
export const PEBIBITS_IN_ZIBIT = 1_048_576;
/** Number of pebibits in one yobibit (Yibit). */
export const PEBIBITS_IN_YIBIT = 1_073_741_824;
/** Number of pebibits in one robibit (Ribit). */
export const PEBIBITS_IN_RIBIT = 1_099_511_627_776;
/** Number of pebibits in one quebibit (Qibit). */
export const PEBIBITS_IN_QIBIT = 1_125_899_906_842_624;

/**
 * Data sizes expressed in pebibits.
 *
 * @example
 * ```ts
 * import { Pebibits } from "magic-numbers/data/pebibits";
 *
 * const factor = Pebibits.PB; // 7.105427357601002
 * ```
 */
export enum Pebibits {
  /** One bit. */
  BIT = PEBIBITS_IN_BIT,
  /** One nibble. */
  NIBBLE = PEBIBITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = PEBIBITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = PEBIBITS_IN_KB,
  /** One megabyte (MB). */
  MB = PEBIBITS_IN_MB,
  /** One gigabyte (GB). */
  GB = PEBIBITS_IN_GB,
  /** One terabyte (TB). */
  TB = PEBIBITS_IN_TB,
  /** One petabyte (PB). */
  PB = PEBIBITS_IN_PB,
  /** One exabyte (EB). */
  EB = PEBIBITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = PEBIBITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = PEBIBITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = PEBIBITS_IN_RB,
  /** One quettabyte (QB). */
  QB = PEBIBITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = PEBIBITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = PEBIBITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = PEBIBITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = PEBIBITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = PEBIBITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = PEBIBITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = PEBIBITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = PEBIBITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = PEBIBITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = PEBIBITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = PEBIBITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = PEBIBITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = PEBIBITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = PEBIBITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = PEBIBITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = PEBIBITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = PEBIBITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = PEBIBITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = PEBIBITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = PEBIBITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = PEBIBITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = PEBIBITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = PEBIBITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = PEBIBITS_IN_TIBIT,
  /** One exbibit (Eibit). */
  EIBIT = PEBIBITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = PEBIBITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = PEBIBITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = PEBIBITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = PEBIBITS_IN_QIBIT,
}
