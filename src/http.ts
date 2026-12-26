/**
 * HTTP response status codes grouped by class: informational (1xx), success (2xx),
 * redirection (3xx), client error (4xx), and server error (5xx).
 *
 * @example
 * ```ts
 * import { HttpStatus } from "magic-numbers/http";
 *
 * const isNotFound = (status: number) => status === HttpStatus.NOT_FOUND;
 * ```
 *
 * @see {@link https://www.iana.org/assignments/http-status-codes/ | IANA HTTP status code registry}
 */
export enum HttpStatus {
  /** 100 Continue — The client can proceed with the request body. */
  CONTINUE = 100,
  /** 101 Switching Protocols — The server agreed to the requested protocol change. */
  SWITCHING_PROTOCOLS = 101,
  /** 102 Processing — The server is still handling a WebDAV request. */
  PROCESSING = 102,
  /** 103 Early Hints — The client can act on preliminary headers before the final response. */
  EARLY_HINTS = 103,

  /** 200 OK — The request succeeded. */
  OK = 200,
  /** 201 Created — The request created one or more resources. */
  CREATED = 201,
  /** 202 Accepted — The server accepted the request but has not finished processing it. */
  ACCEPTED = 202,
  /** 203 Non-Authoritative Information — A proxy transformed the original content. */
  NON_AUTHORITATIVE_INFORMATION = 203,
  /** 204 No Content — The request succeeded with no response body. */
  NO_CONTENT = 204,
  /** 205 Reset Content — The request succeeded and the client should reset the current view. */
  RESET_CONTENT = 205,
  /** 206 Partial Content — The response contains one or more requested ranges. */
  PARTIAL_CONTENT = 206,
  /** 207 Multi-Status — The body lists individual WebDAV operation results. */
  MULTI_STATUS = 207,
  /** 208 Already Reported — WebDAV already listed this collection’s members. */
  ALREADY_REPORTED = 208,
  /** 226 IM Used — The server applied an instance manipulation such as delta encoding. */
  IM_USED = 226,

  /** 300 Multiple Choices — The client can choose among several representations. */
  MULTIPLE_CHOICES = 300,
  /** 301 Moved Permanently — The resource has a new permanent URI. */
  MOVED_PERMANENTLY = 301,
  /** 302 Found — The resource is temporarily available at another URI. */
  FOUND = 302,
  /** 303 See Other — The client can retrieve a related resource at the indicated URI. */
  SEE_OTHER = 303,
  /** 304 Not Modified — The client can reuse its cached representation. */
  NOT_MODIFIED = 304,
  /** 305 Use Proxy — Deprecated redirect that specified a proxy for the request. */
  USE_PROXY = 305,
  /** 307 Temporary Redirect — Follow the temporary URI with the same method. */
  TEMPORARY_REDIRECT = 307,
  /** 308 Permanent Redirect — Use the new permanent URI with the same method. */
  PERMANENT_REDIRECT = 308,

  /** 400 Bad Request — A client error, such as malformed syntax, prevented processing. */
  BAD_REQUEST = 400,
  /** 401 Unauthorized — The request lacks valid authentication credentials for the resource. */
  UNAUTHORIZED = 401,
  /** 402 Payment Required — Reserved for future use. */
  PAYMENT_REQUIRED = 402,
  /** 403 Forbidden — The server understood the request but refuses to fulfill it. */
  FORBIDDEN = 403,
  /** 404 Not Found — The server cannot find the resource or will not disclose its existence. */
  NOT_FOUND = 404,
  /** 405 Method Not Allowed — The resource does not support the requested method. */
  METHOD_NOT_ALLOWED = 405,
  /** 406 Not Acceptable — No representation matches the client’s preferences. */
  NOT_ACCEPTABLE = 406,
  /** 407 Proxy Authentication Required — The client must authenticate with the proxy. */
  PROXY_AUTHENTICATION_REQUIRED = 407,
  /** 408 Request Timeout — The server did not receive the complete request in time. */
  REQUEST_TIMEOUT = 408,
  /** 409 Conflict — The request conflicts with the resource’s current state. */
  CONFLICT = 409,
  /** 410 Gone — The resource is no longer available and the removal is likely permanent. */
  GONE = 410,
  /** 411 Length Required — The server requires a `Content-Length` header. */
  LENGTH_REQUIRED = 411,
  /** 412 Precondition Failed — A condition in the request headers evaluated to false. */
  PRECONDITION_FAILED = 412,
  /** 413 Content Too Large — The request body exceeds the server’s size limit. */
  CONTENT_TOO_LARGE = 413,
  /** 414 URI Too Long — The request URI exceeds the server’s length limit. */
  URI_TOO_LONG = 414,
  /** 415 Unsupported Media Type — The content format or encoding is unsupported. */
  UNSUPPORTED_MEDIA_TYPE = 415,
  /** 416 Range Not Satisfiable — The server cannot serve the requested ranges. */
  RANGE_NOT_SATISFIABLE = 416,
  /** 417 Expectation Failed — The server cannot meet an expectation in the `Expect` header. */
  EXPECTATION_FAILED = 417,
  /** 418 I’m a Teapot — A joke code reserved as unused in HTTP semantics. */
  IM_A_TEAPOT = 418,
  /** 421 Misdirected Request — The request reached a server that cannot serve the target URI. */
  MISDIRECTED_REQUEST = 421,
  /** 422 Unprocessable Content — The syntax is valid but the instructions cannot be processed. */
  UNPROCESSABLE_CONTENT = 422,
  /** 423 Locked — A lock on a WebDAV resource prevents the operation. */
  LOCKED = 423,
  /** 424 Failed Dependency — The operation depends on another action that failed. */
  FAILED_DEPENDENCY = 424,
  /** 425 Too Early — The server rejected the request because it could be replayed. */
  TOO_EARLY = 425,
  /** 426 Upgrade Required — The client must switch protocols before the server will proceed. */
  UPGRADE_REQUIRED = 426,
  /** 428 Precondition Required — The server requires a condition such as `If-Match`. */
  PRECONDITION_REQUIRED = 428,
  /** 429 Too Many Requests — The client exceeded a rate limit. */
  TOO_MANY_REQUESTS = 429,
  /** 431 Request Header Fields Too Large — One or more headers exceed the size limit. */
  REQUEST_HEADER_FIELDS_TOO_LARGE = 431,
  /** 451 Unavailable For Legal Reasons — A legal demand prevents access to the resource. */
  UNAVAILABLE_FOR_LEGAL_REASONS = 451,

