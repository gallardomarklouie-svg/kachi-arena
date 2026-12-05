# Tripo queue (priority order)

Concepts: Astra (gpt-6.2-astra). Each asset also has `sheet.png` (front / 3/4 / side, assembled) in the same folder for reference.
Tripo settings: image-to-3D from the PART image, **static, no rig** (all motion is code, render/parts.js), GLB <= 1 MB, textures <= 1024 px,
pivot bottom-centre. parts.js rescales each part to the listed height and applies the offset from `parts.json`, so exact scale in Tripo does not matter.
**When a GLB lands: set `"ready": true` on that part in `client/public/models/props/parts/<asset>.json`** (runes: add the type to `client/public/models/runes/ready.json`; loot chest and camp env props without a parts spec: add the file name without .glb to `client/public/models/props/ready.json`). The game never requests a GLB that is not marked ready.
Glow parts: keep emissive as its own material if possible. Neutral-tinted parts (car body, tree canopy, container) are tinted in code.

| # | Asset | Part | Concept (upload this) | Target GLB | Scale | Animation (code, no rig) |
|---|---|---|---|---|---|---|
| 1 | traffic-cone | cone | art/tripo-src/traffic-cone/cone.png | client/public/models/props/traffic-cone-cone.glb | ~0.8u tall | static (code places it) |
| 2 | road-barrier | barrier | art/tripo-src/road-barrier/barrier.png | client/public/models/props/road-barrier-barrier.glb | ~0.9u tall | static (code places it) |
| 3 | cargo-container | container | art/tripo-src/cargo-container/container.png | client/public/models/props/cargo-container-container.glb | ~2.6u tall | static (code places it) |
| 4 | tower-crane | mast | art/tripo-src/tower-crane/mast.png | client/public/models/props/tower-crane-mast.glb | ~30u tall | static (code places it) |
| 5 | tower-crane | jib | art/tripo-src/tower-crane/jib.png | client/public/models/props/tower-crane-jib.glb | ~3u tall | spin 0.05 |
| 6 | tower-crane | hook | art/tripo-src/tower-crane/hook.png | client/public/models/props/tower-crane-hook.glb | ~3u tall | sway [0.05, 0.3] |
| 7 | rune-crystal | base | art/tripo-src/rune-crystal/base.png | client/public/models/props/rune-crystal-base.glb | ~0.3u tall | static (code places it) |
| 8 | rune-crystal | core | art/tripo-src/rune-crystal/core.png | client/public/models/props/rune-crystal-core.glb | ~0.9u tall | spin 1.2, bob [0.15, 1.6] |
| 9 | rune-crystal | cage | art/tripo-src/rune-crystal/cage.png | client/public/models/props/rune-crystal-cage.glb | ~1.2u tall | spin -0.6 |
| 10 | data-projectile | core | art/tripo-src/data-projectile/core.png | client/public/models/props/data-projectile-core.glb | ~0.4u tall | static (code places it) |
| 11 | data-projectile | fins | art/tripo-src/data-projectile/fins.png | client/public/models/props/data-projectile-fins.glb | ~0.35u tall | spin 8 |
| 12 | item-beacon | pad | art/tripo-src/item-beacon/pad.png | client/public/models/props/item-beacon-pad.glb | ~0.15u tall | static (code places it) |
| 13 | item-beacon | capsule | art/tripo-src/item-beacon/capsule.png | client/public/models/props/item-beacon-capsule.glb | ~0.6u tall | spin 0.8, bob [0.1, 2] |
| 14 | street-lamp | pole | art/tripo-src/street-lamp/pole.png | client/public/models/props/street-lamp-pole.glb | ~6.2u tall | static (code places it) |
| 15 | street-lamp | head | art/tripo-src/street-lamp/head.png | client/public/models/props/street-lamp-head.glb | ~0.6u tall | static (code places it) |
| 16 | data-tree | trunk | art/tripo-src/data-tree/trunk.png | client/public/models/props/data-tree-trunk.glb | ~2.6u tall | static (code places it) |
| 17 | data-tree | canopy | art/tripo-src/data-tree/canopy.png | client/public/models/props/data-tree-canopy.glb | ~2.8u tall | sway [0.04, 0.8] |
| 18 | bench | frame | art/tripo-src/bench/frame.png | client/public/models/props/bench-frame.glb | ~0.9u tall | static (code places it) |
| 19 | bench | seat | art/tripo-src/bench/seat.png | client/public/models/props/bench-seat.glb | ~0.5u tall | static (code places it) |
| 20 | planter | box | art/tripo-src/planter/box.png | client/public/models/props/planter-box.glb | ~0.6u tall | static (code places it) |
| 21 | planter | hedge | art/tripo-src/planter/hedge.png | client/public/models/props/planter-hedge.glb | ~0.6u tall | static (code places it) |
| 22 | parked-car | body | art/tripo-src/parked-car/body.png | client/public/models/props/parked-car-body.glb | ~1.5u tall | static (code places it) |
| 23 | parked-car | lights | art/tripo-src/parked-car/lights.png | client/public/models/props/parked-car-lights.glb | ~0.2u tall | static (code places it) |
| 24 | dumpster | bin | art/tripo-src/dumpster/bin.png | client/public/models/props/dumpster-bin.glb | ~1.4u tall | static (code places it) |
| 25 | dumpster | lid | art/tripo-src/dumpster/lid.png | client/public/models/props/dumpster-lid.glb | ~0.15u tall | static (code places it) |
| 26 | yard-rack | cabinet | art/tripo-src/yard-rack/cabinet.png | client/public/models/props/yard-rack-cabinet.glb | ~2.4u tall | static (code places it) |
| 27 | yard-rack | ledpanel | art/tripo-src/yard-rack/ledpanel.png | client/public/models/props/yard-rack-ledpanel.glb | ~2.3u tall | blink 2 |
| 28 | billboard | frame | art/tripo-src/billboard/frame.png | client/public/models/props/billboard-frame.glb | ~10.6u tall | static (code places it) |
| 29 | billboard | lip | art/tripo-src/billboard/lip.png | client/public/models/props/billboard-lip.glb | ~0.2u tall | static (code places it) |
| 30 | holo-pylon | pillar | art/tripo-src/holo-pylon/pillar.png | client/public/models/props/holo-pylon-pillar.glb | ~12.0u tall | static (code places it) |
| 31 | holo-pylon | emitter | art/tripo-src/holo-pylon/emitter.png | client/public/models/props/holo-pylon-emitter.glb | ~0.8u tall | spin 0.5, bob [0.12, 1.2] |
| 32 | legend-gpu-drones | drone | art/tripo-src/legend-gpu-drones/drone.png | client/public/models/props/legend-gpu-drones-drone.glb | ~0.4u tall | spin 1.5, bob [0.15, 1.2] |
| 33 | legend-gpu-drones | fan | art/tripo-src/legend-gpu-drones/fan.png | client/public/models/props/legend-gpu-drones-fan.glb | ~0.1u tall | spin 20 |
| 34 | legend-loading-crown | crown | art/tripo-src/legend-loading-crown/crown.png | client/public/models/props/legend-loading-crown-crown.glb | ~0.5u tall | spin 2, bob [0.08, 0.8] |
| 35 | legend-rocket | rocket | art/tripo-src/legend-rocket/rocket.png | client/public/models/props/legend-rocket-rocket.glb | ~1.2u tall | bob [0.2, 0.6] |
| 36 | legend-rocket | flame | art/tripo-src/legend-rocket/flame.png | client/public/models/props/legend-rocket-flame.glb | ~0.7u tall | blink 12 |
| 37 | legend-steam-ring | ring | art/tripo-src/legend-steam-ring/ring.png | client/public/models/props/legend-steam-ring-ring.glb | ~0.8u tall | spin 1 |
| 38 | shop-counter | counter | art/tripo-src/shop-counter/counter.png | client/public/models/props/shop-counter-counter.glb | ~0.9u tall | static (code places it) |
| 39 | need-marker | marker | art/tripo-src/need-marker/marker.png | client/public/models/props/need-marker-marker.glb | ~0.7u tall | spin 1.5, bob [0.15, 1] |
| 40 | turret-fan | fan | art/tripo-src/turret-fan/fan.png | client/public/models/props/turret-fan-fan.glb | ~1.24u tall | spinZ -22 |
| 41 | turret-fan | lamp | art/tripo-src/turret-fan/lamp.png | client/public/models/props/turret-fan-lamp.glb | ~0.18u tall | blink 1.6 |
| 42 | ward-cam | base | art/tripo-src/ward-cam/base.png | client/public/models/props/ward-cam-base.glb | ~0.7u tall | static (code places it) |
| 43 | ward-cam | eye | art/tripo-src/ward-cam/eye.png | client/public/models/props/ward-cam-eye.glb | ~0.45u tall | spin 0.8, bob [0.08, 0.9] |
| 44 | legend-founders-drone | body | art/tripo-src/legend-founders-drone/body.png | client/public/models/props/legend-founders-drone-body.glb | ~0.6u tall | bob [0.15, 1.1] |
| 45 | legend-founders-drone | rotor | art/tripo-src/legend-founders-drone/rotor.png | client/public/models/props/legend-founders-drone-rotor.glb | ~0.15u tall | spin 25 |
| 46 | legend-popup | window | art/tripo-src/legend-popup/window.png | client/public/models/props/legend-popup-window.glb | ~1.3u tall | bob [0.06, 2] |
| 47 | legend-popup | close | art/tripo-src/legend-popup/close.png | client/public/models/props/legend-popup-close.glb | ~0.3u tall | spin 2, bob [0.1, 1.5] |
| 48 | npc-snack-cup | cup | art/tripo-src/npc-snack-cup/cup.png | client/public/models/props/npc-snack-cup-cup.glb | ~0.16u tall | static (code places it) |
| 49 | npc-rag | rag | art/tripo-src/npc-rag/rag.png | client/public/models/props/npc-rag-rag.glb | ~0.04u tall | static (code places it) |
| 50 | npc-gpu | gpu | art/tripo-src/npc-gpu/gpu.png | client/public/models/props/npc-gpu-gpu.glb | ~0.1u tall | static (code places it) |
| 51 | npc-monitor | monitor | art/tripo-src/npc-monitor/monitor.png | client/public/models/props/npc-monitor-monitor.glb | ~0.32u tall | static (code places it) |
| 52 | npc-screwdriver | screwdriver | art/tripo-src/npc-screwdriver/screwdriver.png | client/public/models/props/npc-screwdriver-screwdriver.glb | ~0.26u tall | static (code places it) |
| 53 | npc-keyboard | keyboard | art/tripo-src/npc-keyboard/keyboard.png | client/public/models/props/npc-keyboard-keyboard.glb | ~0.04u tall | static (code places it) |
| 54 | npc-crate | crate | art/tripo-src/npc-crate/crate.png | client/public/models/props/npc-crate-crate.glb | ~0.14u tall | static (code places it) |
| 55 | npc-hand | hand | art/tripo-src/npc-hand/hand.png | client/public/models/props/npc-hand-hand.glb | ~0.2u tall | static (code places it) |

