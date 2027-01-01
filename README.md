# magic-numbers

Named numeric constants and runtime enums for JavaScript and TypeScript. ESM, with no runtime dependencies.

Import from a category:

```ts
import { BYTES_IN_KIB } from "magic-numbers/data";
import { HTTP_OK, HTTP_NOT_FOUND } from "magic-numbers/http";
import { UINT8_MAX, INT16_MIN, UINT32_MAX } from "magic-numbers/integers";
import { GRAMS_IN_KILOGRAM, MILLIGRAMS_IN_GRAM } from "magic-numbers/mass";
import { PORT_HTTP, PORT_HTTPS, PORT_POSTGRESQL } from "magic-numbers/ports";
import { MS_IN_SECOND, MS_IN_MINUTE, MS_IN_HOUR } from "magic-numbers/time";
```

Or mix categories at the package root:

```ts
import { HTTP_OK, MS_IN_SECOND } from "magic-numbers";

const timeout = 5 * MS_IN_SECOND; // 5000
const isOk = (status: number) => status === HTTP_OK;
```

## Enums

Use the named constants when comparing plain numbers, such as `Response.status`. They have numeric literal types (for example, `HTTP_OK` is typed as `200`), so these comparisons work with `typescript/no-unsafe-enum-comparison` enabled.

Each category also exports numeric enums, available from the root as well:

```ts
import { Bytes, Grams, HttpStatus, Milliseconds, Port } from "magic-numbers";

const cacheLifetime = 2 * Milliseconds.HOUR; // 7_200_000
const uploadLimit = 5 * Bytes.MIB; // 5_242_880
const mass = 250 * Grams.MILLIGRAM; // 0.25 grams
const status = HttpStatus.NOT_FOUND; // 404
const name = HttpStatus[status]; // "NOT_FOUND"
const databasePort = Port.POSTGRESQL; // 5432
```

| Category                        | Constants                                                | Enum                                  |
| ------------------------------- | -------------------------------------------------------- | ------------------------------------- |
| [Time](./src/time/index.ts)     | `MS_IN_SECOND`, `SECONDS_IN_MINUTE`, `HOURS_IN_DAY`, …   | `Milliseconds`, `Seconds`, `Hours`, … |
| [HTTP](./src/http.ts)           | `HTTP_OK`, `HTTP_NOT_FOUND`, `HTTP_TOO_MANY_REQUESTS`, … | `HttpStatus`                          |
| [Ports](./src/ports.ts)         | `PORT_HTTP`, `PORT_HTTPS`, `PORT_POSTGRESQL`, …          | `Port`                                |
| [WebSocket](./src/websocket.ts) | `WEBSOCKET_NORMAL_CLOSURE`, `WEBSOCKET_GOING_AWAY`, …    | `WebSocketCloseCode`                  |
| [gRPC](./src/grpc.ts)           | `GRPC_OK`, `GRPC_NOT_FOUND`, `GRPC_UNAVAILABLE`, …       | `GrpcStatus`                          |
| [JSON-RPC](./src/json-rpc.ts)   | `JSON_RPC_PARSE_ERROR`, `JSON_RPC_INVALID_REQUEST`, …    | `JsonRpcErrorCode`                    |
| [Integers](./src/integers.ts)   | `UINT8_MAX`, `INT16_MIN`, `UINT32_MAX`, …                | `Uint8`, `Int16`, `Uint32`, …         |
| [Data](./src/data/index.ts)     | `BITS_IN_BYTE`, `BYTES_IN_KIB`, `MEGABYTES_IN_MIB`, …    | `Bits`, `Bytes`, `Megabytes`, …       |
| [Mass](./src/mass/index.ts)     | `GRAMS_IN_KILOGRAM`, `KILOGRAMS_IN_MILLIGRAM`, …         | `Kilograms`, `Grams`, `Pounds`, …     |

## Network

Import from the package root or use a protocol-specific subpath:

