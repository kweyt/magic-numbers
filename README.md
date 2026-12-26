# magic-numbers

Named numeric constants and runtime enums for JavaScript and TypeScript. ESM, with no runtime dependencies.

Import from a category:

```ts
import { BYTES_IN_KIB } from "magic-numbers/data";
import { HTTP_OK, HTTP_NOT_FOUND } from "magic-numbers/http";
import { MS_IN_SECOND, MS_IN_MINUTE, MS_IN_HOUR } from "magic-numbers/time";
```

Or mix categories at the package root:

```ts
import { HTTP_OK, MS_IN_SECOND } from "magic-numbers";

const timeout = 5 * MS_IN_SECOND; // 5000
const isOk = (status: number) => status === HTTP_OK;
```

## Enums

Each category also exports a numeric enum, available from the root as well:

```ts
import { Bytes, HttpStatus, Milliseconds } from "magic-numbers";

const cacheLifetime = 2 * Milliseconds.HOUR; // 7_200_000
const uploadLimit = 5 * Bytes.MIB; // 5_242_880
const status = HttpStatus.NOT_FOUND; // 404
const name = HttpStatus[status]; // "NOT_FOUND"
```

| Category              | Constants                                                                  | Enum           |
| --------------------- | -------------------------------------------------------------------------- | -------------- |
| [Time](./src/time.ts) | `MS_IN_SECOND` through `MS_IN_WEEK`                                        | `Milliseconds` |
| [HTTP](./src/http.ts) | `HTTP_OK`, `HTTP_NOT_FOUND`, `HTTP_TOO_MANY_REQUESTS`, …                   | `HttpStatus`   |
| [Data](./src/data.ts) | `BYTES_IN_KB` through `BYTES_IN_PB`, `BYTES_IN_KIB` through `BYTES_IN_PIB` | `Bytes`        |

Time values are fixed durations: a day is 24 hours and a week is 7 days.
Data sizes use decimal units (1 KB = 1000 bytes) and binary units (1 KiB = 1024 bytes).
