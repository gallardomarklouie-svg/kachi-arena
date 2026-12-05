# Skill actions (choreography)

Code: `client/src/render/actions.js` (recipes + sequencer), server wind-up in `server/src/sim/game.js` (`cmdCast` -> `pendingCasts`),
timing fields in `shared/src/heroes.js` (`CAST_TIMING`: `castTime` = ms locked in the cast, `impactMs` = ms until the ability fires).
Balance numbers (dmg, mp, cd, range) are untouched. VFX layers from `client/src/render/vfx/` (docs/VFX-MAP.md) still play on top;
any named effect below can be replaced with `registerVfx(name, fn)`.

Flow: cast -> server pushes `windup` fx {heroId, slot, tx/tz, ms, cast, evo?} and sets `cast: {slot, phase, castT}` in the snapshot ->
client plays clip + procedural motion + wind-up VFX -> at `impactMs` the server applies damage/movement/projectile and the client fires
impact VFX, camera shake, hit-stop (world dt x0.08) and an environment mark. Stun during wind-up cancels the cast (mana/cd spent).

Environment marks are pooled (40 decals, 8 craters, 6 debris emitters), fade over 6-10 s. Types: `crack`, `scorch`, `slash`, `burn`
(line), `glyph`, `paste`, `petals`, `smoke`, crater (raised rim + dark pit, sinks while fading) and debris particles.
Measured 60 FPS headless during every R/F capture.

## Personalities -> fighting style

| Hero | Personality | Moves like |
|---|---|---|
| Feudal | Disciplined iaido duelist | Quick draws, sheathe-to-strike, dash cuts, afterimages, petals |
| Mage | Calm scholar | Floats, hand sigils, slow channelled casts, sky lightning |
| Engineer | Playful tinkerer | Gadgets dropped from the sky, wrench swings, drones, sparks |
| Ranger | Cool sniper | Recoil after long draws, backflip/backstep, piercing beams |
| Brawler | Loud hot-blooded fighter | Leaps, punches, ground smashes, stomps |
| Shadow | Silent assassin | Vanish, blink-behind, twin strikes, smoke, screen darkening |

## Per-skill actions (cast / impact ms, motion, VFX, shake / hit-stop, environment)

