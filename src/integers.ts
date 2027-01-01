/** Minimum signed 8-bit integer. */
export const INT8_MIN = -128;
/** Maximum signed 8-bit integer. */
export const INT8_MAX = 127;
/** Minimum unsigned 8-bit integer. */
export const UINT8_MIN = 0;
/** Maximum unsigned 8-bit integer. */
export const UINT8_MAX = 255;

/** Minimum signed 16-bit integer. */
export const INT16_MIN = -32_768;
/** Maximum signed 16-bit integer. */
export const INT16_MAX = 32_767;
/** Minimum unsigned 16-bit integer. */
export const UINT16_MIN = 0;
/** Maximum unsigned 16-bit integer. */
export const UINT16_MAX = 65_535;

/** Minimum signed 32-bit integer. */
export const INT32_MIN = -2_147_483_648;
/** Maximum signed 32-bit integer. */
export const INT32_MAX = 2_147_483_647;
/** Minimum unsigned 32-bit integer. */
export const UINT32_MIN = 0;
/** Maximum unsigned 32-bit integer. */
export const UINT32_MAX = 4_294_967_295;

/** Minimum signed 64-bit integer. */
export const INT64_MIN = -9_223_372_036_854_775_808n;
/** Maximum signed 64-bit integer. */
export const INT64_MAX = 9_223_372_036_854_775_807n;
/** Minimum unsigned 64-bit integer. */
export const UINT64_MIN = 0n;
/** Maximum unsigned 64-bit integer. */
export const UINT64_MAX = 18_446_744_073_709_551_615n;

/** Signed 8-bit integer limits. */
export enum Int8 {
  MIN = INT8_MIN,
  MAX = INT8_MAX,
}

/** Unsigned 8-bit integer limits. */
export enum Uint8 {
  MIN = UINT8_MIN,
  MAX = UINT8_MAX,
}

/** Signed 16-bit integer limits. */
export enum Int16 {
  MIN = INT16_MIN,
  MAX = INT16_MAX,
}

/** Unsigned 16-bit integer limits. */
export enum Uint16 {
  MIN = UINT16_MIN,
  MAX = UINT16_MAX,
}

/** Signed 32-bit integer limits. */
export enum Int32 {
  MIN = INT32_MIN,
  MAX = INT32_MAX,
}

/** Unsigned 32-bit integer limits. */
export enum Uint32 {
  MIN = UINT32_MIN,
  MAX = UINT32_MAX,
}
