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

/** One kilobyte (kB) equals 1,000 bytes. */
export const BYTES_IN_KB = Bytes.KB;
/** One megabyte (MB) equals 1,000,000 bytes. */
export const BYTES_IN_MB = Bytes.MB;
/** One gigabyte (GB) equals 1,000,000,000 bytes. */
export const BYTES_IN_GB = Bytes.GB;
/** One terabyte (TB) equals 1,000,000,000,000 bytes. */
export const BYTES_IN_TB = Bytes.TB;
/** One petabyte (PB) equals 1,000,000,000,000,000 bytes. */
export const BYTES_IN_PB = Bytes.PB;

/** One kibibyte (KiB) equals 1,024 bytes. */
export const BYTES_IN_KIB = Bytes.KIB;
/** One mebibyte (MiB) equals 1,048,576 bytes. */
export const BYTES_IN_MIB = Bytes.MIB;
/** One gibibyte (GiB) equals 1,073,741,824 bytes. */
export const BYTES_IN_GIB = Bytes.GIB;
/** One tebibyte (TiB) equals 1,099,511,627,776 bytes. */
export const BYTES_IN_TIB = Bytes.TIB;
/** One pebibyte (PiB) equals 1,125,899,906,842,624 bytes. */
export const BYTES_IN_PIB = Bytes.PIB;
