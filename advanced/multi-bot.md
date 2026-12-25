# Multi-Bot Setup

Telegram limits how much one bot can do. If many people stream at once, add more bots to share the work. You still only talk to your main bot.

For every request, FSB picks a bot that Telegram isn't asking to wait. If there are several, it takes the one with the fewest streams. One stream always uses one bot, so more bots don't make a single download faster.

## Add bots

1. Create more bots with [@BotFather](https://telegram.dog/BotFather), like you did for the [first one](../getting-started/prerequisites.md#_2-bot-token).
2. Add each of them to your log channel as an **administrator** that can post messages.
3. Put their tokens in `fsb.env`:

   ```ini
   # your main bot
   BOT_TOKEN=123456789:ABCdefGHI

   # the extra bots
   MULTI_TOKEN1=987654321:JKLmnoPQR
   MULTI_TOKEN2=567891234:STUvwxYZa
   ```

4. Restart the bot. The logs show `Successfully started 2/2 bots`.

Start with 2 to 4 extra bots, and add more if you still see `FLOOD_WAIT` in the logs. A channel can have up to 50 administrators, so that's the limit.

Send `/stats` to your main bot to see how busy each bot is. For this you need to be the [owner](../configuration/index.md#who-can-use-the-bot).

## Let FSB add the bots

FSB can add the extra bots to your channel for you. For that it logs in to a Telegram account that can add administrators there.

::: warning Use this with care
The session gives full access to that account, so keep it secret. Telegram sometimes bans new accounts that do this.
:::

1. Run this in the bot's folder, with your own API ID and hash:

   ::: code-group
   ```bash [Linux/macOS/Termux]
   ./fsb session --api-id 1234567 --api-hash 0123456789abcdef
   ```
   ```powershell [Windows]
   .\fsb.exe session --api-id 1234567 --api-hash 0123456789abcdef
   ```
   :::

2. On your phone, open Telegram's **Settings**, then **Devices**, then **Link Desktop Device**. Scan the QR code.
3. Copy the session it prints into `fsb.env` as `USER_SESSION`, then restart the bot.