<!-- other agents append their sections below this line -->

## Skill VFX (skill-VFX agent, 5 Dec)

3D skill objects, Astra concepts per part in `art/tripo-src/vfx/<asset>/` (sheet + one PNG per part). Output GLB to
`client/public/models/props/vfx-<asset>-<part>.glb`; the spec is `client/public/models/props/parts/vfx-<asset>.json`, loaded
part by part by `render/parts.js` (code/texture fallback until the GLB exists, float/spin per part). Glow parts are modelled
white/neutral: the game tints them per hero. Order = how often players see it.

| # | Asset | Part | Concept | GLB | Size | Motion | Used by |
|---|---|---|---|---|---|---|---|
| V1 | data-projectile | core | art/tripo-src/vfx/data-projectile/core.png | vfx-data-projectile-core.glb | ~0.4u long | flies nose-first | every ranged basic attack (actions.js followProj) |
| V2 | data-projectile | fins | art/tripo-src/vfx/data-projectile/fins.png | vfx-data-projectile-fins.glb | ~0.35u | spin 8 round the flight axis | " |

## World props (city/world agent)
Existing rows 1-11 + 14-29 (cone, barrier, container, crane, lamp, tree, bench, planter, car, dumpster, yard rack, billboard) are now WIRED:
city.js loads each part GLB automatically (render/world/instparts.js for instanced props, render/parts.js for the crane), code fallback until the GLB exists.
New world rows (concepts: Astra gpt-6.2-astra; sheets in the same folders):

