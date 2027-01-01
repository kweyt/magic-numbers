/** -32700 — The server could not parse the input as JSON. */
export const JSON_RPC_PARSE_ERROR = -32_700;
/** -32600 — The JSON is not a valid JSON-RPC request. */
export const JSON_RPC_INVALID_REQUEST = -32_600;
/** -32601 — The requested method is missing or unavailable. */
export const JSON_RPC_METHOD_NOT_FOUND = -32_601;
/** -32602 — The parameters are invalid for this method. */
export const JSON_RPC_INVALID_PARAMS = -32_602;
/** -32603 — The JSON-RPC implementation encountered an internal failure. */
export const JSON_RPC_INTERNAL_ERROR = -32_603;

/** Lowest code reserved for implementation-defined JSON-RPC server errors. */
export const JSON_RPC_SERVER_ERROR_MIN = -32_099;
/** Highest code reserved for implementation-defined JSON-RPC server errors. */
export const JSON_RPC_SERVER_ERROR_MAX = -32_000;

/** Predefined JSON-RPC 2.0 error codes. */
export enum JsonRpcErrorCode {
  /** -32700 — The server could not parse the input as JSON. */
  PARSE_ERROR = JSON_RPC_PARSE_ERROR,
  /** -32600 — The JSON is not a valid JSON-RPC request. */
  INVALID_REQUEST = JSON_RPC_INVALID_REQUEST,
  /** -32601 — The requested method is missing or unavailable. */
  METHOD_NOT_FOUND = JSON_RPC_METHOD_NOT_FOUND,
  /** -32602 — The parameters are invalid for this method. */
  INVALID_PARAMS = JSON_RPC_INVALID_PARAMS,
  /** -32603 — The JSON-RPC implementation encountered an internal failure. */
  INTERNAL_ERROR = JSON_RPC_INTERNAL_ERROR,
}
