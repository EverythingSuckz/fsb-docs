# Deployment

On a server, the bot stays online when your computer is off, and your links work everywhere.

## On your own server

This works on Linux servers that use systemd, like Ubuntu and Debian.

First follow [Installation](./installation.md#install-command) on the server, up to filling in `fsb.env`. Then make the bot start by itself:

1. Copy the bot to its own folder, with its own user. Run this where the `FSB` folder is:

   ```bash
   sudo useradd --system --user-group fsb
   sudo mkdir -p /opt/fsb
   sudo cp FSB/fsb FSB/fsb.env /opt/fsb/
   sudo chown -R fsb:fsb /opt/fsb
   sudo chmod 600 /opt/fsb/fsb.env
   ```

2. Save this as `/etc/systemd/system/fsb.service`:

   ```ini
   [Unit]
   Description=Telegram File Stream Bot
   Wants=network-online.target
   After=network-online.target

   [Service]
   User=fsb
   WorkingDirectory=/opt/fsb
   ExecStart=/opt/fsb/fsb run
   Restart=always
   RestartSec=10

   [Install]
   WantedBy=multi-user.target
   ```

3. Start it, now and after every reboot:

   ```bash
   sudo systemctl enable --now fsb
   ```

| To | Run |
|---|---|
| See what it's doing | `journalctl -u fsb -f` |
| Use changed settings | `sudo systemctl restart fsb` |
| Upgrade | `sudo /opt/fsb/fsb upgrade`, then restart it |

### Without a domain

Set `HOST` in `/opt/fsb/fsb.env` to your server's IP address, like `http://203.0.113.5:8080`. Open port 8080 in your firewall, then restart the bot.

### With a domain and HTTPS

[Caddy](https://caddyserver.com/docs/install) gets a certificate for you and renews it.

1. Point your domain to the server's IP address and open ports 80 and 443.
2. Install Caddy and put this in `/etc/caddy/Caddyfile`:

   ```txt
   stream.example.com {
       reverse_proxy localhost:8080
   }
   ```

3. Set `HOST=https://stream.example.com` in `/opt/fsb/fsb.env`.
4. Restart both:

   ```bash
   sudo systemctl restart caddy fsb
   ```

## On Koyeb

Koyeb runs the bot for you, with HTTPS included.

::: warning It asks for a credit card
New accounts start on a paid plan and are charged for it. You can switch to the Starter plan, which has one free service. Check [their pricing page](https://www.koyeb.com/docs/faqs/pricing) first.
:::

[![Deploy to Koyeb](https://www.koyeb.com/static/images/deploy/button.svg)](https://app.koyeb.com/deploy?type=docker&name=file-stream-bot&image=ghcr.io/everythingsuckz/fsb:latest&env%5BAPI_HASH%5D=&env%5BAPI_ID%5D=&env%5BBOT_TOKEN%5D=&env%5BHOST%5D=https%3A%2F%2F%7B%7B+KOYEB_PUBLIC_DOMAIN+%7D%7D&env%5BLOG_CHANNEL%5D=&env%5BPORT%5D=8038&ports=8038%3Bhttp%3B%2F&hc_protocol%5B8038%5D=tcp&hc_grace_period%5B8038%5D=5&hc_interval%5B8038%5D=30&hc_restart_limit%5B8038%5D=3&hc_timeout%5B8038%5D=5&hc_path%5B8038%5D=%2F&hc_method%5B8038%5D=get)

Click the button and fill in your four values. The rest is already set.

::: details Set it up by hand
1. Create an app from the Docker image `ghcr.io/everythingsuckz/fsb:latest`.
2. Add `API_ID`, `API_HASH`, `BOT_TOKEN` and `LOG_CHANNEL`.
3. Set `PORT` to `8038` and expose the same port.
4. Set `HOST` to `https://` and the public domain Koyeb shows for your app.
:::

## Next steps

- [Choose who can use the bot](../configuration/index.md#who-can-use-the-bot)
- [Add more bots](../advanced/multi-bot.md) if many people use it