| # | Asset | Part | Concept (upload this) | Target GLB | Scale | Animation (code, no rig) |
|---|---|---|---|---|---|---|
| W1a | world-rooftop-fan | housing | art/tripo-src/world/rooftop-kit/fan-housing.png | client/public/models/props/world-rooftop-fan-housing.glb | ~1.0u tall (3u square) | static |
| W1b | world-rooftop-fan | blades | art/tripo-src/world/rooftop-kit/fan-blades.png | client/public/models/props/world-rooftop-fan-blades.glb | ~0.25u tall (2.5u wide) | spin 3 (GPU, per instance); offset y 0.72 |
| W2 | world-rooftop | antenna-mast | art/tripo-src/world/rooftop-kit/antenna-mast.png | client/public/models/props/world-rooftop-antenna-mast.glb | ~6u tall | static, beacon blink in code |
| W3 | world-rooftop-crown | crown-ring | art/tripo-src/world/rooftop-kit/crown-ring.png | client/public/models/props/world-rooftop-crown-ring.glb | unit footprint 1u, height 0.12 (code scales by roof size) | static |
| W4 | world-cable-tray | tray | art/tripo-src/world/cable-tray/tray.png | client/public/models/props/world-cable-tray-tray.glb | ~0.3u tall, 4u segment | static |
| W5 | skyline-facade | (texture, no Tripo, LIVE) | art/tripo-src/world/skyline-facade/facade-tile.png | client/public/env/world-facade.jpg (tileable map, wired in city.js skyline) | 16u tile, 6 floors | - |
| V3 | circuit-bolt | core | art/tripo-src/vfx/circuit-bolt/core.png | vfx-circuit-bolt-core.glb | ~0.5u | static | Mage Q Circuit Bolt |
| V4 | circuit-bolt | ring | art/tripo-src/vfx/circuit-bolt/ring.png | vfx-circuit-bolt-ring.glb | ~0.6u | spin 6 | Mage Q Circuit Bolt |
| V5 | fibre-arrow | shaft | art/tripo-src/vfx/fibre-arrow/shaft.png | vfx-fibre-arrow-shaft.glb | ~1.4u | static | Ranger Q Fibre Arrow |
| V6 | fibre-arrow | head | art/tripo-src/vfx/fibre-arrow/head.png | vfx-fibre-arrow-head.glb | ~0.35u | static | Ranger Q Fibre Arrow |
| V7 | fibre-arrow | fletch | art/tripo-src/vfx/fibre-arrow/fletch.png | vfx-fibre-arrow-fletch.glb | ~0.4u | spin 10 | Ranger Q Fibre Arrow |
| V8 | ribbon-hook | blade | art/tripo-src/vfx/ribbon-hook/blade.png | vfx-ribbon-hook-blade.glb | ~0.5u | static | Feudal E Crimson Ribbon |
| V9 | ribbon-hook | knot | art/tripo-src/vfx/ribbon-hook/knot.png | vfx-ribbon-hook-knot.glb | ~0.3u | spin 4 | Feudal E Crimson Ribbon |
| V10 | paste-syringe | body | art/tripo-src/vfx/paste-syringe/body.png | vfx-paste-syringe-body.glb | ~0.8u | static | Engineer W Thermal Paste |
| V11 | paste-syringe | plunger | art/tripo-src/vfx/paste-syringe/plunger.png | vfx-paste-syringe-plunger.glb | ~0.4u | static | Engineer W Thermal Paste |
| V12 | wafer-shard | shard | art/tripo-src/vfx/wafer-shard/shard.png | vfx-wafer-shard-shard.glb | ~0.6u | spin 3 | Mage E Crystal Blink shards |
| W6 | store-shell | body | art/tripo-src/world/store-shell/body.png | client/public/models/props/world-store-body.glb | ~11u tall (22x14 footprint) | static; logos stay official planes in code |
| W7 | store-shell | canopy | art/tripo-src/world/store-shell/canopy.png | client/public/models/props/world-store-canopy.glb | ~0.5u tall, 23u wide | static |
| W8 | store-shell | pylon | art/tripo-src/world/store-shell/pylon.png | client/public/models/props/world-store-pylon.glb | ~6.6u tall | static; logo plane in code |
| W9 | store-podium | podium-pc | art/tripo-src/world/store-shell/podium-pc.png | client/public/models/props/world-store-podium-pc.glb | ~2.4u tall | static |
| W10 | curb | (texture, no Tripo, LIVE) | art/tripo-src/world/curb/curb-tile.png | client/public/env/world-curb.jpg (wired in city.js curbs) | 4u tile | - |

