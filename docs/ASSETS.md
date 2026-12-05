# Kachi Arena - environment assets

City geometry (buildings, props, stores, holo-screen) is procedural (`client/src/render/world/`).
Ground uses CC0 photo textures from Poly Haven (1k diffuse JPG), painted into the ground canvas;
total third-party size ~5 MB in `client/public/env/`.

| File | Source URL | Licence |
|---|---|---|
| env/asphalt_02.jpg | https://polyhaven.com/a/asphalt_02 | CC0 |
| env/patterned_paving.jpg | https://polyhaven.com/a/patterned_paving | CC0 |
| env/concrete_floor_02.jpg | https://polyhaven.com/a/concrete_floor_02 | CC0 |
| env/aerial_grass_rock.jpg | https://polyhaven.com/a/aerial_grass_rock | CC0 |
| env/gravel_concrete.jpg | https://polyhaven.com/a/gravel_concrete | CC0 |
| env/rough_concrete.jpg | https://polyhaven.com/a/rough_concrete | CC0 |
| brand/logo_tagline_white.png, brand/logo_pc_worth_v2.png | official PC WORTH logo files, used as-is | PC WORTH owned |

Kenney.nl kits were not used: their downloads are not directly fetchable from a script.

## Hero animation clips (Tripo preset re-export, 4 Dec)

