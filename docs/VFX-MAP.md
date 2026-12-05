# VFX map: PC WORTH: KACHI ARENA

The textures come from the owner's MonsterOrchard VFX library (`C:\Project\Roblox Project\MonsterOrchard\vfx`, read only). They are copied as webp into `client/public/vfx/` (38 files, 1.4 MB).

The code is in `client/src/render/vfx/`:

| File | What it holds |
| --- | --- |
| `system.js` | The pooled flipbook point sprites (one draw call per texture and blend), ground decals, crossed-plane beams and columns, emitters attached to bones, and custom meshes. Everything fades in and out. |
| `recipes.js` | The mapping table: `ABILITY_FX[heroId:slot]` and `EVENT_FX[kind]`. |
| `statuses.js` | The looping status auras, driven by the server snapshot `u.sts`. |
| `showcase.js` | `createShowcaseVfx(scene, heroId, model)`, re-exported from `showcase/fx.js`. |

`render/effects.js` calls `playFx` first and keeps the old generic burst as a fallback.

**Palette:** crimson #ff3d45, red #d7262e, white, cyan #3fd6ff, blue #3c78ff, royal #2f5bd6, violet #6a5cff (Shadow) and dark navy smoke. **No yellow or gold.** Every texture is a white or grey mask tinted at runtime. The pre-coloured library textures (rainbow and prism ramps, badges, void_rift) and the retired rune textures (`rune_ring_*`, `rune_halo`) are not shipped.

**Attach points:** Mixamo bones are looked up by name. GLTFLoader strips the colon, so `mixamorig:RightHand` becomes `mixamorigRightHand`. The parts used are `hand`=RightHand (weapon tip and muzzle), `chest`=Spine2, `head`=Head and `hips`=Hips. When a bone is missing, the effect falls back to a height offset on the unit root. `feet` is the unit root on the ground.

**Timing:** the server now sends `windup` (with `ms` to impact) when a cast starts, and sends the ability fx (`heroId:kind`, now with `slot`) at the impact frame. Wind-up effects play from cast start until impact. Impact effects start at t=0 of the ability fx.

## Texture catalogue (studied from RECIPES.md and the luau files, loop-checked)

| Key | Source | Type | Layout | Loop | Blend | Use here |
| --- | --- | --- | --- | --- | --- | --- |
| flame | creature flame_flipbook_4x4 | fire tongue | 4x4, 16 f, 24 fps | **seamless** (the 15→0 frame diff 6.7 ≈ the adjacent diff 4.7) | additive, upright (no spin) | awakening aura, boss evolve fire ring |
| smoke | creature smoke_flipbook_4x4 | smoke | 4x4, 16 f over life | **one-shot** (the wrap diff of 32 pops) | normal | puffs, death, storm cloud, blackout |
| wisp | wisp_flipbook_4x4 | spirit wisp | 4x4 over life | one-shot (fades) | additive | blink, death soul, slow patch, banner |
| glyph | glyph_atlas_4x4 | rune glyphs | 4x4, random cell | static | additive | shield, level-up, awakening, Mage Q trail |
| petal | leaf_atlas_2x2 | leaves and petal | 2x2, random | static | additive | Feudal Q/E/R |
| pebble | pebble_atlas_2x2 | debris | 2x2, random | static | normal | slams, rack drop |
| ember, star4, star6, burst (starburst8), shard, feather, droplet | sprites | sparks and glints | 1x1 | n/a | additive | hits, crits, trails, sparkles |
| ring (ring_wave), ripple, spiral, whirl | decals | shockwave and swirl | 1x1 | spun decal = seamless | additive | impacts, zones |
| scorch, rupture, sunburst, lava, rift, frost | ground decals | cracks and stains | 1x1 | static | additive (scorch is normal) | impacts, slow |
| runeOuter, runeMiddle, halo (rune_halo2), emblem_* | safe rune set | circles | 1x1 | spin = seamless | additive | circles, shields, ults |
| lightning, shaft, streak, tendril | strips | beams | 512x128, u along the length | flicker or scroll | additive | bolts, columns, slashes |
| sun, eclipse | discs | flash and dome | 1x1 | n/a | additive or normal | Shadow R |

## Hero abilities

Times are from the impact fx. "Loop" means the effect holds for the server duration and then fades out.