  /** 500 Internal Server Error — An unexpected server error prevented completion. */
  INTERNAL_SERVER_ERROR = 500,
  /** 501 Not Implemented — The server lacks functionality needed to fulfill the request. */
  NOT_IMPLEMENTED = 501,
  /** 502 Bad Gateway — A gateway or proxy received an invalid response from an upstream server. */
  BAD_GATEWAY = 502,
  /** 503 Service Unavailable — The server is temporarily overloaded or undergoing maintenance. */
  SERVICE_UNAVAILABLE = 503,
  /** 504 Gateway Timeout — A gateway or proxy timed out waiting for an upstream server. */
  GATEWAY_TIMEOUT = 504,
  /** 505 HTTP Version Not Supported — The HTTP major version is unsupported. */
  VERSION_NOT_SUPPORTED = 505,
  /** 506 Variant Also Negotiates — The selected variant itself negotiates content. */
  VARIANT_ALSO_NEGOTIATES = 506,
  /** 507 Insufficient Storage — The server lacks space to complete the operation. */
  INSUFFICIENT_STORAGE = 507,
  /** 508 Loop Detected — The server encountered a cycle while traversing WebDAV resources. */
  LOOP_DETECTED = 508,
  /** 510 Not Extended — Obsolete code for a request that needed additional HTTP extensions. */
  NOT_EXTENDED = 510,
  /** 511 Network Authentication Required — The client must authenticate to gain network access. */
  NETWORK_AUTHENTICATION_REQUIRED = 511,
}

/** 100 Continue — The client can proceed with the request body. */
export const HTTP_CONTINUE = HttpStatus.CONTINUE;
/** 101 Switching Protocols — The server agreed to the requested protocol change. */
export const HTTP_SWITCHING_PROTOCOLS = HttpStatus.SWITCHING_PROTOCOLS;
/** 102 Processing — The server is still handling a WebDAV request. */
export const HTTP_PROCESSING = HttpStatus.PROCESSING;
/** 103 Early Hints — The client can act on preliminary headers before the final response. */
export const HTTP_EARLY_HINTS = HttpStatus.EARLY_HINTS;

/** 200 OK — The request succeeded. */
export const HTTP_OK = HttpStatus.OK;
/** 201 Created — The request created one or more resources. */
export const HTTP_CREATED = HttpStatus.CREATED;
/** 202 Accepted — The server accepted the request but has not finished processing it. */
export const HTTP_ACCEPTED = HttpStatus.ACCEPTED;
/** 203 Non-Authoritative Information — A proxy transformed the origin server’s response content. */
export const HTTP_NON_AUTHORITATIVE_INFORMATION = HttpStatus.NON_AUTHORITATIVE_INFORMATION;
/** 204 No Content — The request succeeded with no response body. */
export const HTTP_NO_CONTENT = HttpStatus.NO_CONTENT;
/** 205 Reset Content — The request succeeded and the client should reset the current view. */
export const HTTP_RESET_CONTENT = HttpStatus.RESET_CONTENT;
/** 206 Partial Content — The response contains one or more requested ranges. */
export const HTTP_PARTIAL_CONTENT = HttpStatus.PARTIAL_CONTENT;
/** 207 Multi-Status — The body lists individual WebDAV operation results. */
export const HTTP_MULTI_STATUS = HttpStatus.MULTI_STATUS;
/** 208 Already Reported — This WebDAV response already lists the collection’s members elsewhere. */
export const HTTP_ALREADY_REPORTED = HttpStatus.ALREADY_REPORTED;
/** 226 IM Used — The server applied an instance manipulation such as delta encoding. */
export const HTTP_IM_USED = HttpStatus.IM_USED;