Extra free preset clips were added to the saved, already-rigged Tripo projects (Animate -> Preset), then exported as GLB with
"Animation stay in Place" turned on and all clips selected. Old clip names are kept. **Credits used: 0** (balance 10590 before and after).
Previous GLBs are backed up in `D:\kachi-tmp\glb-old\`.

| Hero | Clips in GLB |
|---|---|
| kachi-shadow | idle, run, slash, flip, dive, front_kick_02, defeat_02 |
| kachi-brawler | idle, run, box_01, box_02, front_kick_01, jump_down |
| kachi-ranger | idle, run, shoot, fire, flip, dive, jump |
| kachi-engineer | idle, run, slash, dig, chop, pitch_baseball, lift_heavy |
| kachi-feudal | idle, run, slash, chop, flip, pitch_baseball |
| kachi-mage | idle, run, cast_a_spell, fire, dive, jump, cheer |

Skill/chain clip choice lives in `client/src/render/actions.js` (`PRESET`, `CHAIN_PRESET`).

## VFX textures from the owner's libraries (5 Dec, grand VFX pass)

All in `client/public/vfx/` as grey/alpha WebP masks (tinted per hero in the shader), power-of-two, mipmapped by three.js.
Added this pass: 25 files, **1.3 MB** (budget 40 MB). Conversion script: `D:\kachi-tmp\vfxlib\convert.py` (luminance -> grey, autocontrast, LANCZOS resize).

| Source (read-only, copied) | Licence (checked) | Used |
|---|---|---|
| `brackeys_vfx_bundle.zip` (owner Downloads, now at `D:\From-C\Users\Blu Server\Downloads\`; extracted to `D:\kachi-tmp\libs\brackeys`) | **CC0** (`LICENSE & CREDITS.txt`): particles by Picster + Kenney, flipbooks by Thomas Iché (Unity), pre-drawn sheets by CodeManu | `b_slash_arc/cres/wide`, `b_twirl/2`, `b_trace/2`, `b_glint/6`, `b_core`, `b_bolt`, `b_zap`, `b_impact`, `b_muzzle`, `b_ring/_thin`, `b_rays` (also the ultimate speed-line mask), `b_magic`, `b_smokering`, `b_dirt` (256-512 px); flipbooks `b_hit_6x4`, `b_elec_6x5`, `b_starx_6x5`, `b_vortex_6x5`, `b_smoke_8x8` (1024 px) |
| MonsterOrchard `vfx\out\textures` + `creature\out\*\aura_textures` | owner's own project | already shipped (flame/smoke/wisp flipbooks, runes, emblems, cracks, streaks); the aura_textures sets are the same flame/smoke/ember/lightning masks, so nothing new was needed |
| `SoulShroud Ultimate VFX Pack - V1.9.zip` | no licence file; contains only two Roblox `.rbxl` places (textures are Roblox asset ids, not files) | **not used** (nothing extractable offline) |
| `Spell Effects (Free).zip`, `Status Effects (Free).zip` (Godot scenes + textures) | **no licence file in either zip** | **not shipped** (looked at for reference only; ask the owner for the store page/licence before using) |

## Tripo batch (5 Dec) - credit log (budget 3,500; start balance 8,105)

Pipeline per rigged model: Tripo H3.5 image-to-3D (70) -> Retopology triangle 20k (35, needed: the 4.8M-face meshes exceed the auto-rig limit) -> Auto Rig humanoid/Mixamo (20) -> presets (free) -> Export GLB 1k, all clips, "Animation stay in Place" on -> `gltf-transform optimize --compress quantize --texture-compress webp --texture-size 1024` (script `D:\kachi-tmp\android\inst.sh`). Replaced GLBs are backed up in `D:\kachi-tmp\glb-old\2026-12-05\`.

### Part 1 - Android heroes (done) - 680 credits (balance 7,425)

Fronts cropped from the turnaround sheets into `research/tripo-in/<hero>-front.png`; feudal reused the existing Tripo job (no regen).

| File | Size | Clips |
|---|---|---|
| models/kachi-feudal-android.glb | 1.36 MB | idle, run, slash |
| models/kachi-shadow-android.glb | 1.29 MB | idle, run, slash |
| models/kachi-ranger-android.glb | 1.38 MB | idle, run, shoot |
| models/kachi-engineer-android.glb | 1.40 MB | idle, run, slash |
| models/kachi-brawler-android.glb | 1.31 MB | idle, run, box_01 |
| models/kachi-mage-android.glb | 1.31 MB | idle, run, cast_a_spell |

### Part 2 - Missing monsters (done) - 130 credits (balance 7,295)

All four already existed as Tripo jobs (no regen). Rigged ones: retopo 10k tris where needed + humanoid rig; clips match the other creeps.

| File | Size | Clips |
|---|---|---|
| models/creeps/trojan-knight.glb | 1.33 MB | idle, walk, slash, hit_to_body_01, fall |
| models/creeps/overheat-golem.glb | 1.48 MB | idle, walk, box_01, hit_to_body_01, fall |
| models/creeps/kernel-panic-avatar.glb | 1.21 MB | idle, walk, box_01, hit_to_body_01, fall |
| models/creeps/rootkit-behemoth.glb | 0.97 MB | static (multi-limbed, not humanoid; Blender-decimated to 40k tris, 0 credits) |

### Part 6 (moved up) - hero idle / showcase / emote clips (free re-exports, 0 credits) - IN PROGRESS

Saved Tripo projects re-exported with extra presets, then clips duplicated under the client names with `D:\kachi-tmp\gt\dup.mjs` (aliases share keyframe data, so they add almost no size). Old clip names are kept. Tripo's "stretch" preset exports as `scratch`.
Tripo project ids: `D:\kachi-tmp\android\tripo-ids.txt`.

| Hero GLB | Size | New clips |
|---|---|---|
| kachi-shadow | 2.03 MB | idle (main), idle_2 (look_around), idle_3 (stretch), idle_show_1 (flip), idle_show_2 (front_kick_02), wave, defeat (no victory: cheer did not apply) |
| kachi-brawler | 2.31 MB | idle, idle_2, idle_3, idle_show_1 (box_02), idle_show_2 (front_kick_01), victory (cheer), wave, defeat |
| kachi-ranger | 2.44 MB | idle, idle_2, idle_3, idle_show_1 (shoot), idle_show_2 (flip), victory, wave, defeat |
| kachi-engineer, kachi-mage, kachi-feudal | - | not done yet (planned shows: engineer dig/lift_heavy, mage cast_a_spell/fire, feudal slash/chop) |

- 2026-12-05 Part 6 (cont.): kachi-engineer.glb re-exported (0 credits); clips idle, dig, lift_heavy, chop, pitch_baseball, slash, run + aliases idle_show_1 (dig), idle_show_2 (lift_heavy). Engineer idle_2/idle_3/victory/wave/defeat presets did NOT save (Tripo page froze); mage, feudal, shadow victory still pending. Running total 810 credits.

## Loot chest for Tripo (5 Dec) - ground item drop, assembled from parts
Owner rule: NO GENERIC ASSETS. Astra designed the chest (mini PC-case chest: grey brushed metal, smoked acrylic, fan grille,
circuit trim, back-hinged lid). Tripo models each part separately; `client/src/render/lootchest.js` assembles them (lid on the
back hinge so it opens, core + holder hover on their own). The code-built chest is only a temporary fallback per missing part.
No yellow/gold. Rarity tints: common white/grey, rare cyan/blue, legendary crimson/purple.

Full-chest references: `D:\kachi-tmp\chestart\chest-sheet.png` (front / 3/4 / top / lid-open), `chest-common.png`,
`chest-rare.png`, `chest-legendary.png` (RGBA).

| Tripo job | Concept (D:\kachi-tmp\chestart\) | Target file (client/public/models/props/) | Notes |
|---|---|---|---|
| Base (body, open top) | part-base.png | loot-chest-base.glb | origin at floor centre, ~0.9 x 0.5 x 0.6 m |
| Lid | part-lid.png | loot-chest-lid.glb | pivot on the back hinge edge, lid extends toward +Z |
| Trim + latches (common) | part-trim.png | loot-chest-trim.glb | |
| Trim + latches (rare) | part-trim-rare.png | loot-chest-trim-rare.glb | |
| Trim + latches (legendary) | part-trim-legendary.png | loot-chest-trim-legendary.glb | |
| Glow core (common) | part-core.png | loot-chest-core.glb | ~0.4 m, hovers 1.1 m above base |
| Glow core (rare) | part-core-rare.png | loot-chest-core-rare.glb | |
| Glow core (legendary) | part-core-legendary.png | loot-chest-core-legendary.glb | |
| Floating item holder | part-holder.png | loot-chest-holder.glb | ring/cradle under the core |

Any part may also get a `-rare` / `-legendary` override; the loader falls back to the common file, then to the code-built part.

## Env props for Tripo (camp borders, 5 Dec)

Owner rule: no generic assets. Every camp-border prop is split into parts; each part has its own Astra concept (white background, one part per image) and is modelled as its own Tripo GLB.
The game loads each part separately (`client/src/render/world/camps.js`, `tryGlb`): it centres the GLB on its bounding box and scales its largest side to the size below, so pivot and scale do not matter. Until a file exists the code-built part is used.
Parts animate on their own in code (spin / bob / sway / blink), so keep them as separate files. Glow parts get their emissive forced on. Target: low poly (<= 3k tris per part), one material, no yellow/gold.
Concepts: `D:\kachi-tmp\envart\props1..3\part-*.png`. Zone concept sheets, textures and decals: `D:\kachi-tmp\envart\<zone>\`.

| # | Target file (client/public/) | Astra concept | Fit size (m, largest side) | Motion in game |
|---|---|---|---|---|
| 1 | models/props/env-fan-frame.glb | D:\kachi-tmp\envart\props1\part-fan-frame.png | 1.0 | static |
| 2 | models/props/env-fan-blades.glb | D:\kachi-tmp\envart\props1\part-fan-blades.png | 0.85 | spins |
| 3 | models/props/env-fan-ledring.glb | D:\kachi-tmp\envart\props1\part-fan-ledring.png | 0.9 | glow, pulses |
| 4 | models/props/env-heatsink-base.glb | D:\kachi-tmp\envart\props1\part-heatsink-base.png | 0.8 | static |
| 5 | models/props/env-heatsink-fins.glb | D:\kachi-tmp\envart\props1\part-heatsink-fins.png | 0.75 | static |
| 6 | models/props/env-ram-board.glb | D:\kachi-tmp\envart\props1\part-ram-board.png | 1.3 | static |
| 7 | models/props/env-ram-heatspreader.glb | D:\kachi-tmp\envart\props1\part-ram-heatspreader.png | 1.2 | static |
| 8 | models/props/env-ram-ledbar.glb | D:\kachi-tmp\envart\props1\part-ram-ledbar.png | 1.15 | glow, glitch blink |
| 9 | models/props/env-cable-coil.glb | D:\kachi-tmp\envart\props2\part-cable-coil.png | 0.95 | static |
| 10 | models/props/env-cable-plug.glb | D:\kachi-tmp\envart\props2\part-cable-plug.png | 0.6 | sways |
| 11 | models/props/env-pcb-board.glb | D:\kachi-tmp\envart\props2\part-pcb-board.png | 1.2 | static |
| 12 | models/props/env-pcb-chip.glb | D:\kachi-tmp\envart\props2\part-pcb-chip.png | 0.34 | hovers, slow spin |
| 13 | models/props/env-pcb-chipglow.glb | D:\kachi-tmp\envart\props2\part-pcb-chip.png | 0.38 | glow plate under chip, hovers (optional; code glow ok) |
| 14 | models/props/env-cap-body.glb | D:\kachi-tmp\envart\props2\part-capacitor.png | 0.75 | static |
| 15 | models/props/env-cap-vent.glb | D:\kachi-tmp\envart\props2\part-capacitor.png | 0.24 | glow top, pulses (optional) |
| 16 | models/props/env-webcam-body.glb | D:\kachi-tmp\envart\props2\part-webcam-body.png | 0.75 | static |
| 17 | models/props/env-webcam-lens.glb | D:\kachi-tmp\envart\props2\part-webcam-lens.png | 0.27 | glow, blinks, looks around |
| 18 | models/props/env-rack-frame.glb | D:\kachi-tmp\envart\props2\part-rack-frame.png | 1.15 | static |
| 19 | models/props/env-rack-ledpanel.glb | D:\kachi-tmp\envart\props3\part-rack-ledpanel.png | 0.8 | glow, blinks |
| 20 | models/props/env-pump-base.glb | D:\kachi-tmp\envart\props3\part-pump-base.png | 0.7 | static |
| 21 | models/props/env-pump-reservoir.glb | D:\kachi-tmp\envart\props3\part-pump-reservoir.png | 0.8 | static glass |
| 22 | models/props/env-pump-coolant.glb | D:\kachi-tmp\envart\props3\part-pump-reservoir.png | 0.6 | glow core inside reservoir (optional) |
| 23 | models/props/env-pump-impeller.glb | D:\kachi-tmp\envart\props3\part-pump-impeller.png | 0.38 | spins |
| 24 | models/props/env-wafer-base.glb | D:\kachi-tmp\envart\props3\part-wafer-base.png | 1.6 | static |
| 25 | models/props/env-wafer-seams.glb | D:\kachi-tmp\envart\props3\part-wafer-base.png | 1.3 | glow cracks, pulse (optional) |
| 26 | models/props/env-wafer-shard.glb | D:\kachi-tmp\envart\props3\part-molten-shard.png | 0.9 | floats, spins |
| 27 | models/props/env-pylon-base.glb | D:\kachi-tmp\envart\props3\part-pylon-base.png | 0.95 | static |
| 28 | models/props/env-pylon-ring.glb | D:\kachi-tmp\envart\props3\part-pylon-ring.png | 1.05 | floats, spins, tilts |
| 29 | models/props/env-pylon-orb.glb | D:\kachi-tmp\envart\props3\part-pylon-orb.png | 0.4 | floats, pulses |

Zone floor textures/decals (Astra, alpha decals generated with real transparency, not cut): `env/camp-<zone>.jpg` (1024 tileable) and `env/camp-<zone>-decal.png` (512 RGBA) for safe, core, debug, vault, spyware, kernel, arena (legend spots reuse arena). Size ~4.3 MB.

- 2026-12-05 Part 6 update (0 credits): kachi-engineer.glb (2.76 MB), kachi-mage.glb (2.35 MB), kachi-feudal.glb (2.35 MB) re-exported with idle, idle_2 (look_around), idle_3 (scratch/stretch), idle_show_1/2, victory (cheer), wave, defeat plus old clips. kachi-shadow victory (cheer) re-export in progress. Running total 810 credits.

- 2026-12-05 Loot chest (Tripo, 9 x 70 = 630 credits): installed loot-chest-base (503 KB), -lid (330 KB, re-pivoted to back hinge edge, lid extends +Z), -trim, -trim-rare, -trim-legendary, -core, -core-rare (all in props/ready.json); -core-legendary exporting; -holder generated (Tripo 34cf5f5d), export pending. Running total 1440 credits.
- 2026-12-05 loot-chest-core-legendary (203 KB) and loot-chest-holder (278 KB) installed; loot chest complete (630 credits). Env parts started; running total 1580.
- 2026-12-05 Env parts: 6 generated (fan-frame, fan-blades, fan-ledring, heatsink-base, heatsink-fins, ram-board; ids in D:\kachi-tmp\android\env-ids.txt); env-fan-frame installed, fan-blades/ledring installing. Running total 1860 credits.
- 2026-12-05 (12:10-12:50) Tripo batch, light settings (40/gen, 20 rig). Balance 4,385 at last check (start 8,105, about 3,720 used).
  - Installed: env wafer-base/shard, pylon-base/ring/orb, webcam-body/lens, rack-ledpanel, pcb-chipglow (Astra concept), pump-base.
  - env-rack-frame v2: Astra closed-door concept; the old door-open frame is in glb-old.
  - Installed: parked-car-body v2 (top-view checked) and parked-car-lights.
  - Installed: shop-counter-counter and world-store body/canopy/pylon/podium-pc.
  - LC1/LC2: loot-chest-trim-rare/-legendary replaced.
  - kachi-firewall.glb (1.88 MB, rigged, clips + aliases via D:\kachi-tmp\android\hero.sh).
  - kachi-defrag: rigged and animated in Tripo (484d5084), but the export was lost when the Tripo session signed out. It is re-exportable at 0 credits.
  - Pump-reservoir/impeller regenerated light (4537b5b6, 4308988f): export pending.
  - Hero A-pose concepts for 10 heroes: research/tripo-in/heroes/.
  - Ids: D:\kachi-tmp\android\q-ids.txt.
- 2026-12-05/06 Tripo batch 2 (light 40/gen, legends PBR 50k at 45/gen, rig 20). Balance 4,385 -> 2,175 (about 2,210 used). Ids: D:\kachi-tmp\android\q-ids.txt; installs: D:\kachi-tmp\android\progress.log.
  - kachi-defrag re-exported and installed (hero.sh, 0 credits).
  - Env: pump-reservoir, pump-impeller, pump-coolant, wafer-seams, cap-vent.
  - Heroes rigged + 7 presets + aliases: kachi-clipboard, cloud, dronemaster, kitsune, overclocker, rewind, rgb (rigged twice, +20), sysadmin.
  - VFX V13-V41: tower-drop shell/glass/board/gpu/psu/fan/ram, firewall-wall brick/flame, defrag-block block/platter, cloud-orb core/ring, overclocker-vent heatsink/fan, rewind-clock dial/hour-hand/minute-hand, clipboard-frame frame/clip, kitsune-foxfire lantern/flame, recon-drone body/rotor/eye, server-rack frame/sled, glitch-shuriken star/core.
  - Legends (PBR, 50k): founders-drone body/rotor, gpu-drones drone/fan, loading-crown crown, rocket rocket/flame, steam-ring ring, popup window/close.
  - Tripo generate defaults set back to light (PBR off, 20k, 2K, Ultra off).
- 2026-12-06 Legends of IT boss bodies (Tripo, H3.5, PBR on, 50k faces, 2K texture, Ultra off, no rig; 6 x 45 = 270 credits; balance 2,175 -> 1,905). Installed to client/public/models/creeps/ (Blender decimate to 25k tris + gltf-transform webp 2048, textures embedded) and listed in creeps/ready-legends.json: legends-leather-jacket-gpu-king-body (2075aa29), legends-penguin-sage-body (d7c922bf), legends-rocket-baron-body (c18fc2fe), legends-steam-overlord-body (c794e01c), legends-turtleneck-visionary-body (66af58f2), legends-window-emperor-body (820f6e51). Full ids in D:\kachi-tmp\android\q-ids.txt.