Wired as code fallbacks now: W1 fan units (plain roofs), W2 antenna masts (under the red beacons), W4 cable tray (yard), W6-W9 store.
W3 crown-ring: wired on near-square roofs (|w-d|<2.5); stretched code neon crowns elsewhere. Fan: fan-unit.png is the assembled reference; Tripo the housing and blades separately (W1a/W1b).
Tree canopy sway and rack LED blink now run on the GPU for the instanced props (world/instparts.js, one shared time uniform).
| V13 | tower-drop | shell | art/tripo-src/vfx/tower-drop/shell.png | vfx-tower-drop-shell.glb | ~2.6u | static, falls | Sysadmin R Forced Restart (drop + shatter) |
| V14 | tower-drop | glass | art/tripo-src/vfx/tower-drop/glass.png | vfx-tower-drop-glass.glb | ~2.2u | flies off, tumbles | Sysadmin R Forced Restart (drop + shatter) |
| V15 | tower-drop | board | art/tripo-src/vfx/tower-drop/board.png | vfx-tower-drop-board.glb | ~1.4u | flies off, tumbles | Sysadmin R Forced Restart (drop + shatter) |
| V16 | tower-drop | gpu | art/tripo-src/vfx/tower-drop/gpu.png | vfx-tower-drop-gpu.glb | ~0.5u | flies off, tumbles | Sysadmin R Forced Restart (drop + shatter) |
| V17 | tower-drop | psu | art/tripo-src/vfx/tower-drop/psu.png | vfx-tower-drop-psu.glb | ~0.6u | flies off, tumbles | Sysadmin R Forced Restart (drop + shatter) |
| V18 | tower-drop | fan | art/tripo-src/vfx/tower-drop/fan.png | vfx-tower-drop-fan.glb | ~0.6u | spin 12, flies off | Sysadmin R Forced Restart (drop + shatter) |
| V19 | tower-drop | ram | art/tripo-src/vfx/tower-drop/ram.png | vfx-tower-drop-ram.glb | ~0.15u | flies off, tumbles | Sysadmin R Forced Restart (drop + shatter) |

