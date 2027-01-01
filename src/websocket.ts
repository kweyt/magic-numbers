/** 1000 — The connection completed its purpose. */
export const WEBSOCKET_NORMAL_CLOSURE = 1000;
/** 1001 — An endpoint is shutting down or leaving the page. */
export const WEBSOCKET_GOING_AWAY = 1001;
/** 1002 — An endpoint detected a protocol violation. */
export const WEBSOCKET_PROTOCOL_ERROR = 1002;
/** 1003 — An endpoint cannot accept this type of data. */
export const WEBSOCKET_UNSUPPORTED_DATA = 1003;
/** 1005 — The peer sent no close code. Never send this value in a Close frame. */
export const WEBSOCKET_NO_STATUS_RECEIVED = 1005;
/** 1006 — The connection ended without a Close frame. Never send this value. */
export const WEBSOCKET_ABNORMAL_CLOSURE = 1006;
/** 1007 — The payload is invalid for its type, such as malformed UTF-8 in a text message. */
export const WEBSOCKET_INVALID_FRAME_PAYLOAD_DATA = 1007;
/** 1008 — A message violated an endpoint’s policy. */
export const WEBSOCKET_POLICY_VIOLATION = 1008;
/** 1009 — The message exceeds the receiver’s size limit. */
export const WEBSOCKET_MESSAGE_TOO_BIG = 1009;
/** 1010 — The server did not negotiate an extension required by the client. */
export const WEBSOCKET_MANDATORY_EXTENSION = 1010;
/** 1011 — An unexpected server error prevented processing. */
export const WEBSOCKET_INTERNAL_ERROR = 1011;
/** 1012 — The service is restarting. */
export const WEBSOCKET_SERVICE_RESTART = 1012;
/** 1013 — The service is temporarily overloaded. */
export const WEBSOCKET_TRY_AGAIN_LATER = 1013;
/** 1014 — A gateway received an invalid upstream response. */
export const WEBSOCKET_BAD_GATEWAY = 1014;
/** 1015 — The TLS handshake failed. Never send this value in a Close frame. */
export const WEBSOCKET_TLS_HANDSHAKE = 1015;
/** 3000 — Authentication is required. */
export const WEBSOCKET_UNAUTHORIZED = 3000;
/** 3003 — Access is forbidden. */
export const WEBSOCKET_FORBIDDEN = 3003;
/** 3008 — The operation timed out. */
export const WEBSOCKET_TIMEOUT = 3008;
/** 3102 — A Connect-over-WebSocket client ended the RPC due to an error. */
export const WEBSOCKET_CONNECT_CLIENT_ERROR = 3102;

/** WebSocket close codes, including values reported only locally. */
export enum WebSocketCloseCode {
  /** 1000 — The connection completed its purpose. */
  NORMAL_CLOSURE = WEBSOCKET_NORMAL_CLOSURE,
  /** 1001 — An endpoint is shutting down or leaving the page. */
  GOING_AWAY = WEBSOCKET_GOING_AWAY,
  /** 1002 — An endpoint detected a protocol violation. */
  PROTOCOL_ERROR = WEBSOCKET_PROTOCOL_ERROR,
  /** 1003 — An endpoint cannot accept this type of data. */
  UNSUPPORTED_DATA = WEBSOCKET_UNSUPPORTED_DATA,
  /** 1005 — The peer sent no close code. Never send this value in a Close frame. */
  NO_STATUS_RECEIVED = WEBSOCKET_NO_STATUS_RECEIVED,
  /** 1006 — The connection ended without a Close frame. Never send this value. */
  ABNORMAL_CLOSURE = WEBSOCKET_ABNORMAL_CLOSURE,
  /** 1007 — The payload is invalid for its type, such as malformed UTF-8 in a text message. */
  INVALID_FRAME_PAYLOAD_DATA = WEBSOCKET_INVALID_FRAME_PAYLOAD_DATA,
  /** 1008 — A message violated an endpoint’s policy. */
  POLICY_VIOLATION = WEBSOCKET_POLICY_VIOLATION,
  /** 1009 — The message exceeds the receiver’s size limit. */
  MESSAGE_TOO_BIG = WEBSOCKET_MESSAGE_TOO_BIG,
  /** 1010 — The server did not negotiate an extension required by the client. */
  MANDATORY_EXTENSION = WEBSOCKET_MANDATORY_EXTENSION,
  /** 1011 — An unexpected server error prevented processing. */
  INTERNAL_ERROR = WEBSOCKET_INTERNAL_ERROR,
  /** 1012 — The service is restarting. */
  SERVICE_RESTART = WEBSOCKET_SERVICE_RESTART,
  /** 1013 — The service is temporarily overloaded. */
  TRY_AGAIN_LATER = WEBSOCKET_TRY_AGAIN_LATER,
  /** 1014 — A gateway received an invalid upstream response. */
  BAD_GATEWAY = WEBSOCKET_BAD_GATEWAY,
  /** 1015 — The TLS handshake failed. Never send this value in a Close frame. */
  TLS_HANDSHAKE = WEBSOCKET_TLS_HANDSHAKE,
  /** 3000 — Authentication is required. */
  UNAUTHORIZED = WEBSOCKET_UNAUTHORIZED,
  /** 3003 — Access is forbidden. */
  FORBIDDEN = WEBSOCKET_FORBIDDEN,
  /** 3008 — The operation timed out. */
  TIMEOUT = WEBSOCKET_TIMEOUT,
  /** 3102 — A Connect-over-WebSocket client ended the RPC due to an error. */
  CONNECT_CLIENT_ERROR = WEBSOCKET_CONNECT_CLIENT_ERROR,
}
