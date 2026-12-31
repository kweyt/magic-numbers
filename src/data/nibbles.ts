/** Number of nibbles in one bit. */
export const NIBBLES_IN_BIT = 0.25;
/** Number of nibbles in one byte (B). */
export const NIBBLES_IN_BYTE = 2;
/** Number of nibbles in one kilobyte (kB). */
export const NIBBLES_IN_KB = 2000;
/** Number of nibbles in one megabyte (MB). */
export const NIBBLES_IN_MB = 2_000_000;
/** Number of nibbles in one gigabyte (GB). */
export const NIBBLES_IN_GB = 2_000_000_000;
/** Number of nibbles in one terabyte (TB). */
export const NIBBLES_IN_TB = 2_000_000_000_000;
/** Number of nibbles in one petabyte (PB). */
export const NIBBLES_IN_PB = 2_000_000_000_000_000;
/** Number of nibbles in one exabyte (EB). */
export const NIBBLES_IN_EB = 2e18;
/** Number of nibbles in one zettabyte (ZB). */
export const NIBBLES_IN_ZB = 2e21;
/** Number of nibbles in one yottabyte (YB). */
export const NIBBLES_IN_YB = 2e24;
/** Number of nibbles in one ronnabyte (RB). */
export const NIBBLES_IN_RB = 2e27;
/** Number of nibbles in one quettabyte (QB). */
export const NIBBLES_IN_QB = 2e30;
/** Number of nibbles in one kibibyte (KiB). */
export const NIBBLES_IN_KIB = 2048;
/** Number of nibbles in one mebibyte (MiB). */
export const NIBBLES_IN_MIB = 2_097_152;
/** Number of nibbles in one gibibyte (GiB). */
export const NIBBLES_IN_GIB = 2_147_483_648;
/** Number of nibbles in one tebibyte (TiB). */
export const NIBBLES_IN_TIB = 2_199_023_255_552;
/** Number of nibbles in one pebibyte (PiB). */
export const NIBBLES_IN_PIB = 2_251_799_813_685_248;
/** Number of nibbles in one exbibyte (EiB). */
export const NIBBLES_IN_EIB = 2.305843009213694e18;
/** Number of nibbles in one zebibyte (ZiB). */
export const NIBBLES_IN_ZIB = 2.3611832414348226e21;
/** Number of nibbles in one yobibyte (YiB). */
export const NIBBLES_IN_YIB = 2.4178516392292583e24;
/** Number of nibbles in one robibyte (RiB). */
export const NIBBLES_IN_RIB = 2.4758800785707605e27;
/** Number of nibbles in one quebibyte (QiB). */
export const NIBBLES_IN_QIB = 2.535301200456459e30;
/** Number of nibbles in one kilobit (kbit). */
export const NIBBLES_IN_KBIT = 250;
/** Number of nibbles in one megabit (Mbit). */
export const NIBBLES_IN_MBIT = 250_000;
/** Number of nibbles in one gigabit (Gbit). */
export const NIBBLES_IN_GBIT = 250_000_000;
/** Number of nibbles in one terabit (Tbit). */
export const NIBBLES_IN_TBIT = 250_000_000_000;
/** Number of nibbles in one petabit (Pbit). */
export const NIBBLES_IN_PBIT = 250_000_000_000_000;
/** Number of nibbles in one exabit (Ebit). */
export const NIBBLES_IN_EBIT = 2.5e17;
/** Number of nibbles in one zettabit (Zbit). */
export const NIBBLES_IN_ZBIT = 2.5e20;
/** Number of nibbles in one yottabit (Ybit). */
export const NIBBLES_IN_YBIT = 2.5e23;
/** Number of nibbles in one ronnabit (Rbit). */
export const NIBBLES_IN_RBIT = 2.5e26;
/** Number of nibbles in one quettabit (Qbit). */
export const NIBBLES_IN_QBIT = 2.5e29;
/** Number of nibbles in one kibibit (Kibit). */
export const NIBBLES_IN_KIBIT = 256;
/** Number of nibbles in one mebibit (Mibit). */
export const NIBBLES_IN_MIBIT = 262_144;
/** Number of nibbles in one gibibit (Gibit). */
export const NIBBLES_IN_GIBIT = 268_435_456;
/** Number of nibbles in one tebibit (Tibit). */
export const NIBBLES_IN_TIBIT = 274_877_906_944;
/** Number of nibbles in one pebibit (Pibit). */
export const NIBBLES_IN_PIBIT = 281_474_976_710_656;
/** Number of nibbles in one exbibit (Eibit). */
export const NIBBLES_IN_EIBIT = 2.8823037615171174e17;
/** Number of nibbles in one zebibit (Zibit). */
export const NIBBLES_IN_ZIBIT = 2.9514790517935283e20;
/** Number of nibbles in one yobibit (Yibit). */
export const NIBBLES_IN_YIBIT = 3.022314549036573e23;
/** Number of nibbles in one robibit (Ribit). */
export const NIBBLES_IN_RIBIT = 3.094850098213451e26;
/** Number of nibbles in one quebibit (Qibit). */
export const NIBBLES_IN_QIBIT = 3.1691265005705735e29;

/**
 * Data sizes expressed in nibbles.
 *
 * @example
 * ```ts
 * import { Nibbles } from "magic-numbers/data/nibbles";
 *
 * const factor = Nibbles.BYTE; // 2
 * ```
 */
export enum Nibbles {
  /** One bit. */
  BIT = NIBBLES_IN_BIT,
  /** One byte (B). */
  BYTE = NIBBLES_IN_BYTE,
  /** One kilobyte (kB). */
  KB = NIBBLES_IN_KB,
  /** One megabyte (MB). */
  MB = NIBBLES_IN_MB,
  /** One gigabyte (GB). */
  GB = NIBBLES_IN_GB,
  /** One terabyte (TB). */
  TB = NIBBLES_IN_TB,
  /** One petabyte (PB). */
  PB = NIBBLES_IN_PB,
  /** One exabyte (EB). */
  EB = NIBBLES_IN_EB,
  /** One zettabyte (ZB). */
  ZB = NIBBLES_IN_ZB,
  /** One yottabyte (YB). */
  YB = NIBBLES_IN_YB,
  /** One ronnabyte (RB). */
  RB = NIBBLES_IN_RB,
  /** One quettabyte (QB). */
  QB = NIBBLES_IN_QB,
  /** One kibibyte (KiB). */
  KIB = NIBBLES_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = NIBBLES_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = NIBBLES_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = NIBBLES_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = NIBBLES_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = NIBBLES_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = NIBBLES_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = NIBBLES_IN_YIB,
  /** One robibyte (RiB). */
  RIB = NIBBLES_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = NIBBLES_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = NIBBLES_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = NIBBLES_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = NIBBLES_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = NIBBLES_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = NIBBLES_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = NIBBLES_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = NIBBLES_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = NIBBLES_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = NIBBLES_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = NIBBLES_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = NIBBLES_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = NIBBLES_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = NIBBLES_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = NIBBLES_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = NIBBLES_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = NIBBLES_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = NIBBLES_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = NIBBLES_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = NIBBLES_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = NIBBLES_IN_QIBIT,
}
