/** Number of zebibits in one bit. */
export const ZEBIBITS_IN_BIT = 8.470329472543003e-22;
/** Number of zebibits in one nibble. */
export const ZEBIBITS_IN_NIBBLE = 3.3881317890172014e-21;
/** Number of zebibits in one byte (B). */
export const ZEBIBITS_IN_BYTE = 6.776263578034403e-21;
/** Number of zebibits in one kilobyte (kB). */
export const ZEBIBITS_IN_KB = 6.776263578034403e-18;
/** Number of zebibits in one megabyte (MB). */
export const ZEBIBITS_IN_MB = 6.776263578034403e-15;
/** Number of zebibits in one gigabyte (GB). */
export const ZEBIBITS_IN_GB = 6.776263578034403e-12;
/** Number of zebibits in one terabyte (TB). */
export const ZEBIBITS_IN_TB = 6.776263578034403e-9;
/** Number of zebibits in one petabyte (PB). */
export const ZEBIBITS_IN_PB = 0.000006776263578034403;
/** Number of zebibits in one exabyte (EB). */
export const ZEBIBITS_IN_EB = 0.006776263578034403;
/** Number of zebibits in one zettabyte (ZB). */
export const ZEBIBITS_IN_ZB = 6.776263578034403;
/** Number of zebibits in one yottabyte (YB). */
export const ZEBIBITS_IN_YB = 6776.263578034403;
/** Number of zebibits in one ronnabyte (RB). */
export const ZEBIBITS_IN_RB = 6_776_263.578034403;
/** Number of zebibits in one quettabyte (QB). */
export const ZEBIBITS_IN_QB = 6_776_263_578.034403;
/** Number of zebibits in one kibibyte (KiB). */
export const ZEBIBITS_IN_KIB = 6.938893903907228e-18;
/** Number of zebibits in one mebibyte (MiB). */
export const ZEBIBITS_IN_MIB = 7.105427357601002e-15;
/** Number of zebibits in one gibibyte (GiB). */
export const ZEBIBITS_IN_GIB = 7.275957614183426e-12;
/** Number of zebibits in one tebibyte (TiB). */
export const ZEBIBITS_IN_TIB = 7.450580596923828e-9;
/** Number of zebibits in one pebibyte (PiB). */
export const ZEBIBITS_IN_PIB = 0.00000762939453125;
/** Number of zebibits in one exbibyte (EiB). */
export const ZEBIBITS_IN_EIB = 0.0078125;
/** Number of zebibits in one zebibyte (ZiB). */
export const ZEBIBITS_IN_ZIB = 8;
/** Number of zebibits in one yobibyte (YiB). */
export const ZEBIBITS_IN_YIB = 8192;
/** Number of zebibits in one robibyte (RiB). */
export const ZEBIBITS_IN_RIB = 8_388_608;
/** Number of zebibits in one quebibyte (QiB). */
export const ZEBIBITS_IN_QIB = 8_589_934_592;
/** Number of zebibits in one kilobit (kbit). */
export const ZEBIBITS_IN_KBIT = 8.470329472543003e-19;
/** Number of zebibits in one megabit (Mbit). */
export const ZEBIBITS_IN_MBIT = 8.470329472543003e-16;
/** Number of zebibits in one gigabit (Gbit). */
export const ZEBIBITS_IN_GBIT = 8.470329472543003e-13;
/** Number of zebibits in one terabit (Tbit). */
export const ZEBIBITS_IN_TBIT = 8.470329472543003e-10;
/** Number of zebibits in one petabit (Pbit). */
export const ZEBIBITS_IN_PBIT = 8.470329472543003e-7;
/** Number of zebibits in one exabit (Ebit). */
export const ZEBIBITS_IN_EBIT = 0.0008470329472543003;
/** Number of zebibits in one zettabit (Zbit). */
export const ZEBIBITS_IN_ZBIT = 0.8470329472543003;
/** Number of zebibits in one yottabit (Ybit). */
export const ZEBIBITS_IN_YBIT = 847.0329472543003;
/** Number of zebibits in one ronnabit (Rbit). */
export const ZEBIBITS_IN_RBIT = 847_032.9472543004;
/** Number of zebibits in one quettabit (Qbit). */
export const ZEBIBITS_IN_QBIT = 847_032_947.2543004;
/** Number of zebibits in one kibibit (Kibit). */
export const ZEBIBITS_IN_KIBIT = 8.673617379884035e-19;
/** Number of zebibits in one mebibit (Mibit). */
export const ZEBIBITS_IN_MIBIT = 8.881784197001252e-16;
/** Number of zebibits in one gibibit (Gibit). */
export const ZEBIBITS_IN_GIBIT = 9.094947017729282e-13;
/** Number of zebibits in one tebibit (Tibit). */
export const ZEBIBITS_IN_TIBIT = 9.313225746154785e-10;
/** Number of zebibits in one pebibit (Pibit). */
export const ZEBIBITS_IN_PIBIT = 9.5367431640625e-7;
/** Number of zebibits in one exbibit (Eibit). */
export const ZEBIBITS_IN_EIBIT = 0.0009765625;
/** Number of zebibits in one yobibit (Yibit). */
export const ZEBIBITS_IN_YIBIT = 1024;
/** Number of zebibits in one robibit (Ribit). */
export const ZEBIBITS_IN_RIBIT = 1_048_576;
/** Number of zebibits in one quebibit (Qibit). */
export const ZEBIBITS_IN_QIBIT = 1_073_741_824;

/**
 * Data sizes expressed in zebibits.
 *
 * @example
 * ```ts
 * import { Zebibits } from "magic-numbers/data/zebibits";
 *
 * const factor = Zebibits.ZB; // 6.776263578034403
 * ```
 */
export enum Zebibits {
  /** One bit. */
  BIT = ZEBIBITS_IN_BIT,
  /** One nibble. */
  NIBBLE = ZEBIBITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = ZEBIBITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = ZEBIBITS_IN_KB,
  /** One megabyte (MB). */
  MB = ZEBIBITS_IN_MB,
  /** One gigabyte (GB). */
  GB = ZEBIBITS_IN_GB,
  /** One terabyte (TB). */
  TB = ZEBIBITS_IN_TB,
  /** One petabyte (PB). */
  PB = ZEBIBITS_IN_PB,
  /** One exabyte (EB). */
  EB = ZEBIBITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = ZEBIBITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = ZEBIBITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = ZEBIBITS_IN_RB,
  /** One quettabyte (QB). */
  QB = ZEBIBITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = ZEBIBITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = ZEBIBITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = ZEBIBITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = ZEBIBITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = ZEBIBITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = ZEBIBITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = ZEBIBITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = ZEBIBITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = ZEBIBITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = ZEBIBITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = ZEBIBITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = ZEBIBITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = ZEBIBITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = ZEBIBITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = ZEBIBITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = ZEBIBITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = ZEBIBITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = ZEBIBITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = ZEBIBITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = ZEBIBITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = ZEBIBITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = ZEBIBITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = ZEBIBITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = ZEBIBITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = ZEBIBITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = ZEBIBITS_IN_EIBIT,
  /** One yobibit (Yibit). */
  YIBIT = ZEBIBITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = ZEBIBITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = ZEBIBITS_IN_QIBIT,
}
