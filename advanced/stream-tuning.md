# Stream Tuning

The defaults work well for most people. Change one setting at a time, and only if something is slow.

FSB loads a file from Telegram in parts of up to 1 MB. These settings decide how.

| Setting | Default | When to raise it |
|---|---|---|
| `STREAM_CONCURRENCY` | `4` | Downloads are slower than your connection. Too high, and Telegram asks your bot to wait |
| `STREAM_BUFFER_COUNT` | `8` | Videos stutter. Each stream then needs more memory |
| `STREAM_TIMEOUT_SEC` | `30` | Your server's connection is slow |
| `STREAM_MAX_RETRIES` | `3` | Streams stop on a bad connection |

## Memory

One stream needs up to about 1 MB for each part it loads at once or ahead. With the defaults that's about 12 MB, so 20 streams need about 240 MB.

## Telegram's limits

Each bot sends about 10 requests per second at most, shared by all its streams. With parts of 1 MB that's about 10 MB per second.

If you need more for many people at once, [add more bots](./multi-bot.md). That's safer than sending more requests with `RATE_LIMIT_INTERVAL_MS`.

If the logs show `FLOOD_WAIT`, lower `STREAM_CONCURRENCY` or add more bots.

## Examples

Starting points, not measured limits:

::: code-group
```ini [Home or small server]
STREAM_CONCURRENCY=4
STREAM_BUFFER_COUNT=8
```
```ini [Fast server]
STREAM_CONCURRENCY=6
STREAM_BUFFER_COUNT=12
```
```ini [Fast server with extra bots]
STREAM_CONCURRENCY=8
STREAM_BUFFER_COUNT=16
```
:::
