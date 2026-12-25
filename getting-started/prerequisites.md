# Prerequisites

You need four values from Telegram. Keep them somewhere safe while you follow the steps:

| Value | What it is |
|---|---|
| `API_ID` and `API_HASH` | Let the bot connect to Telegram |
| `BOT_TOKEN` | The password of your bot |
| `LOG_CHANNEL` | The channel where the bot keeps your files |

::: warning Keep these secret
Anyone with your bot token can control your bot. Don't post these values in chats, screenshots or GitHub issues.
:::

## 1. API ID and API hash

1. Go to [my.telegram.org](https://my.telegram.org) and log in with your phone number.

   ![The login page of my.telegram.org, asking for a phone number](/screenshots/my_telegram.png)

2. Click **API development tools**.

   ![The menu after logging in, with API development tools at the top](/screenshots/api_dev_tools.png)

3. Create an application. The title and short name can be anything. Choose **Other** as the platform.

   ![The form to create an application](/screenshots/create_app.png)

4. Copy your `api_id` and `api_hash`.

   ![The page that shows the api_id and api_hash](/screenshots/api_id_hash.png)

::: details Can the bot use my own Telegram account?
No. The API ID and hash only identify the app. The bot logs in with its own token.
:::

## 2. Bot token

1. Open [@BotFather](https://telegram.dog/BotFather) on Telegram.

   ![BotFather's profile on Telegram, with a blue check mark](/screenshots/bot_father.png)

2. Send `/newbot`, then choose a name and a username.

   ![Sending /newbot to BotFather](/screenshots/new_bot.png)

3. Copy the token. It looks like `123456789:ABCdefGHI...`

   ![BotFather's reply with the token](/screenshots/bot_token.png)

## 3. Log channel

The bot keeps a copy of every file in a channel. If you delete a file there, its link stops working.

1. Create a new channel on Telegram and make it **private**.
2. Add your bot as an **administrator** that can post messages.
3. Get the channel ID. Post a message in the channel, forward it to [@MissRose_bot](https://telegram.dog/MissRose_bot), then reply to the forwarded message with `/id`. The ID starts with `-100`.

   ![Rose's reply, with the channel ID marked in red](/screenshots/rose_channel_id.png)

::: tip Your own user ID
Rose's reply also shows your user ID. You need it if only you should be able to use the bot.
:::

## Next step

Put your values into the [Config Generator](../configuration/generator.md).