| Ability | Effect | Attach | Start / duration | Loop | Scale | Tint | Sound pairing |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Feudal Q Dash Slash | 3-layer streak along the path, petals along the path, hand trail, end flash and sparks | path (x,y=1.1)→end; hand bone | 0 / 0.35 s; end flash at +0.05 | one-shot | 2.8 u wide | crimson + white | whoosh, then a cut at +0.05 |
| Feudal W Counter Stance | pulsing ring + spinning rune at the feet, hand glints | feet (follows) | 0 / 1.5 s (stance) | loop | 5 u | crimson/white | guard clang |
| Feudal E Crimson Ribbon | petal projectile + petal trail | hand → target line at 30 u/s | 0 / travel time | one-shot | 0.8 | crimson | throw swish |
| Feudal R Thousand Petal Cut | crimson wind spiral, petal storm, 3 random slashes every 0.25 s tick | feet (follows) | 0 / 2.0 s channel | loop | radius 6 | crimson/white | flurry loop |
| Mage Q Circuit Bolt | muzzle flash, glyph and ember trail, burst head | hand → line at 35 u/s | 0 / travel | one-shot | 1.3 | cyan/blue | zap |
| Mage W Rune Shield | flash, halo decal, volt emblem, rising glyph ring | target feet (follows) | 0 / 4 s | loop | 3 u | cyan | shield chime |
| Mage E Crystal Blink | shard burst + ring at the departure point; column + ring + flash at arrival | x,z → x2,z2 | 0 / 0.4 s | one-shot | 4 u column | cyan | blink |
| Mage R Overclock Storm | rune circle, volt emblem, dark cloud, lightning strike + ring + sparks every 0.25 s | target point | 0 / 4 s | loop | radius 8 | blue/cyan/white | thunder per strike |
| Engineer Q Fan Turret | drop column, spinning fan spiral, range ring, glints | target point | 0 / 4 s | loop | radius 5 | cyan | fan whirr |
| Engineer W Thermal Paste | whirlpool + ripple patch, rising wisps | target point | 0 / 3 s | loop | radius 3.5 | ice/cyan | goo splat |
| Engineer E Surge Protector | the shield recipe (halo, emblem, glyphs) | target | 0 / 4 s | loop | 3 u | white | surge |
| Engineer R Server Rack Drop | sky column; impact at **+0.25 s**: flash, shockwave, smoke, debris, rupture decal; ring pulse every tick | target point | 0 / 5 s | loop | radius 7 | cyan | whistle, then a slam at +0.25 |
| Ranger Q Fibre Arrow | star head + trail, muzzle streak | hand → line 42 u/s | 0 / travel | one-shot | 1.0 | cyan | bow twang |
| Ranger W Ping Volley | target ring; 10 needles land from +0.2 s every 0.06 s | target area | 0 / 0.9 s | one-shot | radius 3.5 | cyan/white | arrow rain |
| Ranger E Packet Hop | path streak, dust puff, feet trail | path | 0 / 0.3 s | one-shot | 1.0 | cyan | hop |
| Ranger R Gigabit Lance | muzzle flash, ground ring, shaft beam + lightning core, travelling head | hand → 30 u line | 0 / 0.6 s | one-shot | 1.6 wide | cyan/white | charge and boom |
| Brawler Q Cable Hook | star head + a lightning cable from the hand | hand → line 30 u/s | 0 / travel | one-shot | 1.4 | cyan | cable zip |
| Brawler W Steel Panel Guard | spinning rune + pulse ring, ice shard glints at the chest | feet/chest | 0 / 2.0 s | loop | 5 u | cyan/red | metal block |
| Brawler E PSU Slam | flash, double shockwave, rupture cracks, debris, smoke | ground at the feet | 0 / 1.2 s | one-shot | radius 4 | red/cyan | ground slam |
| Brawler R Overvolt Rampage | volt emblem, ring, chest sparks, arcs from the chest every 0.15 s | chest/feet (follows) | 0 / 3 s channel | loop | radius 5 | cyan/white/red | crackle loop |
| Shadow Q Latency Strike | shadow tendril beam + white cut, dark puff, end flash | path | 0 / 0.35 s | one-shot | 1.4 | violet/white | cut |
| Shadow W Dark Mode | wisp burst + dark smoke at the departure point, violet column at arrival | x,z → x2,z2 | 0 / 0.4 s | one-shot | 4 u | violet | vanish |
| Shadow E Glitch Shuriken | star head + glyph trail | hand → line 40 u/s | 0 / travel | one-shot | 1.2 | violet | throw |
| Shadow R Blackout | eclipse dome (normal blend), rift decal, dark smoke, 6 white cuts from +0.2 s | target point | 0 / 1.3 s | one-shot | radius 4.5 | violet/white | lights-off thud |
| Any cast: **wind-up** | burst glow + embers drawn into the hand; on R, a rune sigil grows at the feet | hand, feet | cast start → impact (`ms`) | one-shot | 1 | hero tint | charge |