## Skill VFX – new heroes (new-hero VFX agent, 5 Dec)

Astra concepts per part in `art/tripo-src/vfx-new/<asset>/<part>.png`. Output GLB to `client/public/models/props/vfx-<asset>-<part>.glb`,
then set `"ready": true` for that part in `client/public/models/props/parts/vfx-<asset>.json`. Until then newheroes.js shows code
fallbacks (shared materials). Glow parts white/neutral: the game tints them per hero.

| # | Asset | Part | Concept | GLB | Size | Motion | Used by |
|---|---|---|---|---|---|---|---|
| V20 | firewall-wall | brick | art/tripo-src/vfx-new/firewall-wall/brick.png | vfx-firewall-wall-brick.glb | ~0.7u | static (code animates) | Firewall F Firewall Wall |
| V21 | firewall-wall | flame | art/tripo-src/vfx-new/firewall-wall/flame.png | vfx-firewall-wall-flame.glb | ~0.9u | bob [0.06, 3] | Firewall F Firewall Wall |
| V22 | defrag-block | block | art/tripo-src/vfx-new/defrag-block/block.png | vfx-defrag-block-block.glb | ~0.8u | static (code animates) | Defrag F/R sorted data blocks dropping into the grid; W spinning platter under the feet (newheroes.js defragBlocks) |
| V23 | defrag-block | platter | art/tripo-src/vfx-new/defrag-block/platter.png | vfx-defrag-block-platter.glb | ~0.1u | static (code animates) | Defrag F/R sorted data blocks dropping into the grid; W spinning platter under the feet (newheroes.js defragBlocks) |
| V24 | cloud-orb | core | art/tripo-src/vfx-new/cloud-orb/core.png | vfx-cloud-orb-core.glb | ~0.7u | bob [0.08, 1.5] | Cloud R Server Mirror |
| V25 | cloud-orb | ring | art/tripo-src/vfx-new/cloud-orb/ring.png | vfx-cloud-orb-ring.glb | ~0.3u | spin 2 | Cloud R Server Mirror |
| V26 | overclocker-vent | heatsink | art/tripo-src/vfx-new/overclocker-vent/heatsink.png | vfx-overclocker-vent-heatsink.glb | ~0.6u | static (code animates) | Overclocker W Vent / Vent Gamble |
| V27 | overclocker-vent | fan | art/tripo-src/vfx-new/overclocker-vent/fan.png | vfx-overclocker-vent-fan.glb | ~0.15u | static (code animates) | Overclocker W Vent / Vent Gamble |
| V28 | rewind-clock | dial | art/tripo-src/vfx-new/rewind-clock/dial.png | vfx-rewind-clock-dial.glb | ~2.0u | static (code animates) | Rewind W save point / F |
| V29 | rewind-clock | hour-hand | art/tripo-src/vfx-new/rewind-clock/hour-hand.png | vfx-rewind-clock-hour-hand.glb | ~0.5u | static (code animates) | Rewind W save point / F |
| V30 | rewind-clock | minute-hand | art/tripo-src/vfx-new/rewind-clock/minute-hand.png | vfx-rewind-clock-minute-hand.glb | ~0.8u | static (code animates) | Rewind W save point / F |
| V31 | clipboard-frame | frame | art/tripo-src/vfx-new/clipboard-frame/frame.png | vfx-clipboard-frame-frame.glb | ~1.6u | static (code animates) | Clipboard R swap / paste passive |
| V32 | clipboard-frame | clip | art/tripo-src/vfx-new/clipboard-frame/clip.png | vfx-clipboard-frame-clip.glb | ~0.3u | static (code animates) | Clipboard R swap / paste passive |
| V33 | kitsune-foxfire | lantern | art/tripo-src/vfx-new/kitsune-foxfire/lantern.png | vfx-kitsune-foxfire-lantern.glb | ~0.45u | bob [0.05, 2] | Kitsune R Nine-Tail Cache |
| V34 | kitsune-foxfire | flame | art/tripo-src/vfx-new/kitsune-foxfire/flame.png | vfx-kitsune-foxfire-flame.glb | ~0.8u | spin 3 | Kitsune R Nine-Tail Cache |

