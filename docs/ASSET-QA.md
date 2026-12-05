# Asset QA (Tripo models in game)

Pass 1: 5 Dec 2026. QA server copy on :7481 (client/dist), headless Chrome. Screenshots in `D:\kachi-tmp\qa\`.
Checked 49 GLBs in client/public/models (21 creeps, 12 heroes, 6 NPCs, 10 props). public/models and dist/models are in sync.

## Clean checks (no action)
- Textures: every GLB has an embedded WebP base colour. None missing.
- Yellow/gold: textures scanned for yellow/gold pixels (hue 32-65 deg, sat/val > 0.35): 0% on all 49 (max 0.1% loot-chest-lid). Loot chest tier colours are white / cyan / red, trim2 grey / blue / purple. No gold.
- Pivots: all GLBs are centred on X/Z with the bottom at y=0 (quantized node offset). Game code re-normalises the height anyway.
- Part recipes (models/props/parts/*.json): none has `"ready": true`, and none of their `glb` files exist on disk yet. So no primitive is shown where a Tripo part is already installed. ready.json lists the 9 loot-chest files and matches what is on disk.
- Loot chest (all 3 tiers, closed and open): Tripo base, lid, trim, core and holder all load and sit correctly. See `chest-front.png`, `chest-side.png`.

## Issues

| # | Asset | Problem | Suggested fix | Screenshot |
|---|---|---|---|---|
| 1 | creeps/malware-mite | Flat model (2.3 x 1.1 x 2.5 m footprint) scaled by height 1.1 (`KIND_H` in render/creeps.js). Each mite covers more ground than its camp leader, Trojan Knight. | Code (assembler): set `KIND_H['malware-mite']` to about 0.55, or scale small creeps by their largest dimension instead of height. | `camp-t2-a1.png` |
| 2 | creeps/popup-swarm | A single thin window (0.98 x 0.90 x 0.40 m) at 0.9 m tall. From the top-down camera you see its edge, so it is close to invisible at the t1 camp centre. It is one window, not a "swarm". | Code: raise `KIND_H['popup-swarm']` to about 1.6 and tilt the model back about 30 deg toward the camera. Art: a 3-window Tripo set would fit the name. | `camp-t1-a1.png` |
| 3 | creeps/glitch-bug | 0.8 m tall: a speck at camp zoom, smaller than one hero foot. | Code: `KIND_H['glitch-bug']` about 1.1. | `camp-t1-a1.png` |
| 4 | Static creeps and NPCs (14 creeps, 6 NPCs) | About 45k triangles each: the Tripo default with no decimation. A full map has more than 25 camp units, so over 1M triangles. Rigged creeps and heroes are 10-20k. | Tripo agent: export at 10-15k (or decimate with gltf-transform `simplify`) for adware, bios-wraith, botnet-queen, glitch-bug, guardian, kernel-panic-elemental, malware-mite, memory-leak, overclock-dragon, popup-swarm, ransomware-hydra, rootkit, spyware, zero-day and npc-*. Glitch-bug and mite matter most (many on the map). | none |
| 5 | City and camp props (store-shell, shop-counter, store-podium, billboard, tower-crane, holo-pylon, instanced boxes in instparts) | Still code primitives: flat black or dark boxes near camps (mini-a, t3f-a), the base shop, and the legend area. They read as untextured black cubes and hide some creeps (the mini-a mites are behind them). Expected until the Tripo parts land. | Install the recipe GLBs and set `ready: true` per part. Priority: the dark boxes near camps (instanced crates or racks), then shop-counter and store-podium at base. | `camp-mini-a.png`, `camp-t3f-a.png`, `store-A.png`, `legend-portal.png` |
| 6 | props/loot-chest-trim (all tiers) | Trim depth is 0.38-0.44 m and is placed at z=0 inside a base that is 0.8 m deep, so it is hidden in the closed chest. You only see thin wires once the lid opens. Rare and legendary closed chests look the same as common, apart from the gem and floor glow. | Code (lootchest.js): put the trim at the front face (z of about 0.4) or scale its depth to 0.82 so the tier trim shows. | `chest-front.png` |
| 7 | Skinned creeps (trojan-knight, firewall-sentinel, overheat-golem, ransomware-brute, blue-screen-titan, kernel-panic-avatar) | No visual fault. Their geometry bounds are about 2x the posed size (bind-pose bbox), so any bbox-based sizing or culling on them is unreliable. | Note for the assembler. Use the skeleton or posed `Box3.setFromObject(model, true)` if anything sizes from them. | none |

Trivial data fixes made this pass: none needed (ready.json and the recipe scales are consistent).

Rerun: `node D:\kachi-tmp\qa\run\cap.mjs` (game shots, needs a server on :7481); `node D:\kachi-tmp\qa\chest\shot.mjs` (chest harness, needs `node D:\kachi-tmp\qa\chest\serve.mjs` on :7482).

## Rolling QA (5 Dec 2026)

Harness: `node D:\kachi-tmp\qa\rolling\roll.mjs <tag>` (needs own server on :7481 from client/dist). Shots in `D:\kachi-tmp\qa\rolling\`. Logs frame times per view (rAF delta), console/HTTP errors, and which instanced env parts move.

### R1, about 09:05: env-fan (frame, blades, ledring), env-heatsink-base, env-ram-board, env-ram-heatspreader
- Build OK. No console errors, no 4xx/5xx.
- Frame time: avg 16.7 ms at all 8 views. Max 33 ms (one dropped frame) at camp-t2-a1 and camp-t3f-a when the camera moved there. No hitch over 50 ms when the new GLBs appear.
- Motion: instanced GLB parts with spin/bob animate (matrix changes between samples). Fan blades spin. Ledring blink is a colour pulse, not a matrix change, so it does not show in the motion probe.
- Scale: fan and heatsink sit at the camp edge, about the size of a small creep. Fine next to the creeps. See `p1-camp-mini-a.png` (heatsink top-left and top-right, fan left edge).
- Mixed props: heatsink = Tripo base + code-built dark fins (fins not ready yet); ram = Tripo board/heatspreader + code ledbar. That is expected; nothing is shown as a primitive when its own part is ready.
- Still dark code primitives (black cable coils, black dome/cylinders) at camp-ab-gold-a and others: parts not installed yet (issue 5 from pass 1). See `p1-camp-ab-gold-a.png`.
- No yellow/gold seen.

### Glow blow-out fix (coordinator request, 5 Dec)
- effects.js `spawn()`: the same fx kind within 1.5 m inside 0.35 s is now dropped, so per-tick fx can no longer stack additive glow into white blobs. `pillar()` peak opacity 0.7 -> 0.4.
- shops.js legend beam-column opacity 0.8 -> 0.45.
- actions.js Engineer W colour 0xd8c8d0 (near-white additive) -> 0x8a7f86.
- Build passes. Not yet confirmed with a headless Q+W cast at a camp.
- Placeholders still in place: black torus "tire" (env cable coil fallback, TorusGeometry instanced x21), plain black boxes/cylinders (instanced Box/Cylinder fallbacks at camps; store-shell, shop-counter, store-podium at base).

### R2: env-heatsink-fins installed (ready.json updated)
- Build OK. No errors. Avg frame time 16.7 ms; worst frame 33 ms at camp-t1-a1 and camp-boss. No hitch over 50 ms.
- Data fix: parts/env-heatsink.json had fins `ready: false` while ready.json lists them. Set to true. That flag only mirrors ready.json; the game loads from ready.json.
- Shots: `D:\kachi-tmp\qa\rolling\p2-*.png`.

### Engineer Q/W glow check (headless, camp-t1, e1-e10)
- Harness: `node D:\kachi-tmp\qa\rolling\eng.mjs <tag> Q|W` (learns the slot, walks to camp t1, attacks, casts, screenshots at +0.3/1/2/3.5 s, probes the additive layers).
- Cause: several additive layers on top of each other at hero chest height. Engineer impact white flash 3.2 m + bStarx 4.2 m + white bRays; projectile white core at rate 70; Q white star4 emitter 1.2 m; crossed shaft beams at full opacity; W white flash + 7 m paste decal at full opacity. The fx.spawn dedupe alone did not fix it (e2).
- Fixes (client):
  - vfx/grand.js: Engineer c2 white -> ice. impact() flash 3.2 -> 1.8, burst 4.2/6.5 -> 3/4.8 at 0.75 alpha, rays use the main colour at 0.5 alpha. basicImpact flash 1.6 -> 1.0. projHead core rate 70 -> 35, size 1.5 -> 0.8, alpha 0.7.
  - vfx/system.js: all additive particles x0.7; additive beams x0.6.
  - vfx/recipes.js: Engineer Q star4 white 1.2 m -> cyan 0.5 m at 0.5 alpha, tick ring cyan, zap burst smaller. W flash 3 -> 1.6, shock white -> cyan.
  - actions.js: paste decal 0.5 opacity, W colour darker.
- After: hero and creeps readable during Q and W (`e9Q-w-1000.png`, `e10W-w-1000.png`; before: `e1-w-1000.png`, `e2W-w-300.png`). Frames: max 33 ms, no hitch over 50 ms, no console errors.
- Announcement stack: no combo pop fired in these runs (one hero against creeps), so the stack was not seen.

### R3: env-cable-coil + env-ram-ledbar installed
- Build OK. No errors. Avg frame time 16.7 ms; worst frame 33 ms. No hitch over 50 ms.
- The black tire torus is gone: the Tripo cable coil (blue, strapped) sits at camp edges at a good size. See `p3-camp-ab-gold-a.png`. The black dome/cylinder props are still placeholders.
- Data fix: parts/env-ram.json ledbar and parts/env-cable.json coil set `ready: true` to mirror ready.json.

### Announcement cards (BOTS=6 match, 150 s of play + forced burst)
- 38 cards seen, never more than 1 on screen. Card top at 40 px (about 6% of 720), plate 380x126, combo pops 41 px tall. They fade in and out, stay above the arena centre and never cover mid-screen. Shots: `D:\kachi-tmp\qa\rolling\ann-play-*.png`, `ann-burst-*.png` (burst-1 shows FIRST BLOOD).
- Issue fixed (hud.js stackCard): real combos fill the queue (cap 6). Stale "THERMAL LOCK! x9" / "OVERHEAT! x9" pops kept replaying for about 15 s and delayed kill cards. Now a newly queued combo pop replaces any combo pop still waiting.
- Minor: in the shop square, NPC name tags (Master Builder Lola, Tech Jun) draw over or next to the card's lower edge. Not fixed.

### R4: env-cable-plug installed
- Build OK. No errors. Avg frame time 16.7 ms; worst frame 33 ms. No hitch over 50 ms. The cable prop is now fully Tripo (coil and plug). Data fix: parts/env-cable.json plug set `ready: true`. Shots `p4-*.png`.

### R5: env-pcb-board installed
- Build OK. No errors. Avg frame time 16.7-16.9 ms; worst frame 33 ms. No hitch over 50 ms. Data fix: parts/env-pcb.json board set `ready: true`. The chip and chipglow parts are still code fallbacks. Shots `p5-*.png`.

### R6: env-pcb-chip installed
- Build OK. No errors. Data fix: parts/env-pcb.json chip set `ready: true` (chipglow still a code part).
- Frame time: one frame of 50.3 ms when the camera moved to camp-t3f-a (borderline; first view of that area). All other views 33 ms or less.
- The PCB prop (green board, top-right in `p6-camp-t3f-a.png`) is sized well. Big black and navy boxes are still at t3f (store/instparts placeholders, issue 5).
- Follow-up: the camp env-prop GLBs (camps.js tryGlb) load after the lobby warm-up, so their textures uploaded on first view. Added `globalThis.__kaWarmMats` (main.js startPrewarm): it calls renderer.initTexture on each loaded part's maps as soon as the GLB swaps in (camps.js). Reran twice (p7a, p7b): camp-t3f-a max 33.1 / 33.6 ms, every view at or under 34.7 ms, no frame over 50 ms. Shader compile was not changed; it showed no cost.

### R8: env-cap-body, env-pylon-base/ring, env-wafer-base/shard installed
- Build OK. No errors. Worst frame 33.4 ms; no frame over 50 ms (texture warm-up holds).
- Data fix: parts/env-pylon.json base and ring set `ready: true`. cap and wafer were already in sync.
- PCB is now board + chip (`p8-camp-ab-gold-a.png`). A black dome placeholder is still at the right of camp-ab-gold-a; not yet identified which env part.

### R9: env-pylon-orb, env-webcam-body, parked-car-body installed
- Build OK. No errors. Worst frame 33.4 ms; no frame over 50 ms. The recipe flags were already in sync.
- The black dome at camp-ab-gold-a was the webcam fallback. It is now the Tripo webcam body, a bit smaller than the old dome; the lens is still a code part (`p9-camp-ab-gold-a.png`).
- parked-car is a city prop and none of my camera views include it, so it is not visually checked.

### Parked car (Tripo parked-car-body) near camp-t3f-a
- roll.mjs now adds car-close and car-mid views at the parked car nearest camp-t3f-a. The positions come from a new QA hook, `globalThis.__kaAssets` (instparts.js placeAsset), which records each asset's placement list (27 cars). Shots: `p11-car-close.png`, `p11-car-mid.png`.
- Size: about 1.5 m tall (recipe height) and about 4 m long. That is sensible next to the creeps; no hero was in frame to compare.
- Orientation: flat on the ground (not tipped), but from the top-down camera it reads as an open blue tube or box with a black inside. Either the roof/glass is missing or very dark, or the GLB is a hollow shell. Needs a look at the GLB or a side angle; not fixable with recipe numbers.
- Tint: cars use the city palette (white/grey/black/red/blue/teal) per instance, not team colours. This one is dark navy; no yellow or gold.
- Placement (code, city.js): the nearest car is at (4, 63.5), about 2.5 m from the camp-t3f-a centre, so two cars sit inside the camp ring among the creeps. These are the "big black/navy boxes" from earlier passes. City placement should keep out of camp radii.
- The lights part is not ready yet.
- One-off 83 ms frame at camp-t2-a1 in p10; did not repeat in p11 (33 ms). Treated as noise.

### R12: env-webcam-lens, parked-car-lights, shop-counter-counter, world-store-body installed
- Build OK. No console errors. The recipe flags were already in sync.
- NEW HITCH (code, not fixed): one long frame per run, 367-684 ms, in a different view each run (camp-mini-a 434 ms in p12, camp-t3f-a 367 ms in p12b, camp-boss 684 ms in p12c). It lands about 30-40 s into the match, so it follows time, not camera position. p11 (before) was clean.
- Between p11 and p12 the new store body and shop counter GLBs landed, and city.js and camps.js were edited by another agent (cars went from 27 to 22). No GLB finished loading late (resource timing shows none after 15 s), so the cause is probably a timed event or work that runs once. Suspects: a new city.js or camps.js code path, or the store/counter material compiling on first draw. Needs a profile.
- The nearest car to camp-t3f-a is now 24 m away at (-12.7, 77), so the cars are out of the camp ring.

### Hitch investigation + parked car (R13-R16)
- Hitch profile: frames over 120 ms captured with a CDP CPU profile plus WebGL call timing (`D:\kachi-tmp\qa\rolling\prof.mjs`, `roll.mjs`). During the 300-680 ms frames the main thread is mostly (idle)/(program) and runs a normal render; no linkProgram/compile, no texture upload over 8 ms, no JS hotspot. So it is not a first-draw shader compile and not page code. It looks like a GPU/driver stall outside the page. It hits 1 run in 2 at random times (h1-h6, p12-p13) and went away in p14, p15, p16 (3 clean runs, max 33.5 ms). Probably GPU contention on this shared PC (other render jobs); not fixed in code.
- Real bug found and fixed (instparts.js): quantized Tripo GLBs (normalized int16 positions) were baked with applyMatrix4 into the int attribute, which clamps to [-1, 1]. The parked car collapsed into a 2 m cube half under the road. New `floatGeo()` bakes into float copies. The car is now 1.5 m tall, 3 m long, wheels on the ground. camps.js tryGlb does the same clone().applyMatrix4 on env parts; I did not change it (another agent is editing that file), and the env props there look right so far.
- Cars: all 22 are on the streets outside the arena (0..120), so the camera (scene.js clamps the target to the map) only sees them at the edge at long zoom. Shot: `c2-car-far2.png`, a small white car on the north road, right way up, palette tint, no yellow/gold. roll.mjs car views are now limited by the clamp; carprobe.mjs (`node D:\kachi-tmp\qa\rolling\carprobe.mjs <tag>`) finds the car instances and shoots at 7/14/30/45 m.
- Console (info, not errors): 10 new heroes (kachi-firewall, defrag, cloud, rewind, overclocker, kitsune, rgb, sysadmin, clipboard, dronemaster) log "hero model failed ... <!doctype": their hero GLBs are not on disk yet, so they use the fallback.

### R17: env-pump-base, env-rack-frame, loot-chest-trim-legendary installed
- Build OK. No errors. Recipe flags already in sync. One 83 ms frame at camp-t2-a1 (the same random stall as before); everything else 33 ms or less.
- camp-t3f-a is now clean: no black boxes, all props textured (`p17-camp-t3f-a.png`).
