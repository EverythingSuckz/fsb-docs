# Configuration

The bot reads its settings from a file called `fsb.env`, in the folder you start it from. Environment variables work too. Restart the bot after a change.

The [Config Generator](./generator.md) makes this file for you.

## Required

| Setting | What it is |
|---|---|
| `API_ID` | API ID from [my.telegram.org](https://my.telegram.org) |
| `API_HASH` | API hash from [my.telegram.org](https://my.telegram.org) |
| `BOT_TOKEN` | Token from [@BotFather](https://telegram.dog/BotFather) |
| `LOG_CHANNEL` | ID of the channel where the bot keeps files |

[Prerequisites](../getting-started/prerequisites.md) shows where to find them.

## Links

| Setting | Default | What it does |
|---|---|---|
| `HOST` | Your local address | Start of every link, like `https://stream.example.com` |
| `PORT` | `8080` | Port the bot listens on |
| `HASH_LENGTH` | `6` | Length of the code in links, from `5` to `32` |
| `USE_PUBLIC_IP` | `false` | Use your public IP when `HOST` is empty. Only works if port 80 is open too, so it's better to set `HOST` |

::: tip Set HOST to share links
Without it, links use your computer's local address, like `http://192.168.1.5:8080`. Those only open in your own network.
:::

## Who can use the bot

| Setting | Default | What it does |
|---|---|---|
| `ALLOWED_USERS` | Everyone | User IDs that can use the bot, like `12345,67890`. Don't put spaces between them |
| `OWNER_ID` | First of `ALLOWED_USERS` | User ID that can send `/stats` to see how the bot is doing |

Anyone who has a link can open it, even if they can't use the bot.

## More bots

| Setting | Default | What it does |
|---|---|---|
| `MULTI_TOKEN1`, `MULTI_TOKEN2`, … | None | Tokens of [extra bots](../advanced/multi-bot.md) |
| `USER_SESSION` | None | Lets FSB [add the extra bots](../advanced/multi-bot.md#let-fsb-add-the-bots) to your channel |
| `USE_SESSION_FILE` | `true` | Remember the logins of the extra bots, for faster restarts |

## Speed

[Stream Tuning](../advanced/stream-tuning.md) explains these.

| Setting | Default | What it does |
|---|---|---|
| `STREAM_CONCURRENCY` | `4` | Parts to load at once, for each stream |
| `STREAM_BUFFER_COUNT` | `8` | Parts to load ahead |
| `STREAM_TIMEOUT_SEC` | `30` | Seconds to wait for a part |
| `STREAM_MAX_RETRIES` | `3` | Tries for each part before the stream stops |

## Telegram's limits

| Setting | Default | What it does |
|---|---|---|
| `RATE_LIMIT_INTERVAL_MS` | `100` | Milliseconds between requests to Telegram, for each bot |
| `RATE_LIMIT_BURST` | `5` | Requests allowed back to back |
| `FLOOD_WAIT_MAX_RETRIES` | `10` | Tries after Telegram asks to wait. `0` means no limit |
| `FLOOD_WAIT_MAX_WAIT_SEC` | `300` | Longest wait to accept, in seconds |
| `SEND_DELAY_MS` | `250` | Milliseconds between replies in the same chat. `0` turns it off |

## Finding problems

| Setting | Default | What it does |
|---|---|---|
| `DEV` | `false` | Show detailed logs |

The bot also keeps its logs in `logs/app.log`.
