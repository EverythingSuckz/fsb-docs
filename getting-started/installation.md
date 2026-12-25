# Installation

You need the four values from [Prerequisites](./prerequisites.md) first. Then pick one way:

- **[Install command](#install-command)**: the easiest, for Windows, macOS and Linux
- **[Docker](#docker)**: if you already use it
- **[Manual download](#manual-download)**: if you'd rather not run a script
- **[Build it yourself](#build-it-yourself)**: if you want to change the code

## Install command

1. Open a terminal (PowerShell on Windows) and run:

   ::: code-group
   ```bash [Linux/macOS/Termux]
   curl -sL https://filestream.bot/install | bash
   ```
   ```powershell [Windows]
   irm https://filestream.bot/install.ps1 | iex
   ```
   :::

   On Linux and macOS it asks a few questions. Press Enter to keep the suggested answer.

2. Open the new `FSB` folder and fill in `fsb.env`. Or make the file with the [Config Generator](../configuration/generator.md) and put it there.

3. Start the bot:

   ::: code-group
   ```bash [Linux/macOS/Termux]
   cd FSB
   ./fsb run
   ```
   ```powershell [Windows]
   cd FSB
   .\fsb.exe run
   ```
   :::

It's ready when you see `Server started`. Keep the window open, the bot stops when you close it.

## Send your first file

Open your bot on Telegram, send `/start`, then any file. It replies with a link:

- **Download** saves the file.
- **Stream** plays it in the browser. You get this button for videos, music and PDFs.

::: tip The link doesn't open on another device?
Without a `HOST` setting, links only work in your own network. [Deployment](./deployment.md) shows how to make them work everywhere.
:::

## Docker

1. Make an `fsb.env` with the [Config Generator](../configuration/generator.md). Fill in **Address for your links**, like `http://192.168.1.5:8080`. Inside Docker the bot can't find your address by itself.

2. In the same folder, start the bot:

   ```bash
   docker run -d --name fsb --restart always --env-file fsb.env -p 8080:8080 ghcr.io/everythingsuckz/fsb:latest
   ```

See what it's doing with `docker logs -f fsb`.

### Docker Compose

Or save this as `docker-compose.yaml` next to `fsb.env`:

```yaml
services:
  fsb:
    image: ghcr.io/everythingsuckz/fsb:latest
    container_name: fsb
    restart: always
    env_file: fsb.env
    ports:
      - "8080:8080"
```

Then start it:

```bash
docker compose up -d
```

If you change `PORT` in `fsb.env`, change `8080` here too.

## Manual download

1. Download the file for your system from the [latest release](https://github.com/EverythingSuckz/TG-FileStreamBot/releases/latest) and extract it. Take `arm64` for ARM computers, like a Raspberry Pi or a Mac with an M chip, and `amd64` for others.
2. Put your `fsb.env` in the same folder.
3. Open a terminal in that folder and start the bot. If macOS blocks it, use the [install command](#install-command) instead.

   ::: code-group
   ```bash [Linux/macOS/Termux]
   ./fsb run
   ```
   ```powershell [Windows]
   .\fsb.exe run
   ```
   :::

## Build it yourself

You need Git and [Go](https://go.dev/dl/) 1.25 or newer.

```bash
git clone https://github.com/EverythingSuckz/TG-FileStreamBot
cd TG-FileStreamBot
go build ./cmd/fsb
```

Put your `fsb.env` in this folder, then start the bot like after a [manual download](#manual-download).

## Upgrading

Run this in the bot's folder, then restart the bot. Your settings stay.

::: code-group
```bash [Linux/macOS/Termux]
./fsb upgrade
```
```powershell [Windows]
.\fsb.exe upgrade
```
:::

With Docker, get the new image and start the bot again:

::: code-group
```bash [Docker Compose]
docker compose pull
docker compose up -d
```
```bash [Docker]
docker pull ghcr.io/everythingsuckz/fsb:latest
docker rm -f fsb
docker run -d --name fsb --restart always --env-file fsb.env -p 8080:8080 ghcr.io/everythingsuckz/fsb:latest
```
:::

## Next steps

- [Put it on a server](./deployment.md) so it's always online.
- [Choose who can use it](../configuration/index.md#who-can-use-the-bot). By default, everyone can.
