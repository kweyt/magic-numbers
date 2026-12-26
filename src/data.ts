/**
 * Data sizes expressed in bytes.
 *
 * Decimal units (SI) use powers of 1000.
 * Binary units (IEC) use powers of 1024.
 *
 * @example
 * ```ts
 * import { Bytes } from "magic-numbers/data";
 *
 * const maxFileSize = 5 * Bytes.MIB; // 5,242,880 bytes
 * ```
 */
export enum Bytes {
  /** One kilobyte (kB), equal to 10³ bytes. */
  KB = 1000,
  /** One megabyte (MB), equal to 10⁶ bytes. */
  MB = 1_000_000,
  /** One gigabyte (GB), equal to 10⁹ bytes. */
  GB = 1_000_000_000,
  /** One terabyte (TB), equal to 10¹² bytes. */
  TB = 1_000_000_000_000,
  /** One petabyte (PB), equal to 10¹⁵ bytes. */
  PB = 1_000_000_000_000_000,

  /** One kibibyte (KiB), equal to 2¹⁰ bytes. */
  KIB = 1024,
  /** One mebibyte (MiB), equal to 2²⁰ bytes. */
  MIB = 1_048_576,
  /** One gibibyte (GiB), equal to 2³⁰ bytes. */
  GIB = 1_073_741_824,
  /** One tebibyte (TiB), equal to 2⁴⁰ bytes. */
  TIB = 1_099_511_627_776,
  /** One pebibyte (PiB), equal to 2⁵⁰ bytes. */
  PIB = 1_125_899_906_842_624,
}

/** Number of bytes in one kilobyte (kB). */
export const BYTES_IN_KB = Bytes.KB;
/** Number of bytes in one megabyte (MB). */
export const BYTES_IN_MB = Bytes.MB;
/** Number of bytes in one gigabyte (GB). */
export const BYTES_IN_GB = Bytes.GB;
/** Number of bytes in one terabyte (TB). */
export const BYTES_IN_TB = Bytes.TB;
/** Number of bytes in one petabyte (PB). */
export const BYTES_IN_PB = Bytes.PB;

/** Number of bytes in one kibibyte (KiB). */
export const BYTES_IN_KIB = Bytes.KIB;
/** Number of bytes in one mebibyte (MiB). */
export const BYTES_IN_MIB = Bytes.MIB;
/** Number of bytes in one gibibyte (GiB). */
export const BYTES_IN_GIB = Bytes.GIB;
/** Number of bytes in one tebibyte (TiB). */
export const BYTES_IN_TIB = Bytes.TIB;
/** Number of bytes in one pebibyte (PiB). */
export const BYTES_IN_PIB = Bytes.PIB;