/** 300 Multiple Choices — The client can choose among several representations. */
export const HTTP_MULTIPLE_CHOICES = HttpStatus.MULTIPLE_CHOICES;
/** 301 Moved Permanently — The resource has a new permanent URI. */
export const HTTP_MOVED_PERMANENTLY = HttpStatus.MOVED_PERMANENTLY;
/** 302 Found — The resource is temporarily available at another URI. */
export const HTTP_FOUND = HttpStatus.FOUND;
/** 303 See Other — The client can retrieve a related resource at the indicated URI. */
export const HTTP_SEE_OTHER = HttpStatus.SEE_OTHER;
/** 304 Not Modified — The client can reuse its cached representation. */
export const HTTP_NOT_MODIFIED = HttpStatus.NOT_MODIFIED;
/** 305 Use Proxy — Deprecated redirect that specified a proxy for the request. */
export const HTTP_USE_PROXY = HttpStatus.USE_PROXY;
/** 307 Temporary Redirect — Follow the temporary URI with the same method. */
export const HTTP_TEMPORARY_REDIRECT = HttpStatus.TEMPORARY_REDIRECT;
/** 308 Permanent Redirect — Use the new permanent URI with the same method. */
export const HTTP_PERMANENT_REDIRECT = HttpStatus.PERMANENT_REDIRECT;

/** 400 Bad Request — A client error, such as malformed syntax, prevented processing. */
export const HTTP_BAD_REQUEST = HttpStatus.BAD_REQUEST;
/** 401 Unauthorized — The request lacks valid authentication credentials for the resource. */
export const HTTP_UNAUTHORIZED = HttpStatus.UNAUTHORIZED;
/** 402 Payment Required — Reserved for future use. */
export const HTTP_PAYMENT_REQUIRED = HttpStatus.PAYMENT_REQUIRED;
/** 403 Forbidden — The server understood the request but refuses to fulfill it. */
export const HTTP_FORBIDDEN = HttpStatus.FORBIDDEN;
/** 404 Not Found — The server cannot find the resource or will not disclose its existence. */
export const HTTP_NOT_FOUND = HttpStatus.NOT_FOUND;
/** 405 Method Not Allowed — The resource does not support the requested method. */
export const HTTP_METHOD_NOT_ALLOWED = HttpStatus.METHOD_NOT_ALLOWED;
/** 406 Not Acceptable — No representation matches the client’s preferences. */
export const HTTP_NOT_ACCEPTABLE = HttpStatus.NOT_ACCEPTABLE;
/** 407 Proxy Authentication Required — The client must authenticate with the proxy. */
export const HTTP_PROXY_AUTHENTICATION_REQUIRED = HttpStatus.PROXY_AUTHENTICATION_REQUIRED;
/** 408 Request Timeout — The server did not receive the complete request in time. */
export const HTTP_REQUEST_TIMEOUT = HttpStatus.REQUEST_TIMEOUT;
/** 409 Conflict — The request conflicts with the resource’s current state. */
export const HTTP_CONFLICT = HttpStatus.CONFLICT;
/** 410 Gone — The resource is no longer available and the removal is likely permanent. */
export const HTTP_GONE = HttpStatus.GONE;
/** 411 Length Required — The server requires a `Content-Length` header. */
export const HTTP_LENGTH_REQUIRED = HttpStatus.LENGTH_REQUIRED;
/** 412 Precondition Failed — A condition in the request headers evaluated to false. */
export const HTTP_PRECONDITION_FAILED = HttpStatus.PRECONDITION_FAILED;
/** 413 Content Too Large — The request body exceeds the server’s size limit. */
export const HTTP_CONTENT_TOO_LARGE = HttpStatus.CONTENT_TOO_LARGE;
/** 414 URI Too Long — The request URI exceeds the server’s length limit. */
export const HTTP_URI_TOO_LONG = HttpStatus.URI_TOO_LONG;
/** 415 Unsupported Media Type — The content format or encoding is unsupported. */
export const HTTP_UNSUPPORTED_MEDIA_TYPE = HttpStatus.UNSUPPORTED_MEDIA_TYPE;
/** 416 Range Not Satisfiable — The server cannot serve the requested ranges. */
export const HTTP_RANGE_NOT_SATISFIABLE = HttpStatus.RANGE_NOT_SATISFIABLE;
/** 417 Expectation Failed — The server cannot meet an expectation in the `Expect` header. */
export const HTTP_EXPECTATION_FAILED = HttpStatus.EXPECTATION_FAILED;
/** 418 I’m a Teapot — A joke code reserved as unused in HTTP semantics. */
export const HTTP_IM_A_TEAPOT = HttpStatus.IM_A_TEAPOT;
/** 421 Misdirected Request — The request reached a server that cannot serve the target URI. */
export const HTTP_MISDIRECTED_REQUEST = HttpStatus.MISDIRECTED_REQUEST;
/** 422 Unprocessable Content — The syntax is valid but the instructions cannot be processed. */
export const HTTP_UNPROCESSABLE_CONTENT = HttpStatus.UNPROCESSABLE_CONTENT;
/** 423 Locked — A lock on a WebDAV resource prevents the operation. */
export const HTTP_LOCKED = HttpStatus.LOCKED;
/** 424 Failed Dependency — The operation depends on another action that failed. */
export const HTTP_FAILED_DEPENDENCY = HttpStatus.FAILED_DEPENDENCY;
/** 425 Too Early — The server rejected the request because it could be replayed. */
export const HTTP_TOO_EARLY = HttpStatus.TOO_EARLY;
/** 426 Upgrade Required — The client must switch protocols before the server will proceed. */
export const HTTP_UPGRADE_REQUIRED = HttpStatus.UPGRADE_REQUIRED;
/** 428 Precondition Required — The server requires a condition such as `If-Match`. */
export const HTTP_PRECONDITION_REQUIRED = HttpStatus.PRECONDITION_REQUIRED;
/** 429 Too Many Requests — The client exceeded a rate limit. */
export const HTTP_TOO_MANY_REQUESTS = HttpStatus.TOO_MANY_REQUESTS;
/** 431 Request Header Fields Too Large — One or more headers exceed the size limit. */
export const HTTP_REQUEST_HEADER_FIELDS_TOO_LARGE = HttpStatus.REQUEST_HEADER_FIELDS_TOO_LARGE;
/** 451 Unavailable For Legal Reasons — A legal demand prevents access to the resource. */
export const HTTP_UNAVAILABLE_FOR_LEGAL_REASONS = HttpStatus.UNAVAILABLE_FOR_LEGAL_REASONS;

