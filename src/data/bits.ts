/** Number of bits in one nibble. */
export const BITS_IN_NIBBLE = 4;
/** Number of bits in one byte (B). */
export const BITS_IN_BYTE = 8;
/** Number of bits in one kilobyte (kB). */
export const BITS_IN_KB = 8000;
/** Number of bits in one megabyte (MB). */
export const BITS_IN_MB = 8_000_000;
/** Number of bits in one gigabyte (GB). */
export const BITS_IN_GB = 8_000_000_000;
/** Number of bits in one terabyte (TB). */
export const BITS_IN_TB = 8_000_000_000_000;
/** Number of bits in one petabyte (PB). */
export const BITS_IN_PB = 8_000_000_000_000_000;
/** Number of bits in one exabyte (EB). */
export const BITS_IN_EB = 8e18;
/** Number of bits in one zettabyte (ZB). */
export const BITS_IN_ZB = 8e21;
/** Number of bits in one yottabyte (YB). */
export const BITS_IN_YB = 8e24;
/** Number of bits in one ronnabyte (RB). */
export const BITS_IN_RB = 8e27;
/** Number of bits in one quettabyte (QB). */
export const BITS_IN_QB = 8e30;
/** Number of bits in one kibibyte (KiB). */
export const BITS_IN_KIB = 8192;
/** Number of bits in one mebibyte (MiB). */
export const BITS_IN_MIB = 8_388_608;
/** Number of bits in one gibibyte (GiB). */
export const BITS_IN_GIB = 8_589_934_592;
/** Number of bits in one tebibyte (TiB). */
export const BITS_IN_TIB = 8_796_093_022_208;
/** Number of bits in one pebibyte (PiB). */
export const BITS_IN_PIB = 9.007199254740992e15;
/** Number of bits in one exbibyte (EiB). */
export const BITS_IN_EIB = 9.223372036854776e18;
/** Number of bits in one zebibyte (ZiB). */
export const BITS_IN_ZIB = 9.44473296573929e21;
/** Number of bits in one yobibyte (YiB). */
export const BITS_IN_YIB = 9.671406556917033e24;
/** Number of bits in one robibyte (RiB). */
export const BITS_IN_RIB = 9.903520314283042e27;
/** Number of bits in one quebibyte (QiB). */
export const BITS_IN_QIB = 1.0141204801825835e31;
/** Number of bits in one kilobit (kbit). */
export const BITS_IN_KBIT = 1000;
/** Number of bits in one megabit (Mbit). */
export const BITS_IN_MBIT = 1_000_000;
/** Number of bits in one gigabit (Gbit). */
export const BITS_IN_GBIT = 1_000_000_000;
/** Number of bits in one terabit (Tbit). */
export const BITS_IN_TBIT = 1_000_000_000_000;
/** Number of bits in one petabit (Pbit). */
export const BITS_IN_PBIT = 1_000_000_000_000_000;
/** Number of bits in one exabit (Ebit). */
export const BITS_IN_EBIT = 1e18;
/** Number of bits in one zettabit (Zbit). */
export const BITS_IN_ZBIT = 1e21;
/** Number of bits in one yottabit (Ybit). */
export const BITS_IN_YBIT = 1e24;
/** Number of bits in one ronnabit (Rbit). */
export const BITS_IN_RBIT = 1e27;
/** Number of bits in one quettabit (Qbit). */
export const BITS_IN_QBIT = 1e30;
/** Number of bits in one kibibit (Kibit). */
export const BITS_IN_KIBIT = 1024;
/** Number of bits in one mebibit (Mibit). */
export const BITS_IN_MIBIT = 1_048_576;
/** Number of bits in one gibibit (Gibit). */
export const BITS_IN_GIBIT = 1_073_741_824;
/** Number of bits in one tebibit (Tibit). */
export const BITS_IN_TIBIT = 1_099_511_627_776;
/** Number of bits in one pebibit (Pibit). */
export const BITS_IN_PIBIT = 1_125_899_906_842_624;
/** Number of bits in one exbibit (Eibit). */
export const BITS_IN_EIBIT = 1.152921504606847e18;
/** Number of bits in one zebibit (Zibit). */
export const BITS_IN_ZIBIT = 1.1805916207174113e21;
/** Number of bits in one yobibit (Yibit). */
export const BITS_IN_YIBIT = 1.2089258196146292e24;
/** Number of bits in one robibit (Ribit). */
export const BITS_IN_RIBIT = 1.2379400392853803e27;
/** Number of bits in one quebibit (Qibit). */
export const BITS_IN_QIBIT = 1.2676506002282294e30;