## Game events

| Event | Effect | Attach | Timing | Notes |
| --- | --- | --- | --- | --- |
| attack (hero melee) | small slash arc + star + sparks | target | at the hit | hero tint |
| attack (ranged > 3.2 u, creeps) | 0.12 s tracer streak from the hand + star | hand → target | at the hit | |
| crit | red burst + big white star + sparks + ring | target | 0 / 0.35 s | |
| lifesteal | 5 red motes arc from the target to the attacker's chest, flash on arrival | target → chest | 0 / 0.35 s | new server fx `lifesteal` |
| hit (skill projectile) | flash + cyan sparks | target chest | 0 / 0.2 s | |
| combo / riposte | crimson burst + star6 / white star + ring | target | 0 / 0.3 s | |
| levelup | cyan column, white shockwave, rising glyph ring, stars | feet | 0 / 1.2 s | |
| awaken | column, shockwave, flash, glyph ring; then the **awaken status aura** | feet | 0 / 0.9 s burst | the aura loops for the awakening |
| death | smoke, rising royal wisps, sparks, scorch decal | ground | 0 / 2.5 s | |
| respawn / teleport | rune circle + column + flash / wisps | ground | 0 / 1.2 s | |
| creep aoe / slow / stun | red shockwave / ice ripple / white star | ground / overhead | 0 / 0.5 s | |
| boss-evolve | red rune circle, shockwave, column, fire ring (flame flipbook) | boss feet | 0 / 2.2 s | |
| boss-kill | big flash, cyan + white shockwaves, star6 fountain, smoke | boss | 0 / 1.4 s | |
| duel-start / fight / win | red rune circle / crimson flash ring / cyan star fountain | duel centre | 0 / 2.5 s | |
| buy / craft / secret | cyan ring + star6 at the feet / chest flash + star burst (crimson for a secret) | feet / chest | 0 / 0.8 s | |
| zone ticks, milestone, drop, duel-end | none (zones animate from their cast; the HUD handles banners) | | | |

## Status auras (loop while active; fade in 0.2 s, out 0.3 s; up to 3 per unit, by priority)

The server snapshot gives each unit `sts: [...]` (`statusSnap` in `server/src/sim/game.js`). The client file is `statuses.js`. The priority order is: stun, awaken, shield, counter, slow, banner, dmgUp, auraDmg, auraArmor, auraRegen.

| Status (source) | Convention | Effect | Attach | Seamless because |
| --- | --- | --- | --- | --- |
| stun (`u.stun`) | orbiting stars over the head (WC3/LoL) | 3 star4 trails orbiting at 5 rad/s | head bone +0.45 | continuous emitter |
| slow (`u.slowT`) | icy frost at the feet (DotA/Genshin) | frost-crack decal + falling ice shards | feet | constant slow spin |
| shield (`u.shield`) | translucent hex bubble (LoL) | fresnel sphere with a hex line shader, cyan | hips | sine breathing |
| counter (`u.counter`) | orbiting blade sigil | 3 blade glints orbiting the hips + rune at the feet | hips, feet | |
| awaken (`u.awakened`) | full-body energy aura + hair glow | rune circle, ring of **flame flipbook** tongues, head flames (hair glow), hand embers | feet, head, hand | flame flipbook is seamless |
| banner (boss-kill team buff `buffUntil`) | red banner aura | white pulse ring + crimson rising wisps | feet | |
| dmgUp (Overclock) | red rising embers + weapon glow | ember rise + hand burst glow | feet, hand | |
| auraDmg / auraArmor / auraRegen (item auras on allies in range) | soft ground ring | red ring / steel rune ring / cyan ring + rising white "plus" stars (white/cyan in place of green) | feet | |

