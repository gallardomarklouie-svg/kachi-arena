# Performance

Target: 16 GB RAM, 4-core CPU, 1080p. This PC (RTX 4080) should match the monitor refresh rate; an Iris Xe laptop should hold 60 FPS.

## How to measure
- Client: `D:\kachi-tmp\perf\measure.mjs` (puppeteer-core + Chrome; joins a bot match and records FPS, worst frame, draw calls, triangles, JS heap, texture MB and total Chrome memory).
  `THROTTLE=4 GFX=auto node measure.mjs "http://localhost:7350/?kadebug" out.json 40 --disable-gpu-vsync --disable-frame-rate-limit [--force_low_power_gpu]`
- Server: `node server/perf-bench.js` (10 bot heroes, 5 simulated minutes: step time and snapshot size).
- In game: **F3** shows FPS, the worst frame and ping.

## What caused the lag
1. **Shader compile stalls (the main cause).** In a match, each new hero, creep or VFX material compiled its shader on first draw and blocked the frame for 0.2–2.9 s (profile: `getProgramInfoLog`/`getProgramParameter`). VFX code also disposed its materials after each effect, so three.js threw the program away and compiled it again on the next cast.
2. Off-screen creeps ran their skeletal animation every frame.
3. Snapshots averaged 16.1 KB (target ≤ 15 KB) because every creep sent its ability cooldowns and `owner: null`.

## Fixes
| Change | File |
|---|---|
| `renderer.debug.checkShaderErrors` is off in production builds, so first-use shaders no longer force a blocking info-log read | render/scene.js |
| `Material.dispose()` is a no-op, so shader programs stay cached and repeat casts don't recompile. The number of distinct programs is small and fixed. Geometries and textures are still disposed | render/scene.js |
| Background shader warm-up: when objects are added, `renderer.compileAsync` (parallel compile) runs before they are drawn | render/quality.js, main.js |
| Off-screen creeps animate at about 8 Hz (they can't be seen); on-screen creeps still animate every frame | render/creeps.js, main.js |
| Quality governor (Auto/High/Medium in F1). Auto lowers, one step at a time, pixel ratio 1.5→1.25→1.0, shadow map 2048→1024, bloom resolution and the VFX particle cap when FPS stays under 50, and raises them again above 58 | render/quality.js, vfx/system.js |
| FPS limit in F1 (Unlimited = monitor refresh via rAF, 144, 120 or 60), and an F3 FPS/ping counter. Ping uses a new `ping`/`pong` message | render/perfhud.js, controls.js, protocol.js, server index.js |
| Creeps no longer send `cds` or a null `owner` in snapshots | server/src/sim/game.js |
| Electron: `ignore-gpu-blocklist`, GPU rasterization, renderer V8 heap capped at 1 GB, background throttling off | desktop/main.js |

## Numbers (live match, 1080p, Chrome)
| Scenario | Before | After |
|---|---|---|
| RTX 4080, no throttle, uncapped: avg FPS | 35 (with 60 Hz vsync; dips to 16, p95 frame 61 ms) | 167–259 (p95 frame 6–9 ms) |
| RTX 4080: worst frame after warm-up (seconds 20–30) | 66–100 ms (repeated compile stalls) | 11–14 ms |
| RTX 4080: 2–3 s stalls in the first ~15 s of a match | yes | still 1–2 (first-time model and shader setup) |
| Same match with warm-up disabled (A/B check) | 24–58 FPS, stalls up to 3.8 s | — |
| Intel UHD 770 + 4× CPU throttle, Auto | 13–31 FPS, stalls up to 2.9 s throughout | 31–34 FPS steady after 15 s, worst frame about 100 ms |
| Server step (10 heroes + about 55 creeps) | avg 0.13 ms, p99 0.42 ms | same (target < 5 ms ✔) |
| Snapshot size (avg / max) | 16.1 KB / 18.8 KB | 13.7 KB / 16.6 KB (~267 KB/s per client) |
| JS heap | 25–50 MB | 25–55 MB, no growth |
| Total Chrome memory (all processes, includes the GPU process) | 1.3–1.6 GB | 1.6–1.8 GB (shader programs are kept; texture estimate about 245 MB) |

Notes
- The iGPU test is pessimistic. Chrome rendered on the UHD 770 while the window sat on a monitor driven by the RTX, so every frame was copied between GPUs. Turning shadows off, turning bloom off or using pixel ratio 0.75 did **not** raise FPS (about 20 FPS in each case), so that setup is limited by the copy and the driver, not by fill rate. Retest on a real Iris Xe laptop with F3 on.
- Not done yet: KTX2/Basis texture compression for the GLBs (needs the KTX-Software `toktx` tool on this PC). The 4096² ground canvas (about 85 MB of VRAM) is the largest single texture. Possible next steps: pre-warm shaders behind the loading screen to remove the first-15 s stalls; LOD or instancing for creeps; delta snapshots.

## Creep first-appearance hitch (5 Dec)
Cause: every creep added its own `PointLight` (procedural glow + GLB rim light), so each new creep changed the scene light count and three.js recompiled every lit material (0.3-0.7 s once per new count).
Fix: `render/lightpool.js` keeps a fixed pool of 6 point lights that follow the light markers (`rimLight()`) nearest the camera target; light count never changes. Plus `Quality.prewarm` at match start: all creep GLBs (fetched in the lobby, `preloadCreeps`) + procedural creeps + every VFX texture are compiled (colour and shadow pass) and uploaded off-screen. The grand-VFX lamp is one more fixed light.
Headless capture runs after the fix (uncapped, 1280x720): 92-253 FPS, worst frame 13-40 ms with captures running in parallel with the balance sim; no compile stalls when creeps walk on screen.
