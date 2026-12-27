/** One kilobyte (kB) equals 1,000 bytes. */
export const BYTES_IN_KB = 1000;
/** One megabyte (MB) equals 1,000,000 bytes. */
export const BYTES_IN_MB = 1_000_000;
/** One gigabyte (GB) equals 1,000,000,000 bytes. */
export const BYTES_IN_GB = 1_000_000_000;
/** One terabyte (TB) equals 1,000,000,000,000 bytes. */
export const BYTES_IN_TB = 1_000_000_000_000;
/** One petabyte (PB) equals 1,000,000,000,000,000 bytes. */
export const BYTES_IN_PB = 1_000_000_000_000_000;

/** One kibibyte (KiB) equals 1,024 bytes. */
export const BYTES_IN_KIB = 1024;
/** One mebibyte (MiB) equals 1,048,576 bytes. */
export const BYTES_IN_MIB = 1_048_576;
/** One gibibyte (GiB) equals 1,073,741,824 bytes. */
export const BYTES_IN_GIB = 1_073_741_824;
/** One tebibyte (TiB) equals 1,099,511,627,776 bytes. */
export const BYTES_IN_TIB = 1_099_511_627_776;
/** One pebibyte (PiB) equals 1,125,899,906,842,624 bytes. */
export const BYTES_IN_PIB = 1_125_899_906_842_624;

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
  KB = BYTES_IN_KB,
  /** One megabyte (MB), equal to 10⁶ bytes. */
  MB = BYTES_IN_MB,
  /** One gigabyte (GB), equal to 10⁹ bytes. */
  GB = BYTES_IN_GB,
  /** One terabyte (TB), equal to 10¹² bytes. */
  TB = BYTES_IN_TB,
  /** One petabyte (PB), equal to 10¹⁵ bytes. */
  PB = BYTES_IN_PB,

  /** One kibibyte (KiB), equal to 2¹⁰ bytes. */
  KIB = BYTES_IN_KIB,
  /** One mebibyte (MiB), equal to 2²⁰ bytes. */
  MIB = BYTES_IN_MIB,
  /** One gibibyte (GiB), equal to 2³⁰ bytes. */
  GIB = BYTES_IN_GIB,
  /** One tebibyte (TiB), equal to 2⁴⁰ bytes. */
  TIB = BYTES_IN_TIB,
  /** One pebibyte (PiB), equal to 2⁵⁰ bytes. */
  PIB = BYTES_IN_PIB,
}
