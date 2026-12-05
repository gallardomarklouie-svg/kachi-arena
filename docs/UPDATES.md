# Updates: how players get new versions without reinstalling

There are two layers:

1. **Game content (client/UI/heroes/maps): instant, no app update.** The desktop app loads the game from the
   game server (`http(s)://<server>/`). Deploy a new `client/dist` to the server and every desktop and browser
   player gets it on the next launch or reload (F5 in the app). The client bundled in the app is only used
   when the server can't be reached (offline fallback).
2. **App shell (Electron, `desktop/`): auto-update with electron-updater.** You only need this when `desktop/`
   itself changes, which is rare. The app checks `<server>/updates/` when it starts and every 2 hours,
   downloads updates in the background, then shows a **Restart to update** prompt.

## Version handshake
`GET /version` returns `{ "clientBuild": "<hash of index.html>", "minAppVersion": "x.y.z" }`.
Set `MIN_APP_VERSION` on the server (env, e.g. in docker-compose `environment:`) when a server change needs
a newer shell. Older apps then show "Updating…", download the update, and restart into it on their own.

## Release steps: game content only (most releases)
```bash
npm run build -w client        # then redeploy the server (docker compose up -d --build)
```
Players don't need to do anything.

## Release steps: new desktop shell
1. Bump `"version"` in `desktop/package.json` (e.g. 0.1.0 -> 0.1.1). Auto-update only fires when the version goes up.
2. Build:
   - Windows (on this PC): `cd desktop && npm run dist`. Output goes to `D:\kachi-build\`:
     `KachiArena-Setup-<ver>.exe`, `KachiArena-Setup-<ver>.exe.blockmap`, `latest.yml`.
     Optional portable build (no auto-update): `npm run dist:portable`.
   - Mac (must run on a Mac): `cd desktop && npm install && npm run dist:mac`. This produces
     `KachiArena-<ver>-arm64.dmg/.zip`, `KachiArena-<ver>-x64.dmg/.zip`, the `.blockmap` files and `latest-mac.yml`.
3. Copy **all** of those files into the server's `updates/` folder (repo root `updates/`, or `UPDATES_DIR`).
   With Docker, mount it: add `volumes: ["./updates:/app/updates"]` to the service. Copy the installers first
   and `latest*.yml` last, so players never see a yml that points to a file that isn't there yet.
4. Optional: raise `MIN_APP_VERSION` if older shells must update.
5. First install for new players: give them `http(s)://<server>/updates/KachiArena-Setup-<ver>.exe`.
   It installs per-user with one click, needs no admin rights, and updates itself after that.

The feed URL is taken from the server URL the player configured (Game > Server settings), so the same build
works for any server. The URL baked into `app-update.yml` is only a placeholder.

The Windows build is **unsigned**, so SmartScreen shows "Windows protected your PC" on first install
(More info -> Run anyway). Auto-update still works. An optional code-signing certificate removes the warning.

## Mac notes
- Mac builds **must be built on macOS**: a Mac, or CI such as a GitHub Actions `macos-latest` runner
  (`npm ci && npm run dist:mac` in `desktop/`, after building the client). They can't be built on Windows.
- Targets are dmg (first install) and **zip (required: electron-updater on Mac updates from the zip)**, for arm64 + x64.
- **Mac auto-update requires a signed and notarized app.** Without that, Squirrel.Mac refuses updates and
  Gatekeeper blocks the app. What the owner needs:
  1. **Apple Developer Program** membership: US$99/year (developer.apple.com/programs). Enroll as an
     organization (needs a D-U-N-S number, free) or as an individual.
  2. A **"Developer ID Application"** certificate, created in the developer account and exported as a `.p12` with a password.
  3. For notarization, an **App Store Connect API key** (Key ID, Issuer ID, `.p8` file) or an Apple ID with an
     app-specific password plus the Team ID.
  4. Build environment variables: `CSC_LINK=<p12 path or base64>`, `CSC_KEY_PASSWORD=...`, then either
     `APPLE_API_KEY=<.p8 path>`, `APPLE_API_KEY_ID`, `APPLE_API_ISSUER`, or `APPLE_ID`,
     `APPLE_APP_SPECIFIC_PASSWORD`, `APPLE_TEAM_ID`. Add `"notarize": true` and `"hardenedRuntime": true`
     under `build.mac` in `desktop/package.json`.
  5. A **square icon** (1024x1024 PNG or .icns) at `desktop/build/icon.png`. The current logo is 1388x317,
     which works on Windows but not for a Mac icon. Use an official square PC Worth/Kachi mark (don't redraw it).
- **Until then, Mac users play in the browser** at `http(s)://<server>/`. It's the same game and the same rooms,
  and it's always up to date.