Not yet in the server (planned): attack-speed (cyan wind streaks on the arms: `streak` emitter on both hand bones), speed (afterimages + feet streaks), silence (broken-rune glyph overhead) and heal-over-time beyond item regen. Each new status needs one entry in `statusSnap` and one in `AURAS`.

## Lobby showcase

```js
import { createShowcaseVfx } from './fx.js';
const sv = createShowcaseVfx(scene, heroId, model); // model: the posed hero (bones are used when present)
sv.cast('Q', { dx: 0, dz: 6 }); sv.awaken(); sv.levelUp(); // call sv.update(dt) each frame and sv.dispose() on unmount
```

### Statuses from the items and CC agents (`sts` from `status.js` and `itemStatuses`)

| Status | Effect | Attach |
| --- | --- | --- |
| atkSpd | cyan wind streaks around both hands | RightHand, LeftHand |
| speed / haste | cyan streaks trailing at the feet | feet |
| hot | rising white-cyan star motes ("plus") | feet |
| root | steel frost decal + cyan rune ring + steel shards orbiting the ankles (chains) | feet |
| immune / ccImmune | bright white fresnel barrier + cyan rising shafts | hips |
| invis | own team: faint violet bubble + wisps. Enemies: the unit is hidden (`root.visible=false`, its auras dropped) unless it stands inside one of my Ward Cam circles | hips, chest |
| recall | cyan rune circle + 6 u light column + white progress ring growing over the 3 s channel + rising glyphs | feet |
| spellShield (ready) | a small light-emblem rune orbiting the chest | chest |
| reflect | steel-white mirrored bubble + edge glints | hips |
| armorBreak / armorShred | red / crimson cracked-plate icon (rupture cracks) over the head | head +0.9 |
| dmgAmp | red ember-emblem sigil over the head | head +0.9 |
| silence | white rune + red rift "broken rune" over the head | head +0.9 |
| blind | violet eclipse over the head | head +0.9 |
| knockup | white wind spiral under the unit | feet |
| lsBurst | crimson drain motes pulled in + crimson whirl at the feet | chest, feet |
| crit (buff) | crimson glints on the weapon hand | hand |
| evasion | white feathers drifting off the body | chest |
| **Ward Cam** (`snap.wards`, own team only) | cyan vision ring at radius r + small spinning rune + air emblem; fades when the ward expires | ward point |

Priority (max 3 shown): recall, stun, knockup, root, silence, immune, ccImmune, invis, awaken, shield, reflect, spellShield, counter, slow, blind, armorBreak, armorShred, dmgAmp, banner, dmgUp, lsBurst, atkSpd, speed, haste, crit, evasion, hot, then the item auras.

## Grand layer (5 Dec): `client/src/render/vfx/grand.js`

Owner brief (SPEC-ATTRIBUTES-SHOPS.md section 4): every skill reads as anticipation -> release -> impact -> aftermath, with layered
core + glow + trail + sparks + shockwave + decal + light, and attacks/auras grow with hero level. Runs on top of the per-skill recipes above
(Actions calls it, so nothing in the recipe table changed). Textures: owner libraries only (MonsterOrchard + CC0 Brackeys, docs/ASSETS.md).

| Phase | What plays | Hook |
| --- | --- | --- |
| Anticipation (wind-up `ms`) | vortex flipbook + white core gathering in the casting hand, sparks converging; R/F/D add a spinning ground sigil (`b_magic` + rune outer), rising muzzle flares in a ring and the lamp ramping up | `Actions.onFx('windup')` |
| Release | white flash + hero glint + muzzle flare at the hand (every cast) | `Actions.impact` |
| Impact | white core, hero burst flipbook (`SIG.burst`), radial rays, double shockwave (`b_ring` then `b_ring_thin`), two spark colours, dust flipbook, lamp flash; dash/blink kinds also mark the start point. Projectile skills get their bloom on the hit instead | `Actions.impact` |
| Aftermath (R/F/D) | late ring, smoke ring, lingering rising particles; screen **speed lines** (radial-rays mask tinted in the hero colour, 0.75 s, F 1.1 s) + camera punch / hit-stop from the recipe | `Grand.release` |

