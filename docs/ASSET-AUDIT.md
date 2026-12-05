# Asset audit: generic / procedural visuals (5 Dec)

Owner rule: **no generic assets**. Everything visible is designed by Astra first, then modelled in Tripo part by part and
re-assembled in code (`client/src/render/parts.js`) so parts can float, spin or bob. Code primitives are a fallback only
while a GLB is pending. 2D effects (rings, glyphs, decals, banners) are Astra RGBA PNGs in `client/public/fx/astra/`.

Pipeline: concept + per-part PNGs in `D:\kachi-tmp\astra-assets\<asset>\` (copied to `art/tripo-src/<asset>/`),
`parts.json` per asset, Tripo queue in `docs/TRIPO-QUEUE.md`.

Priority = how much players see it (1 = always on screen). Status: **designed** = Astra concepts done, **queued** = in the
next Astra batch, **owned elsewhere** = another agent, **2D swapped** = Astra texture wired in.

## Ownership split (coordinator, 5 Dec)

- **City/world props agent**: everything in render/world/* except camps.js (rows 4-22). Astra concepts + parts.json for rows 4-15 and 20 are already done (D:\kachi-tmpstra-assets, art/tripo-src), queued in TRIPO-QUEUE.md.
- **Skill VFX agent**: render/vfx/* and actions.js (rows 37-45, 51-53; projectile row 2 concept already done).
- **This agent (audit)**: this file, announcer banners, summons/droids/wards, runes, pickups, legend props (rows 1, 3, 23-36, 46-49), TRIPO-QUEUE.md. Others append their own sections to TRIPO-QUEUE.md.
- Shared tools: `client/src/render/parts.js` (assembler), `D:\kachi-tmpstra-assetsssets.py` (defs -> prompt.txt + parts.json), `run.sh` (Astra runner), `finish.py` (copies to art/tripo-src + public/models/props/parts, rewrites the table in TRIPO-QUEUE.md).

## 2D HUD / announcer (owner top priority, 5 Dec)

| # | Asset | Where | Current look | Category | Priority | Status |
|---|---|---|---|---|---|---|
| B1 | Announcer banner plates (first blood, streak tiers 1-3, shut down, multi, multi-big, legend, info) | render/hud.js `onWorldFx` banner(), style.css `.bbanner` | CSS box with border | 2D banner | 1 | 2D swapped (live text + funny lines over Astra plates) |

## 3D props (city, render/world/city.js)

Construction set (cones, barriers, containers, crane) is at the top of the Tripo queue (owner screenshot, 5 Dec).

| # | Asset | Where | Current look | Category | Priority | Status |
|---|---|---|---|---|---|---|
| 1 | Rune crystal (base, core, cage) | runes.js makeRune | Octahedron + wire shell + ring | 3D prop, floating parts | 1 | designed |
| 2 | Basic ranged projectile (data packet + spinning fins) | actions.js projectile head (l.404, 448) | Sphere + glow sphere | 3D projectile | 1 | designed |
| 3 | Dropped item beacon (pad + hovering capsule) | shops.js ground items | Octahedron sparks + Cylinder beam | 3D prop, floating part | 2 | designed |
| 4 | Street lamp | city.js props() lamps | Cylinder + 2 Box | 3D prop | 2 | designed |
| 5 | Park tree (cable trunk + fibre canopy) | city.js trees | Cylinder + 2 Icosahedron | 3D prop | 2 | designed |
| 6 | Traffic cone | city.js cones | Cone + Cylinder | 3D prop | 3 | designed |
| 7 | Bench | city.js benches | 3 Box | 3D prop | 3 | designed |
| 8 | Planter + hedge | city.js planters | 2 Box | 3D prop | 3 | designed |
| 9 | Parked car | city.js cars | 4 Box | 3D prop | 3 | designed |
| 10 | E-waste dumpster | city.js dumpsters | 2 Box | 3D prop | 4 | designed |
| 11 | Road barrier | city.js barriers | 2 Box | 3D prop | 4 | designed |
| 12 | Cargo container | city.js containers | Box | 3D prop | 4 | designed |
| 13 | Yard server rack + LED panel | city.js data-center yard | Box + LED plane | 3D prop | 4 | designed |
| 14 | Billboard frame + LED lip | city.js billboard() | Box posts/back/lip | 3D prop | 4 | designed |
| 15 | Holo-screen pylon + floating emitter | city.js holoScreen() | Cylinder + Box strip | 3D prop, floating part | 3 | designed |
| 16 | PC WORTH flagship store shell (body, canopy, mullions, podium PCs, rooftop pylon) | city.js store() | ~20 Box/Plane (logo = official file, kept) | 3D prop | 2 | queued |
| 17 | Skyline buildings + setback towers | city.js skyline() | Box + canvas window texture | 3D prop (modular kit) | 3 | queued |
| 18 | Neon roof crowns + red beacons | city.js skyline() | Instanced Box / Sphere | 3D prop | 4 | queued |
| 19 | Curbs | city.js curbs() | Instanced Box | 3D prop (kit) | 5 | queued |
| 20 | Construction tower crane (mast, rotating jib, swinging cable hook) | city.js crane() | 5 Box + Sphere | 3D prop, floating parts | 0 (construction set, owner 5 Dec) | designed |
| 21 | Overhead cable tray | city.js yard | Box | 3D prop | 5 | queued |
| 22 | Construction-site 'pipes' | city.js l.325 comment only: no pipe geometry exists. The orange/white stacked ring look near the Spyware camp comes from the traffic cones (orange Cone + white Cylinder collar, scattered in the build block). camps.js 'cable' coil (3 stacked Torus) is the other candidate (camp agent) | - | 0 | cones designed, top of queue |

## Units, legends, shops (render/*.js)

| # | Asset | Where | Current look | Category | Priority | Status |
|---|---|---|---|---|---|---|
| 23 | Shop counter + LED strip | shops.js NPC counter | Box | 3D prop | 2 | designed + wired (parts.js / propInto, fallback until GLB) |
| 24 | Shop "need" marker (floating pointer) | shops.js need cones | Cone | 3D floating part | 2 | designed + wired (parts.js / propInto, fallback until GLB) |
| 25 | NPC idle props (cup, rag, GPU, monitor, screwdriver, hand) | shops.js makeProp | Cylinder/Box/Plane/Sphere/Capsule | 3D prop | 4 | designed + wired (cup, rag/cloth, GPU, monitor, screwdriver; swap when ready). + keyboard, crates, hand designed + wired |
| 26 | NPC capsule body fallback | shops.js | Capsule + Sphere + Cylinder | fallback only (NPC GLBs exist) | - | fallback |
| 27 | Legendary ground beam | shops.js legend beam | open Cylinder | 2D beam texture | 2 | done (astra-A: fx/astra/beam-column.webp) |
| 28 | GPU King orbiting drones | legends.js | Box + Torus | 3D floating part | 3 | designed + wired (parts.js / propInto, fallback until GLB) |
| 29 | Window Emperor loading-ring crown | legends.js | Torus arc | 3D floating part | 3 | designed + wired (parts.js / propInto, fallback until GLB) |
| 30 | Rocket Baron rocket + flame | legends.js | Cylinder + 2 Cone | 3D floating part | 3 | designed + wired (parts.js / propInto, fallback until GLB) |
| 31 | Steam Overlord chest ring / sign | legends.js | Torus | 3D floating part | 3 | designed + wired (parts.js / propInto, fallback until GLB) |
| 32 | Legend placeholder bodies | legends.js legendPlaceholder | Box/Sphere silhouette | fallback (creep GLBs per kind pending) | - | fallback |
| 33 | Legend spawn ring, HP bar plates, target ring | legends.js | Ring / Plane | 2D aura | 3 | 2D swapped: legend ring + dive warning ring + Update-bar RAM-strip plate (fx/astra) |
| 34a | Legend summons: Founders Edition Drone, Pop-up Window | creeps.js proceduralCreep | procedural fallback | 3D summon, floating parts | 2 | designed + wired (parts.js, procedural = fallback) |
| 34b | Ward Cam (placed vision ward) | vfx/statuses.js syncWards | generic library ring + rune + emblem decals | 3D prop + 2D ring/emblem | 2 | 2D swapped (ward-vision, ward-eye); 3D stake + floating eye designed + wired |
| 34 | Small creep fallbacks (mite, bug, spyware orb, popup, trojan lance, firewall shield...) | creeps.js proceduralCreep | Sphere/Octa/Tetra/Cone/Torus/Box | fallback (creep GLBs exist for 21 kinds) | 3 | queued for kinds without GLB |
| 35 | Hero fallback capsule + nose cone | units.js | Capsule + Cone | fallback only | - | fallback |
| 36 | Engineer fan-turret spinning disc + lamps | props.js | ShapeGeometry + Sphere (body is Tripo GLB) | 3D floating part | 2 | designed + wired (parts.js / propInto, fallback until GLB) |

## Skill VFX geometry (render/actions.js, vfx/*)

| # | Asset | Where | Current look | Category | Priority | Status |
|---|---|---|---|---|---|---|
| 37 | Projectile trail cone | actions.js TRAIL_GEO | open Cylinder | 2D trail texture | 1 | done (astra-A: fx/astra/trail-streak.webp) |
| 38 | Beam / pillar columns (sheath + core) | actions.js l.363, 526-534; effects.js l.65 | open Cylinders, flat colour | 2D beam texture | 2 | done (astra-A: effects.js pillar = fx/astra/beam-column.webp; actions beams already Astra shaft/lightning) |
| 39 | Dash afterimages | actions.js l.376 | Capsules | 2D sprite | 3 | done (already Astra ghost + streak masks; verified astra-A) |
| 40 | Swing arcs | actions.js l.382 | Torus arcs | 2D slash texture | 2 | done (already Astra twirl masks; verified astra-A) |
| 41 | Shield dome | actions.js l.393; vfx/statuses.js bubble; android-fx time dome | Sphere + shader | 2D hex-shield texture | 2 | done (already Astra hex-shield; verified astra-A) |
| 42 | Shockwave / impact rings | actions.js l.528; effects.js rings; android-fx tick ring | Ring, flat colour | 2D aura ring | 1 | done (astra-A: effects.js rings = fx/astra/shockwave.webp; android tick ring already Astra rune-outer) |
| 43 | Shuriken star + glow disc | vfx/shuriken.js | ShapeGeometry star + Circle | 3D projectile | 2 | queued |
| 44 | Crater pit + debris | actions.js craterPit / debris | Circle + canvas pit | 2D decal | 2 | done (astra-B: pit = fx/astra/crater-pit.webp; debris points unchanged) |
| 45 | Ground decals: crack, scorch, slash, burn, glyph circle, paste, petals, smoke | actions.js tex() | canvas-drawn | 2D decal/glyph | 1 | done (astra-B: fx/astra/decal-{crack,scorch,slash,burn,glyph,paste,petals,smoke}.webp via actions.js tex()) |

## 2D textures: canvas-drawn or generic library

| # | Asset | Where | Current look | Category | Priority | Status |
|---|---|---|---|---|---|---|
| 46 | Hero selection ring / team ring | units.js l.194 | Ring, flat colour | 2D aura ring | 1 | 2D swapped (fx/astra, render/astrafx.js) |
| 47 | Range / leash ring | units.js l.368, 378 | Ring, flat colour | 2D aura ring | 2 | 2D swapped (fx/astra, render/astrafx.js) |
| 48 | Move-click marker (rings, cone, dash texture) | input/controls.js | Ring/Circle/Cone + canvas dash | 2D decal + 3D pointer | 1 | 2D swapped: ground click marker (controls.js hit, effects.js marker) + hover ring; 3D head cone kept |
| 49 | Rune "?" glyph sprite + countdown ring | runes.js glyphSprite, ringMesh | canvas text + Ring | 2D glyph/aura | 2 | 2D swapped (fx/astra, render/astrafx.js) |
| 50 | Blob shadow | legends.js blobShadow, drone.js shadow | canvas radial gradient | 2D decal | 4 | keep (neutral shadow, not a visible design) |
| 51 | Grand-layer hero auras, swings, impacts (b_*.webp, glyph_4x4, flame, smoke, vortex, ring...) | vfx/system.js TEX, vfx/grand.js | generic library masks (MonsterOrchard + Brackeys CC0) | 2D aura/trail/impact | 1 | done (already Astra: system.js ASTRA_TEX maps every b_*/flame/smoke/vortex/ring key to fx/astra/*.webp) |
| 52 | Element emblems emblem_*.webp | vfx/grand.js | generic library | 2D glyph | 2 | done (already Astra: fx/astra/volt + em-*.webp) |
| 53 | Lightning strip, light shaft, cracks (frost/lava/rift) | vfx/system.js | generic library | 2D decal/beam | 2 | done (already Astra: fx/astra/lightning, shaft, *-cracks/fissures.webp) |
| 54 | Name plates, shop tags, text sprites, damage text | units.js, shops.js tag, legends.js textSprite, actions.js l.516 | canvas text | live text (keep; plate art queued) | 4 | done (astra-B: shop/ground-item tag frame = fx/astra/tag-plate.webp; hp-plate + banners already Astra; text stays live) |
| 55 | Death end-screen disc | life.js l.221 | Circle | 2D aura | 5 | done (astra-B: fx/astra/end-disc.webp, team-tinted) |

## Loading rule (no 404s)

Parts load only when `"ready": true` is set on the part in `client/public/models/props/parts/<asset>.json`; rune GLBs only when the type is listed in `client/public/models/runes/ready.json`. Legend props go through the same ready check (`parts.js partReady`).

## Owned elsewhere (skipped here)

| Asset | Where | Owner |
|---|---|---|
| Camp environments / floors, ground textures (ground.js, scene.js floor, city.js ground/streets/outer plane, window textures) | world/ground.js, world/city.js | camp-environment agent |
| Loot chest | render/lootchest.js | loot-chest agent |
| Dronemaster drone + server rack | vfx/drone.js | drone agent |
| Teleport pads | render/teleports.js | turned off |
| Official logo signs / floor logo / billboard face | city.js store(), floorLogo(), billboard() | official files, never redrawn |
| Showcase / splash scenes | src/showcase/* | not in-game |

## Counts

| Category | Items |
|---|---|
| 3D prop (incl. modular kits) | 26 |
| 3D projectile | 3 |
| Floating part (separate animated pieces) | 9 (inside the items above: rune core/cage, item capsule, emitter, need marker, legend drones/crown/rocket/ring, turret fan) |
| 2D texture / decal / aura / glyph / banner | 19 |
| Fallback-only (kept until GLB) | 4 |
| Owned elsewhere | 6 |