## Skill VFX – drones / racks (effects wirer, 5 Dec) – concepts ready

Astra concepts done 5 Dec (`art/tripo-src/vfx/<asset>/<part>.png`); Tripo to
`client/public/models/props/vfx-<asset>-<part>.glb` + recipe `parts/vfx-<asset>.json` with `"ready": true`. Code fallback today: vfx/drone.js (shared kit, keep warm meshes).

| # | Asset | Part | Concept | GLB | Size | Motion | Used by |
|---|---|---|---|---|---|---|---|
| V35 | recon-drone | body | art/tripo-src/vfx/recon-drone/body.png (concept ready; upload copy research/tripo-in/vfx-recon-drone/body.png) | vfx-recon-drone-body.glb | ~0.9u | bob [0.08, 2] | Dronemaster recon drone (drone.js buildDrone) |
| V36 | recon-drone | rotor | art/tripo-src/vfx/recon-drone/rotor.png (concept ready; upload copy research/tripo-in/vfx-recon-drone/rotor.png) | vfx-recon-drone-rotor.glb | ~0.6u | spin 20 (x4) | Dronemaster recon drone |
| V37 | recon-drone | eye | art/tripo-src/vfx/recon-drone/eye.png (concept ready; upload copy research/tripo-in/vfx-recon-drone/eye.png) | vfx-recon-drone-eye.glb | ~0.25u | static | Dronemaster recon drone |
| V38 | server-rack | frame | art/tripo-src/vfx/server-rack/frame.png (concept ready; upload copy research/tripo-in/vfx-server-rack/frame.png) | vfx-server-rack-frame.glb | ~2.2u | static, falls | drone.js fallingRack |
| V39 | server-rack | sled | art/tripo-src/vfx/server-rack/sled.png (concept ready; upload copy research/tripo-in/vfx-server-rack/sled.png) | vfx-server-rack-sled.glb | ~0.8u | slides out | drone.js fallingRack |
| V40 | glitch-shuriken | star | art/tripo-src/vfx/glitch-shuriken/star.png (concept ready; upload copy research/tripo-in/vfx-glitch-shuriken/star.png) | vfx-glitch-shuriken-star.glb | ~3.2u wide, thin | spin (code) | Shadow E Glitch Shuriken (vfx/shuriken.js) |
| V41 | glitch-shuriken | core | art/tripo-src/vfx/glitch-shuriken/core.png (concept ready; upload copy research/tripo-in/vfx-glitch-shuriken/core.png) | vfx-glitch-shuriken-core.glb | ~0.6u | spin with star; glow ring white (tinted in code) | Shadow E Glitch Shuriken (vfx/shuriken.js) |