Hero colour language (`SIG` in grand.js; brand palette, no yellow): Feudal crimson/white petals + crescent cuts; Mage cyan/blue electric rings + glyphs; Engineer cyan/white zaps + star sparks;
Ranger cyan/ice streak arrows + stars; Brawler red/cyan impact bursts + embers; Shadow violet/royal vortexes + wisps.

**Basic attacks** (no plain spheres or point bursts any more): melee swings draw a textured arc plane (`SIG.arc`, swept, white inner arc from tier 1) on the hit frame;
hits play the hero impact flipbook + flash + glint + sparks. Ranged shots: textured head (white core + hero glint + wake sparkles), ribbon trail, impact bloom.
The old `Effects.burst/shock/pillar/line` calls in actions.js now go through textured stand-ins (`Actions.E`).

**Level tiers** (`tierOf`: 1-5 basic, 6-11 enhanced, 12-17 strong, 18 max) scale attacks and add an aura:

| Tier | Attacks (melee and ranged) | Aura |
| --- | --- | --- |
| 0 (1-5) | single arc / plain textured head, small impact | none |
| 1 (6-11) | +22-25% size, white inner arc, shockwave ring on every hit | light rising aura particles at the feet (hero `SIG.aura`) |
| 2 (12-17) | +45-50%, extra particles, radial rays on hits, twirl orbiting projectiles, crits shake + hit-stop | + weapon-hand glow, footstep sparks when moving |
| 3 (18) | +66-75%, lamp flash on hits, second sparkle stream, crits add screen speed lines + camera punch | + seamless flame flipbook ring, slow rune halo under the feet, signature flare every 2.2 s |

Captures: `KA_TEST_LVL=1 PORT=7395 STATIC_DIR=<dist copy> node server/src/index.js`, then `node D:\kachi-tmp\vfxcap\cap.mjs <hero> <lvl> 7395`
(`?kadebug=1&kalvl=N` forces the client tier for the shot; the server still gives max level so all skills cast) and `python D:\kachi-tmp\vfxcap\sheet.py <short> <lvl>`.

## Android awakening (render/android.js, vfx/android-fx.js)
- Tech shell: additive skinned overlay per hero mesh (fresnel rim, panel seams, scan bands, hero tint); `uCut` world-height sweep = plates assembling (reveal) / disassembling (end). Shared shader, per-unit uniforms; compiled at load via Quality.prewarm (`androidPrewarmObjs`).
- Model swap: `/models/<hero>-android.glb` (HEAD probe; missing = base model keeps the shell). Clips named like the base models (idle/run/attack presets).
- Events: `awaken` (column x2, rune sigils, 22 hex plates converge, chest core), `aw-reveal`, `aw-pulse`, `aw-end`, twist hits `aw-cleave` / `aw-chain` / `aw-rocket` / `aw-pierce` / `aw-slam` / `aw-backstab`.
- Status auras: `awaken` (+ orbiting hex shards, glyph motes), `exhaust` (smoke), `frozen` (frost decal + hanging glyphs; mixer paused so the pose holds).

## Time-stop dome (Ctrl+Z Freeze)
- `timestop`: grey-blue desaturating dome (normal-blended fresnel hemisphere, frozen scan bands, glitch slices at start/end), clock-rune ring rotating in 12 discrete ticks, inner rune, hanging glyph motes, ice flash + ripple.
- `ts-bank`: small ice glint per banked hit (no number). `timestop-end`: shatter (34 shards), white flash, cyan shock, shake 0.9 + hit-stop.
- Frozen projectiles stay where the server holds them (snapshot `prj`).

## Form swap
- `form-swap`: foxfire puff (red flame flipbook), pixel sparkles, smoke. `form-empowered`: crimson star + sparks.