| Hero | Slot | Skill | ms | Motion (clip + layer) | VFX | Shake / stop | Environment | Sound |
|---|---|---|---|---|---|---|---|---|
| Feudal | Q | Dash Slash | 150/80 | slash + dash lean | afterimages, slash line | .15 / 40 | slash line 6 s | kind sfx |
| Feudal | W | Counter Stance | 0 | idle + crouch | guard ring | - | - | stance |
| Feudal | E | Crimson Ribbon | 250/150 | slash + throw twist | ribbon projectile out-and-back | .1 / 30 | - | pull |
| Feudal | R | Thousand Petal Cut | 600/350 | slash x2.2 + 3-turn spin | petal storm, spin arcs, 6 afterimage passes | .35 / 70, punch | slash marks 9 s + petals 8 s | aoe |
| Mage | Q | Circuit Bolt | 300/200 | cast + lean | rune orb, travelling bolt | .08 | - | bolt |
| Mage | W | Rune Shield | 250/150 | cast + float | pillar on target | - | glyph under target 6 s | shield |
| Mage | E | Crystal Blink | 120/60 | idle + crouch | crystal pillar | .05 | glyph 6 s | blink |
| Mage | R | Overclock Storm | 900/600 | cast x0.9 + float | charge orb, 7 sky lightning strikes | .45 / 60, punch | scorched plaza 10 s + scorch per strike | storm |
| Engineer | Q | Fan Turret | 400/250 | slash + crouch | small box drops, fan swirl | .12 | crack 7 s | aoe |
| Engineer | W | Thermal Paste | 350/250 | slash + throw | goo splash | .06 | paste puddle 8 s | aoe |
| Engineer | E | Surge Protector | 250/150 | idle + lean | pillar | - | - | shield |
| Engineer | R | Server Rack Drop | 1100/800 | slash x0.8 + stomp | rack falls from sky during wind-up, shockwave, sparks | .7 / 90, punch | crack 10 s + crater r4 + debris | aoe |
| Ranger | Q | Fibre Arrow | 350/250 | shoot + recoil | travelling arrow + trail | .06 | - | arrow |
| Ranger | W | Ping Volley | 450/300 | shoot + lean | 8 arrow strikes | .15 | cracks 6 s | aoe |
| Ranger | E | Packet Hop | 120/0 | run + leap arc | dust puff | - | - | dash |
| Ranger | R | Gigabit Lance | 900/650 | shoot x0.7 + recoil | charge orb, full-length beam, projectile | .5 / 80, punch | burning line 9 s | lance |
| Brawler | Q | Cable Hook | 300/200 | box + throw | hook projectile out-and-back | .12 / 50 | - | pull |
| Brawler | W | Steel Panel Guard | 0 | idle + crouch | panel ring | .05 | - | stance |
| Brawler | E | PSU Slam | 650/450 | box + 3 m leap arc | shockwave, dust ring | .6 / 90 | cracks 8 s + crater + debris | aoe |
| Brawler | R | Overvolt Rampage | 500/300 | box x1.8 + stomp | volt aura, sparks, shockwave | .45 / 50, punch | scorch 8 s + yellow debris | aoe |
| Shadow | Q | Latency Strike | 120/60 | slash + dash | afterimages, glitch line | .1 / 40 | slash line 6 s | dash |
| Shadow | W | Dark Mode | 120/0 | idle + crouch | smoke puff | - | smoke 6 s | blink |
| Shadow | E | Glitch Shuriken | 250/150 | slash + throw | travelling shuriken | .05 | - | shot |
| Shadow | R | Blackout | 700/450 | slash x1.4 + spin | screen dims 3 s, smoke dome, glitch burst | .4 / 80, punch | smoke field 10 s + slashes | aoe |
| All | D | Awaken | 0 | cast + float | pillar, shockwave | .35 / 60 | glyph 8 s | awaken |

Every R adds a camera punch-in (zoom toward the target), so it reads clearly bigger than Q/W/E.

### Secret Super Ultimates (F, level 16)

Biggest moments: camera punch 7-10 units, full-screen white flash, shake 0.8-1.2, hit-stop 100-140 ms, environment marks 9-12 m.
When the server sends `super-unlock`, a full-screen banner shows the hero splash art (`/brand/splash/<hero>.png`), the name and "PRESS F".

| Hero | Super | ms | Action | Environment |
|---|---|---|---|---|
| Feudal | Thousand Sakura Requiem | 1200/500 | spin x2.4, petal storm, afterimage ring, flash | slash field r10 + petals r12 |
| Mage | Ctrl+Z Freeze | 450/450 | float, rune charge, flash; dome + ticking clock ring (android-fx.js `timestop`), shatter on `timestop-end` | glyph r4.5 |
| Engineer | Data Center Deploy | 1600/1000 | stomp, rack drop + 4 turret racks + glyph pads (temporary fortress) | cracks r9, crater r5, debris |
| Ranger | Orbital Uplink | 1000/400 | recoil, sky column beam, flash | burn + scorch scar, crater r4 |
| Brawler | Meltdown Titan | 900/500 | leap, volt aura, shockwave, flash | cracks r8, crater r4.5, debris |
| Shadow | Total Blackout | 900/400 | spin, screen dims 5 s, smoke dome | smoke r9 + slashes |

### Evolved forms (rank 4)

Server adds `evo: 1` to the wind-up when the slot is rank 4. The client runs the same action as a bigger version: shake x1.6,
+40 ms hit-stop, an extra shockwave + sparks beat, environment mark 1.4x radius and +2 s (a glyph if the skill had none), crater 1.3x.
Any fx whose kind contains `evolv` shows a short "SKILL EVOLVED: <name>" flash, a gold pillar and a ring on the hero.
Names and new functions: hero-mechanics agent (docs/HEROES.md).

## Basic attack chains (server `atk` fx idx, `comboIdx` in snapshot)