## Legends of IT boss bodies (5 Dec) - concepts ready

Original cartoon bodies (no real likeness, no yellow/gold). Floating parts already queued above (gpu-drones, loading-crown, rocket, steam-ring, popup, founders-drone). Rig humanoids; Rocket Baron body is in riding pose (rides legend-rocket).

| # | Asset | Part | Concept | GLB | Size | Motion | Used by |
|---|---|---|---|---|---|---|---|
| L1 | legends-leather-jacket-gpu-king | body | art/tripo-src/legends/leather-jacket-gpu-king/body.png (concept ready; upload copy research/tripo-in/legends-leather-jacket-gpu-king/body.png) | legends-leather-jacket-gpu-king-body.glb | ~4u tall | rig + anims | legend-leather-jacket-gpu-king |
| L2 | legends-turtleneck-visionary | body | art/tripo-src/legends/turtleneck-visionary/body.png (concept ready; upload copy research/tripo-in/legends-turtleneck-visionary/body.png) | legends-turtleneck-visionary-body.glb | ~4u tall | rig + anims | legend-turtleneck-visionary |
| L3 | legends-steam-overlord | body | art/tripo-src/legends/steam-overlord/body.png (concept ready; upload copy research/tripo-in/legends-steam-overlord/body.png) | legends-steam-overlord-body.glb | ~4u tall | rig + anims | legend-steam-overlord |
| L4 | legends-window-emperor | body | art/tripo-src/legends/window-emperor/body.png (concept ready; upload copy research/tripo-in/legends-window-emperor/body.png) | legends-window-emperor-body.glb | ~4u tall | rig + anims | legend-window-emperor |
| L5 | legends-rocket-baron | body | art/tripo-src/legends/rocket-baron/body.png (concept ready; upload copy research/tripo-in/legends-rocket-baron/body.png) | legends-rocket-baron-body.glb | ~4u tall | rig + anims | legend-rocket-baron |
| L6 | legends-penguin-sage | body | art/tripo-src/legends/penguin-sage/body.png (concept ready; upload copy research/tripo-in/legends-penguin-sage/body.png) | legends-penguin-sage-body.glb | ~4u tall | rig + anims | legend-penguin-sage |
| LC1 | loot-chest-v2 | trim-rare | art/tripo-src/loot-chest-v2/trim-rare.png (concept ready; upload copy research/tripo-in/loot-chest-v2/trim-rare.png) | loot-chest-trim-rare.glb (REPLACES current) | wraps base ~1.0w x 0.8d | static | loot chest rare tier |
| LC2 | loot-chest-v2 | trim-legendary | art/tripo-src/loot-chest-v2/trim-legendary.png (concept ready; upload copy research/tripo-in/loot-chest-v2/trim-legendary.png) | loot-chest-trim-legendary.glb (REPLACES current) | wraps base ~1.0w x 0.8d | static | loot chest legendary tier |
