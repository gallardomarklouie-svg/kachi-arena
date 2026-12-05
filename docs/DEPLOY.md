# Deploying PC WORTH: KACHI ARENA

One Node process serves both the browser client (`client/dist`) over HTTP **and** the game WebSocket on the
same port (default `7350`). Browser players open `http://HOST:7350`; desktop players set the server URL to
`ws://HOST:7350` (or `wss://...` behind HTTPS). Up to 10 players per room.

## Run locally (no Docker)
```bash
npm install
npm run build -w client
node server/src/index.js          # http://localhost:7350  (PORT env to change)
node server/test-bot.js           # smoke test
```
Env: `PORT` (default 7350), `STATIC_DIR` (default `client/dist`). Health check: `GET /healthz`.

## Linux server with Docker
```bash
git clone <repo> kachi-arena && cd kachi-arena    # or copy the folder
docker compose up -d --build
docker compose logs -f
```
Open TCP 7350 in the firewall (`sudo ufw allow 7350/tcp`), then share `http://SERVER_IP:7350`.

### HTTPS (recommended for public use)
Put a reverse proxy in front and forward WebSocket upgrades. Caddy example (`/etc/caddy/Caddyfile`):
```
arena.example.com {
    reverse_proxy localhost:7350
}
```
Caddy handles certificates and WebSockets automatically. Players then use `https://arena.example.com`
(browser) or `wss://arena.example.com` (desktop). The client picks `wss://` automatically on HTTPS pages.

Update: `git pull && docker compose up -d --build`.

## Quick free option: play with friends from your own PC
Start the server locally (`node server/src/index.js`), then expose port 7350 with one of these:

**Cloudflare Tunnel (quick tunnel, no account needed)**
```bash
cloudflared tunnel --url http://localhost:7350
```
It prints `https://<random>.trycloudflare.com`. Friends open that in a browser; desktop players use
`wss://<random>.trycloudflare.com`. URL changes on each run.

**Tailscale Funnel (needs a Tailscale account)**
```bash
tailscale funnel 7350
```
Gives `https://<machine>.<tailnet>.ts.net`. For friends already on your tailnet, plain
`http://<machine>:7350` works without Funnel.

**Same LAN:** just share `http://<your-LAN-IP>:7350` (allow port 7350 in Windows Firewall).

Latency note: tunnels add a hop; for regular play a small VPS near players (e.g. Singapore) is better.

## Desktop app (Windows portable .exe)
```bash
cd desktop
npm install
npm run dist        # builds client, copies to desktop/app, outputs D:\kachi-build\KachiArena-<ver>-portable.exe
npm start           # run in dev
```
Default server URL is in `desktop/config.json`; players change it in-app with **Game > Server settings (F2)**
(saved to `%APPDATA%\kachi-arena-desktop\config.json`). `KACHI_SERVER` env var also overrides.

Client server-URL resolution order: desktop setting > `?server=wss://...` query param > `VITE_WS_URL` build env >
same origin (when served by the game server) > `ws://<host>:7350` (Vite dev on :5180).