| Hero | Hits (last = finisher: hit-stop 50-70 ms, shake, ring, small mark) |
|---|---|
| Feudal | horizontal cut -> rising cut -> spin cut -> iai lunge |
| Brawler | jab -> hook -> leaping ground pound (crack mark) |
| Shadow | dagger slash -> backhand -> twin cross -> vanish-and-stab |
| Ranger | quick arrow -> double arrow -> backstep arrow -> charged piercing arrow |
| Mage | bolt -> triple split bolt -> rune burst (float) |
| Engineer | wrench swing + nail shot -> drone zap -> overcharge shot |

Ranged hits fire a projectile from the hand height with a release flash, travelling at the hero's `chain.projSpeed`,
with a trail and an impact burst.

## Projectile / beam check (release -> flight -> impact)

| Hero | Ability | Visible path |
|---|---|---|
| Feudal | E Crimson Ribbon (pull) | ✓ projectile out-and-back at ab.speed |
| Feudal | Q Dash Slash | ✓ afterimages + line along the dash |
| Mage | Q Circuit Bolt | ✓ projectile + trail, burst at the end |
| Mage | R Overclock Storm | ✓ lightning from the sky at each strike |
| Mage | basic | ✓ bolt projectiles |
| Engineer | R / F | ✓ rack falls from the sky to the impact point |
| Engineer | basic | ✓ nail / drone / overcharge projectiles |
| Ranger | Q Fibre Arrow | ✓ projectile + trail |
| Ranger | R Gigabit Lance | ✓ full-length beam + projectile + burning line |
| Ranger | W Ping Volley | ✓ arrows falling on the area |
| Ranger | basic | ✓ arrows |
| Brawler | Q Cable Hook (pull) | ✓ projectile out-and-back |
| Shadow | E Glitch Shuriken | ✓ projectile + trail |
| Shadow | Q Latency Strike | ✓ afterimages + glitch line |

A skillshot that hits nothing still flies its full length and bursts at max range. Projectiles spawn at a fixed hand height (1.5 m),
not at a bone; bone attach points from `vfx/recipes.js boneOf` can replace this.

## Proposed ability changes (for the hero-mechanics agent; no numbers changed here)

Same kind on two heroes makes them feel the same. Suggested trait-fitting replacements:
- **Shadow Q Latency Strike** (dash, same as Feudal Q): make it **Backstab Blink**: blink behind the target and strike (blink-behind assassin).
- **Brawler Q Cable Hook** (pull, same as Feudal E): make it **Haymaker Charge**: short rush that knocks the first enemy back (hot-blooded, no grappling).
- **Engineer E Surge Protector** (ally shield, same as Mage W): make it **Repair Drone**: a drone follows an ally, healing over time and then shielding.
- **Brawler W Steel Panel Guard** (stance, same as Feudal W): make it **Taunt Roar**: forces nearby enemies to attack her, with damage reduction.
- **Ranger E Packet Hop** (dash): make it a **backflip** away from the cursor, so it is a retreat, unlike Feudal and Shadow, who dash in.
- **Shadow W Dark Mode** (blink, same as Mage E): add a short invisibility after the blink (vanish), so the assassin hides while the scholar repositions.

## Animations

Tripo preset clips were added to all 6 heroes (see docs/ASSETS.md; 0 credits). `PRESET` in actions.js picks
a clip per skill (for example Shadow Q dive, E front_kick_02, W/R flip; Brawler E jump_down, Q box_02; Engineer Q dig, W pitch_baseball,
R chop, F lift_heavy; Ranger E flip, Q/R fire). `CHAIN_PRESET` picks a clip per basic-attack hit (Brawler box_01 -> box_02 -> front_kick_01;
Shadow slash -> front_kick_02 -> slash -> dive). Preset clips are time-scaled to fit the cast time. Feudal: Q chop, E pitch_baseball, R/F flip; Mage: Q fire, E dive, R jump, F cheer. Code-driven motion still layers on top (leap, spin, lean, dash, recoil, crouch, float, throw, stomp, cut-h, rise, iai, jab, hook,
pound, cross, blinkstab, backstep).