```ts
import { GrpcStatus } from "magic-numbers/grpc";
import { JSON_RPC_METHOD_NOT_FOUND } from "magic-numbers/json-rpc";
import { WebSocketCloseCode } from "magic-numbers/websocket";

const status = GrpcStatus.NOT_FOUND; // 5
const closeCode = WebSocketCloseCode.NORMAL_CLOSURE; // 1000
const error = { code: JSON_RPC_METHOD_NOT_FOUND, message: "Method not found" };
```

- [WebSocket close codes](https://www.iana.org/assignments/websocket/websocket.xhtml#close-code-number): 1005, 1006, and 1015 are local indicators. Never send them in a Close frame.
- [gRPC status codes](https://grpc.io/docs/guides/status-codes/): `GRPC_OK` is 0; the other 16 codes indicate errors.
- [JSON-RPC 2.0](https://www.jsonrpc.org/specification#error_object): `JsonRpcErrorCode` contains the five predefined errors. Implementation-defined server errors range from `JSON_RPC_SERVER_ERROR_MIN` (−32099) to `JSON_RPC_SERVER_ERROR_MAX` (−32000), inclusive.

## Integer limits

Use `INT` for signed integers and `UINT` for unsigned integers. The 8-, 16-, and 32-bit limits are available as both `number` constants and enum members (for example, `UINT8_MAX` and `Uint8.MAX` are both `255`).
The 64-bit limits are `bigint` constants only, so values such as `UINT64_MAX` remain exact.

## Time conversions

Multiply by `<OUTPUT_UNITS>_IN_<INPUT_UNIT>` to convert between any two different units.
Import from `magic-numbers/time` or choose a subpath by output unit:

```ts
import { MS_IN_MINUTE, SECONDS_IN_HOUR } from "magic-numbers/time";
import { Days } from "magic-numbers/time/days";
import { Microseconds } from "magic-numbers/time/microseconds";

const timeout = 5 * MS_IN_MINUTE; // 300_000
const seconds = 2 * SECONDS_IN_HOUR; // 7200
const days = 3 * Days.WEEK; // 21
const microseconds = 2 * Microseconds.MILLISECOND; // 2000
```

`MS_IN_*` and `MILLISECONDS_IN_*` are interchangeable.

| Group            | Output subpaths under `magic-numbers/time/`                                                 |
| ---------------- | ------------------------------------------------------------------------------------------- |
| Subsecond        | `attoseconds`, `femtoseconds`, `picoseconds`, `nanoseconds`, `microseconds`, `milliseconds` |
| Everyday         | `seconds`, `minutes`, `hours`, `days`, `weeks`, `fortnights`                                |
| Longer durations | `months`, `quarters`, `years`, `leap-years`, `decades`, `centuries`, `millennia`            |

These are fixed durations, not calendar calculations. A day is 24 hours, a week is 7 days,
and a fortnight is 14 days. A year is 365 days, a month is 1/12 of that year, and a quarter
is 3 such months. Use `LEAP_YEAR` for 366 days. Decades, centuries, and millennia use
365-day years. Very large or fractional conversions can lose precision as JavaScript numbers.

## Data conversions

Multiply by `<OUTPUT_UNITS>_IN_<INPUT_UNIT>` to convert between any two different units.
Import from `magic-numbers/data` or choose a subpath by output unit:

```ts
import { BITS_IN_NIBBLE } from "magic-numbers/data/bits";
import { Bytes } from "magic-numbers/data/bytes";
import { MEBIBYTES_IN_GIB } from "magic-numbers/data/mebibytes";
import { Megabytes } from "magic-numbers/data/megabytes";

const bits = 3 * BITS_IN_NIBBLE; // 12
const bytes = 2 * Bytes.MBIT; // 250_000
const megabytes = 5 * Megabytes.MIB; // 5.24288
const mebibytes = 2 * MEBIBYTES_IN_GIB; // 2048
```

The 43 units include `BIT` → `bits`, `NIBBLE` → `nibbles` (4 bits), and `BYTE` → `bytes` (8 bits).
The table pairs each prefixed input key with its output subpath under `magic-numbers/data/`.
Decimal prefixes use powers of 1000; binary prefixes use powers of 1024.

| Decimal bytes        | Decimal bits          | Binary bytes         | Binary bits           |
| -------------------- | --------------------- | -------------------- | --------------------- |
| `KB` → `kilobytes`   | `KBIT` → `kilobits`   | `KIB` → `kibibytes`  | `KIBIT` → `kibibits`  |
| `MB` → `megabytes`   | `MBIT` → `megabits`   | `MIB` → `mebibytes`  | `MIBIT` → `mebibits`  |
| `GB` → `gigabytes`   | `GBIT` → `gigabits`   | `GIB` → `gibibytes`  | `GIBIT` → `gibibits`  |
| `TB` → `terabytes`   | `TBIT` → `terabits`   | `TIB` → `tebibytes`  | `TIBIT` → `tebibits`  |
| `PB` → `petabytes`   | `PBIT` → `petabits`   | `PIB` → `pebibytes`  | `PIBIT` → `pebibits`  |
| `EB` → `exabytes`    | `EBIT` → `exabits`    | `EIB` → `exbibytes`  | `EIBIT` → `exbibits`  |
| `ZB` → `zettabytes`  | `ZBIT` → `zettabits`  | `ZIB` → `zebibytes`  | `ZIBIT` → `zebibits`  |
| `YB` → `yottabytes`  | `YBIT` → `yottabits`  | `YIB` → `yobibytes`  | `YIBIT` → `yobibits`  |
| `RB` → `ronnabytes`  | `RBIT` → `ronnabits`  | `RIB` → `robibytes`  | `RIBIT` → `robibits`  |
| `QB` → `quettabytes` | `QBIT` → `quettabits` | `QIB` → `quebibytes` | `QIBIT` → `quebibits` |

Conversion factors are JavaScript `number` values. Fractional results can round, and integers above
`Number.MAX_SAFE_INTEGER` may lose precision. For example, one pebibyte is exactly 2⁵³ bits,
but adding one bit to that value won't change it.

## Mass conversions

Multiply by `<OUTPUT_UNITS>_IN_<INPUT_UNIT>` to convert between any two different units.
Import from `magic-numbers/mass` or choose a subpath by output unit:

```ts
import { GRAMS_IN_POUND, Grams } from "magic-numbers/mass/grams";
import { KILOGRAMS_IN_MILLIGRAM } from "magic-numbers/mass/kilograms";
import { TroyOunces } from "magic-numbers/mass/troy-ounces";

const kilograms = 500 * KILOGRAMS_IN_MILLIGRAM; // 0.0005
const grams = 2 * GRAMS_IN_POUND; // 907.18474
const goldInGrams = 2 * Grams.TROY_OUNCE; // 62.2069536
const goldInTroyOunces = 960 * TroyOunces.GRAIN; // 2
```

| Group                     | Output subpaths under `magic-numbers/mass/`                                                                                                                           |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Metric                    | `tonnes`, `kilograms`, `hectograms`, `decagrams`, `grams`, `decigrams`, `centigrams`, `milligrams`, `micrograms`, `nanograms`, `picograms`, `femtograms`, `attograms` |
| Imperial and US customary | `long-tons`, `short-tons`, `stones`, `pounds`, `ounces`, `drams`, `grains`                                                                                            |
| Specialized               | `carats`, `troy-ounces`, `daltons`                                                                                                                                    |

A `TONNE` is 1,000 kg, a `LONG_TON` is 2,240 lb, and a `SHORT_TON` is 2,000 lb.
`OUNCE` and `DRAM` refer to avoirdupois mass, not volume. Use `TROY_OUNCE` for precious metals.
One metric carat is 0.2 g. Dalton conversions use the [2022 CODATA estimate](https://physics.nist.gov/cgi-bin/cuu/Value?ukg=) of approximately 1.66053906892 × 10⁻²⁴ g.