/**
 * Data sizes expressed in bits.
 *
 * @example
 * ```ts
 * import { Bits } from "magic-numbers/data/bits";
 *
 * const factor = Bits.NIBBLE; // 4
 * ```
 */
export enum Bits {
  /** One nibble. */
  NIBBLE = BITS_IN_NIBBLE,
  /** One byte (B). */
  BYTE = BITS_IN_BYTE,
  /** One kilobyte (kB). */
  KB = BITS_IN_KB,
  /** One megabyte (MB). */
  MB = BITS_IN_MB,
  /** One gigabyte (GB). */
  GB = BITS_IN_GB,
  /** One terabyte (TB). */
  TB = BITS_IN_TB,
  /** One petabyte (PB). */
  PB = BITS_IN_PB,
  /** One exabyte (EB). */
  EB = BITS_IN_EB,
  /** One zettabyte (ZB). */
  ZB = BITS_IN_ZB,
  /** One yottabyte (YB). */
  YB = BITS_IN_YB,
  /** One ronnabyte (RB). */
  RB = BITS_IN_RB,
  /** One quettabyte (QB). */
  QB = BITS_IN_QB,
  /** One kibibyte (KiB). */
  KIB = BITS_IN_KIB,
  /** One mebibyte (MiB). */
  MIB = BITS_IN_MIB,
  /** One gibibyte (GiB). */
  GIB = BITS_IN_GIB,
  /** One tebibyte (TiB). */
  TIB = BITS_IN_TIB,
  /** One pebibyte (PiB). */
  PIB = BITS_IN_PIB,
  /** One exbibyte (EiB). */
  EIB = BITS_IN_EIB,
  /** One zebibyte (ZiB). */
  ZIB = BITS_IN_ZIB,
  /** One yobibyte (YiB). */
  YIB = BITS_IN_YIB,
  /** One robibyte (RiB). */
  RIB = BITS_IN_RIB,
  /** One quebibyte (QiB). */
  QIB = BITS_IN_QIB,
  /** One kilobit (kbit). */
  KBIT = BITS_IN_KBIT,
  /** One megabit (Mbit). */
  MBIT = BITS_IN_MBIT,
  /** One gigabit (Gbit). */
  GBIT = BITS_IN_GBIT,
  /** One terabit (Tbit). */
  TBIT = BITS_IN_TBIT,
  /** One petabit (Pbit). */
  PBIT = BITS_IN_PBIT,
  /** One exabit (Ebit). */
  EBIT = BITS_IN_EBIT,
  /** One zettabit (Zbit). */
  ZBIT = BITS_IN_ZBIT,
  /** One yottabit (Ybit). */
  YBIT = BITS_IN_YBIT,
  /** One ronnabit (Rbit). */
  RBIT = BITS_IN_RBIT,
  /** One quettabit (Qbit). */
  QBIT = BITS_IN_QBIT,
  /** One kibibit (Kibit). */
  KIBIT = BITS_IN_KIBIT,
  /** One mebibit (Mibit). */
  MIBIT = BITS_IN_MIBIT,
  /** One gibibit (Gibit). */
  GIBIT = BITS_IN_GIBIT,
  /** One tebibit (Tibit). */
  TIBIT = BITS_IN_TIBIT,
  /** One pebibit (Pibit). */
  PIBIT = BITS_IN_PIBIT,
  /** One exbibit (Eibit). */
  EIBIT = BITS_IN_EIBIT,
  /** One zebibit (Zibit). */
  ZIBIT = BITS_IN_ZIBIT,
  /** One yobibit (Yibit). */
  YIBIT = BITS_IN_YIBIT,
  /** One robibit (Ribit). */
  RIBIT = BITS_IN_RIBIT,
  /** One quebibit (Qibit). */
  QIBIT = BITS_IN_QIBIT,
}