Projectiles (skills and ranged basic attacks) start at the RightHand/LeftHand bone (`boneOf` from vfx/recipes.js) and fly to waist height,
with a glow head and a tapered trail mesh.

Captures: real server (`KA_TEST_LVL=1 PORT=7391 node server/src/index.js` starts players at max level; test only) driven by
`D:\kachi-tmp\skillcap
eal.mjs <hero>` -> `D:\kachi-tmp\shots
eal-sheet-<hero>.png` (rows Q, W, E, R, F, basic chain; columns 120-1900 ms).
The client needs `?kadebug=1`, which exposes `window.__ka`.

## Evolved forms: server notes (hero-mechanics)
Server sends `skill-evolved` fx `{ id, slot, name }` when a Q/W/E reaches rank 4, and every cast fx of an evolved skill carries `evo: 1, evoName`.
Snapshot: `ranks`, `skillPts`, `evolved: { Q: 'Crimson Flash', ... }`.

| Hero | Q | W | E |
|---|---|---|---|
| Feudal | Crimson Flash: resets on hero kill (red afterimage trail) | Mirror Stance: riposte stuns 1s (mirror shards) | Crimson Binding: pierces, pulls the whole line (long ribbon) |
| Mage | Chain Circuit: bolt bounces to 3 targets (arcing lightning between hits) | Rune Aegis: shields all allies within 6 (rune dome) | Prism Blink: arrival burst r3 (prism shards) |
| Engineer | Twin Turret Array: 2 turrets side by side, slow | Superglue Paste: first tick roots 0.8s (bubbling glue) | Surge Restore: shield also heals 50% (green sparks) |
| Ranger | Piercing Fibre: pierces all (long light trail) | Ping Storm: 2s rain + slow (lingering arrow rain) | Packet Reroute: backflip refreshes Q (data streak) |
| Brawler | Grapple Line: range 13, drags the whole line (thicker cable) | Steel Fortress: 85% block, counter stuns 1s | Shockwave Slam: knock-up 0.6s on all hit (`knockup` status) |
| Shadow | Phantom Strike: resets on hero kill | Null Step: arrival strike r2.5 + 1s silence | Ricochet Glitch: bounces once, 2nd hit silences 1.5s |

## Statuses (unit.sts, shared engine server/src/sim/status.js)
New entries: `root`, `silence`, `knockup` (airborne up to 0.8s), `ccImmune` (Feudal W/R, Brawler R), `armorShred`, `evasion` (Ranger E), `invis` (Shadow W, 1.5s, breaks on attack), `hot` (Engineer E), `reflect` (Brawler W), `blind`, `crit`.
fx: `immune` (CC blocked), `cleanse` (Mage E), `miss`, `reset` (cooldown reset on kill), `combo` `{ name, step, by }`.

## Adopted from the proposals
- Shadow Q is now **Backstab Blink** (`kachi-shadow:backstab` fx with `target`): appears 1.2 behind the enemy nearest the cursor and strikes r2.2.
- Ranger E **Packet Hop** is now a backflip away from the cursor (`dash` fx, x2/z2 behind her), then 50% evasion 2s.
- Shadow W adds 1.5s invisibility (vanish).
- Not adopted yet (would break the Brawler/Engineer combo web): Haymaker Charge, Taunt Roar, Repair Drone. Engineer E got heal-over-time instead.

## Android awakening choreography (5 Dec)
| Phase | Time | Server | Client |
|---|---|---|---|
| Cast D | 0 | `awaken` fx {reveal 0.8, dur, scale}; invulnerable, state cast 0.8 s | AWAKEN recipe (float + pillar), shell sweeps feet->head, scale 1 -> 1.3, rig swaps to android GLB at 55% |
| Reveal end | 0.8 s | `aw-reveal` (knockback r3.5) | flash, shockwave, speed lines (hero colour), shake 0.6 |
| Active | every 1 s | `aw-pulse` | pulse ring r4 + core flash; status aura `awaken` (rune, flames, orbiting hex shards) |
| End | dur | `aw-end`, 3 s exhaust | shell sweeps down, swap back to base rig, shards fall, exhaust smoke |
