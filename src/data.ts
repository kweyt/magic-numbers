/** Decimal (SI) and binary (IEC) sizes in bytes. */
export enum Bytes {
  KB = 1000,
  MB = 1_000_000,
  GB = 1_000_000_000,
  TB = 1_000_000_000_000,
  PB = 1_000_000_000_000_000,

  KIB = 1024,
  MIB = 1_048_576,
  GIB = 1_073_741_824,
  TIB = 1_099_511_627_776,
  PIB = 1_125_899_906_842_624,
}

export const BYTES_IN_KB = Bytes.KB;
export const BYTES_IN_MB = Bytes.MB;
export const BYTES_IN_GB = Bytes.GB;
export const BYTES_IN_TB = Bytes.TB;
export const BYTES_IN_PB = Bytes.PB;

export const BYTES_IN_KIB = Bytes.KIB;
export const BYTES_IN_MIB = Bytes.MIB;
export const BYTES_IN_GIB = Bytes.GIB;
export const BYTES_IN_TIB = Bytes.TIB;
export const BYTES_IN_PIB = Bytes.PIB;
