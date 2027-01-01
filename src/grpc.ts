/** 0 — The call succeeded. */
export const GRPC_OK = 0;
/** 1 — The call was cancelled, usually by the caller. */
export const GRPC_CANCELLED = 1;
/** 2 — The error could not be classified. */
export const GRPC_UNKNOWN = 2;
/** 3 — An argument is invalid regardless of the current system state. */
export const GRPC_INVALID_ARGUMENT = 3;
/** 4 — The deadline passed before the caller received a result. */
export const GRPC_DEADLINE_EXCEEDED = 4;
/** 5 — The requested resource was not found. */
export const GRPC_NOT_FOUND = 5;
/** 6 — The resource being created already exists. */
export const GRPC_ALREADY_EXISTS = 6;
/** 7 — The caller lacks permission for this operation. */
export const GRPC_PERMISSION_DENIED = 7;
/** 8 — A resource or quota has been exhausted. */
export const GRPC_RESOURCE_EXHAUSTED = 8;
/** 9 — The system must change state before the operation can succeed. */
export const GRPC_FAILED_PRECONDITION = 9;
/** 10 — The operation was aborted, often due to a concurrency conflict. */
export const GRPC_ABORTED = 10;
/** 11 — The operation exceeds the current bounds. */
export const GRPC_OUT_OF_RANGE = 11;
/** 12 — The service does not support this operation. */
export const GRPC_UNIMPLEMENTED = 12;
/** 13 — The service encountered an internal failure. */
export const GRPC_INTERNAL = 13;
/** 14 — The service is currently unavailable. */
export const GRPC_UNAVAILABLE = 14;
/** 15 — Data was lost or corrupted beyond recovery. */
export const GRPC_DATA_LOSS = 15;
/** 16 — The caller did not provide valid credentials. */
export const GRPC_UNAUTHENTICATED = 16;

/** Status codes returned by gRPC calls. */
export enum GrpcStatus {
  /** 0 — The call succeeded. */
  OK = GRPC_OK,
  /** 1 — The call was cancelled, usually by the caller. */
  CANCELLED = GRPC_CANCELLED,
  /** 2 — The error could not be classified. */
  UNKNOWN = GRPC_UNKNOWN,
  /** 3 — An argument is invalid regardless of the current system state. */
  INVALID_ARGUMENT = GRPC_INVALID_ARGUMENT,
  /** 4 — The deadline passed before the caller received a result. */
  DEADLINE_EXCEEDED = GRPC_DEADLINE_EXCEEDED,
  /** 5 — The requested resource was not found. */
  NOT_FOUND = GRPC_NOT_FOUND,
  /** 6 — The resource being created already exists. */
  ALREADY_EXISTS = GRPC_ALREADY_EXISTS,
  /** 7 — The caller lacks permission for this operation. */
  PERMISSION_DENIED = GRPC_PERMISSION_DENIED,
  /** 8 — A resource or quota has been exhausted. */
  RESOURCE_EXHAUSTED = GRPC_RESOURCE_EXHAUSTED,
  /** 9 — The system must change state before the operation can succeed. */
  FAILED_PRECONDITION = GRPC_FAILED_PRECONDITION,
  /** 10 — The operation was aborted, often due to a concurrency conflict. */
  ABORTED = GRPC_ABORTED,
  /** 11 — The operation exceeds the current bounds. */
  OUT_OF_RANGE = GRPC_OUT_OF_RANGE,
  /** 12 — The service does not support this operation. */
  UNIMPLEMENTED = GRPC_UNIMPLEMENTED,
  /** 13 — The service encountered an internal failure. */
  INTERNAL = GRPC_INTERNAL,
  /** 14 — The service is currently unavailable. */
  UNAVAILABLE = GRPC_UNAVAILABLE,
  /** 15 — Data was lost or corrupted beyond recovery. */
  DATA_LOSS = GRPC_DATA_LOSS,
  /** 16 — The caller did not provide valid credentials. */
  UNAUTHENTICATED = GRPC_UNAUTHENTICATED,
}