/** 500 Internal Server Error — An unexpected server error prevented completion. */
export const HTTP_INTERNAL_SERVER_ERROR = HttpStatus.INTERNAL_SERVER_ERROR;
/** 501 Not Implemented — The server lacks functionality needed to fulfill the request. */
export const HTTP_NOT_IMPLEMENTED = HttpStatus.NOT_IMPLEMENTED;
/** 502 Bad Gateway — A gateway or proxy received an invalid response from an upstream server. */
export const HTTP_BAD_GATEWAY = HttpStatus.BAD_GATEWAY;
/** 503 Service Unavailable — The server is temporarily overloaded or undergoing maintenance. */
export const HTTP_SERVICE_UNAVAILABLE = HttpStatus.SERVICE_UNAVAILABLE;
/** 504 Gateway Timeout — A gateway or proxy timed out waiting for an upstream server. */
export const HTTP_GATEWAY_TIMEOUT = HttpStatus.GATEWAY_TIMEOUT;
/** 505 HTTP Version Not Supported — The HTTP major version is unsupported. */
export const HTTP_VERSION_NOT_SUPPORTED = HttpStatus.VERSION_NOT_SUPPORTED;
/** 506 Variant Also Negotiates — The selected variant itself negotiates content. */
export const HTTP_VARIANT_ALSO_NEGOTIATES = HttpStatus.VARIANT_ALSO_NEGOTIATES;
/** 507 Insufficient Storage — The server lacks space to complete the operation. */
export const HTTP_INSUFFICIENT_STORAGE = HttpStatus.INSUFFICIENT_STORAGE;
/** 508 Loop Detected — The server encountered a cycle while traversing WebDAV resources. */
export const HTTP_LOOP_DETECTED = HttpStatus.LOOP_DETECTED;
/** 510 Not Extended — Obsolete code for a request that needed additional HTTP extensions. */
export const HTTP_NOT_EXTENDED = HttpStatus.NOT_EXTENDED;
/** 511 Network Authentication Required — The client must authenticate to gain network access. */
export const HTTP_NETWORK_AUTHENTICATION_REQUIRED = HttpStatus.NETWORK_AUTHENTICATION_REQUIRED;