## Readability audit (5 Dec, owner: "every effect clearly noticeable at default zoom") - vfx/shuriken.js
- Shadow E Glitch Shuriken / evolved Ricochet Glitch: 3.2 m (evolved 3.6 m) spinning 4-point star riding the server projectile (white core, violet body, cyan/red chromatic-split copies jittering, violet glow disc, depthTest off), afterimage copies every 35 ms, pixel-glitch squares (`pixel` texture, procedural), white sparks; ricochet keeps the same projectile id so the return trip shows the same shuriken. Hit: white core flash 4 m, violet star 5 m, 18 cyan pixels, sparks, violet ring + cyan ripple shockwave, 90 ms CSS RGB-split screen micro-glitch, shake 0.25. SFX `glitchThrow` / `glitchHit` (audio.js).
- All skill projectiles (followProj, skill=true): bright 2.2 m white core + 2.6 m hero-colour halo every 30 ms (`boostProj`).
- Dashes (`dash` fx, style dash): 2.4 m hero-colour streak + white inner streak along the path (`boostStreak`).
- Blinks (Mage E, Shadow W, Ranger/Shadow blink kinds): white core 4 m, star sparks, 4.4 m ground ring at both ends (`boostBlink`).
- `?kaold` URL flag renders the pre-boost look (before/after captures). Strips: D:\kachi-tmp\vfx-audit\.
- Not yet boosted: pull projectiles (Feudal E ribbon, Brawler Q grapple), item actives.

## Identity pass (3f8, 5 Dec): signature inscriptions, status motifs, item actives
**Hero signature inscription** (`HERO_GLYPH` / `glyphOf()` in recipes.js; Astra flat white masks `client/public/vfx/sig_*.webp`, tinted at runtime):

| Hero | Glyph | Motif | Used in |
| --- | --- | --- | --- |
| Feudal | `sigFeudal` | sakura crest (kamon + blade strokes) | W counter seal, E ribbon head + latch, R flurry seal, wind-up, awaken, level-up, lvl-18 halo, weapon trail, projectile head |
| Mage | `sigMage` | circuit mandala (PCB traces, vias) | R storm seal (replaces the generic rune circle) + all shared uses |
| Engineer | `sigEngineer` | gear / blueprint + fan rotor | Q turret seal + tick pulses, W paste seal + snowflake motes + splat, E surge bolt + shield seal, R drop warning seal + zone seal + chip shrapnel |
| Ranger | `sigRanger` | crosshair / compass rose | W arrow-rain target seal, ward/sentry item heads |
| Brawler | `sigBrawler` | hex-bolt + radial pistons | Q cable hook head + latch, W guard seal, R rampage seal |
| Shadow | `sigShadow` | glitch-pixel sigil | R blackout seal |

Shared uses (every hero): ultimate wind-up ground seal (`windup` event + `grand.anticipation`), awaken burst + awaken status aura floor, level-up seal + rising glyph, lvl-18 halo (`grand.aura`), melee weapon trail glyph at tier 1+ (`grand.swing`), projectile head glyph at tier 1+ (`grand.projHead`).

**Pull skills** (`pullFx`): Feudal E (silk ribbon, `tendril` core) and Brawler Q (PSU cable, `lightning` core, 1.4x when evolved): thick line hand→head while flying, glyph pop + petal/ember burst + ground seal on latch, then the line reels back to the hand over 0.3 s.

**Status motifs** (`MOTIF` in statuses.js, Astra `st_*.webp` + MonsterOrchard `snowflake`, `vine_cracks`, `emblem_frost`, `emblem_void`): layered on top of each aura; overhead bobbing icon for stun (hang cursor), frozen/silence (muted wave)/armorBreak (cracked board)/dmgAmp+dmgUp (surge chevrons)/blind/lsBurst/atkSpd; floor stamp for slow (heatsink snowflake), root (vine cracks + cable icon), shield/immune/spellShield (firewall hex), speed/haste (fan arrow), hot/auraRegen (circuit cross), invis.

**Item actives** (`EVENT_FX['item-use']`; server sends `ak`, `x2/z2`, `target`): every active kind has its own colour + glyph (`ITEM_COL`, `ITEM_GLYPH`). Targeted (nuke/armorBreak/silence/slow/manaBurn/root): bolt or GPU-core projectile from the hand, glyph seal + rising glyph on the target, kind extras (keycap shrapnel, vine cracks, snowflakes, glyph motes). Blink: SSD pixel streak + seals at both ends. Ward/zone: arcing device + landing seal (zone shows its radius for its duration). Self actives: rising glyph ring + floor seal + kind extras (haste streaks, heal crosses, mana droplets, damage rays column, shield ring, smoke puff). Tier-3 / secret items (evolved forms) play 1.4x bigger with an extra white seal + light column.
