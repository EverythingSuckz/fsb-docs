# Troubleshooting

First look at the last lines the bot printed. They're also in `logs/app.log`. If you need more detail, set `DEV=true` and restart the bot.

## The bot doesn't start

**`ENV file not found`**: the bot looks for `fsb.env` in the folder you start it from. Go to that folder first, and check that the file isn't called `fsb.env.txt`. With Docker you can ignore this message.

**`Error while parsing env variables`**: a setting is missing or wrong. The message names it. In `ALLOWED_USERS`, don't put spaces after the commas.

**`Failed to start main bot`**: check `API_ID`, `API_HASH` and `BOT_TOKEN`. If they're right, your network may block Telegram.

**`Server failed to start`**: another program probably uses the port. Choose another one with `PORT`.

## The bot doesn't reply with a link

- Is the bot an administrator in your log channel, and can it post messages?
- Does `LOG_CHANNEL` start with `-100`?
- If it says you're not allowed to use it, add your user ID to `ALLOWED_USERS`.

## Links don't open

**They work at home, but not elsewhere**: set `HOST` to an address people can reach from outside, and open the port in your firewall or router. [Deployment](../getting-started/deployment.md) shows how.

**There are no buttons under the link**: `HOST` is a `localhost` address. Telegram doesn't allow those on buttons.

**The page says `invalid hash`**: part of the link is missing. Copy it again. This also happens to old links after you change `HASH_LENGTH`.

**An old link stopped working**: the file was deleted from your log channel. Send it to the bot again.

## Streams are slow or stop

**The logs show `FLOOD_WAIT`**: Telegram asks your bot to slow down. It waits and tries again by itself. If it happens often, [add more bots](./multi-bot.md) or lower `STREAM_CONCURRENCY`.

**A video takes long to start**: some videos keep their index at the end of the file, so the player has to load that first. A server closer to Telegram's also helps.

**A stream stops halfway**: raise `STREAM_TIMEOUT_SEC` and `STREAM_MAX_RETRIES`.

**The server runs out of memory**: lower `STREAM_BUFFER_COUNT`. [Stream Tuning](./stream-tuning.md#memory) shows how much memory a stream needs.

## Still stuck?

Ask in the [Telegram group](https://t.me/AlteredVoid) or [open an issue](https://github.com/EverythingSuckz/TG-FileStreamBot/issues). Tell us what you did, your system, and the last lines of the log. Remove your tokens first.
