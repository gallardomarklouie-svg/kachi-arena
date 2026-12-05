# Kachi Arena: 10 new heroes (phase 1 design)

Data: `shared/src/heroes-new.js` (same shape as heroes.js, **not imported yet**; merge in phase 2). Stats below are level-1 totals incl. attributes.
Split: 3 STR (Firewall, Defrag, Cloud), 4 AGI (Kitsune, Overclocker, Rewind, RGB), 3 INT (Sysadmin, Clipboard, Dronemaster) -> 16 heroes = 5 / 6 / 5.
Supers (F) each use one PC-themed idea from STUDY-TRANSFORM-ULTIMATES once (time-stop stays with Mage). D = Android awakening with a per-hero twist, except Kitsune whose D is the Kachi <-> fox form-swap.
Voice delivery key as VOICE-LINES.md: Q/W/E **[SHORT]**, R **[STRONG]**, D/F **[EXAGGERATED]**, kill **[CHEER]**, death **[DOWN]**.
Engine work for phase 2: new kinds/flags listed at the top of heroes-new.js (formswap, heat, drones, phases, copyult, rewind, wall, defrag grid, clones, tether, summon, cone targetType for Q/E cones).

| Hero | Primary | Role | F super |
|---|---|---|---|
| Kachi Firewall | STR | tank / protector (frontline, peel, zone) | Firewall Wall |
| Kachi Defrag | STR | initiator / bruiser | Defrag |
| Kachi Cloud | STR | frontline support / sustain (STR support) | Cloud Sync |
| Kachi Kitsune | AGI | dual-form skirmisher (ranged poke <-> melee assassin) | Dual Monitor |
| Kachi Overclocker | AGI | melee hyper-carry (attack speed) | Overclock Gamble |
| Kachi Rewind | AGI | mobile dive assassin | Latency Rewind |
| Kachi RGB | AGI | ranged rhythm skirmisher / AoE carry | RGB Overdrive |
| Kachi Sysadmin | INT | lockdown caster (silence, stun, anti-carry) | Blue Screen of Doom |
| Kachi Clipboard | INT | utility caster / playmaker | Ctrl+C / Ctrl+V |
| Kachi Dronemaster | INT | summoner / pusher / vision control | Botnet Swarm |

## Kachi Firewall (STR primary)
The Hex Guardian. Calm, protective older-sister type; speaks in short security-guard lines. Role: tank / protector (frontline, peel, zone).

**Fighting style:** Shield-first: charges in to stop one target, covers a carry with Hex Barrier, plants Lockdown in the middle of a fight. Slow heavy swings.

Network-security knight with a hex-barrier tower shield. Blocks lanes, protects carries, punishes divers.

HP 790, MP 270 (+1.3/s), armor 6, MR 20%, speed 7, range 2.1, attack 55, BAT 1.15s, attack point 350 ms / backswing 300 ms. Chain: 3 hits, finisher +60% knockback 1.2.
Attributes STR 24 +2.9 / AGI 15 +1.4 / INT 16 +1.5.

| Key | Skill | Target | Type | MP / CD | Dmg (+/lvl) | Effect | Status | Evolved (rank 4) | Cast/impact ms |
|---|---|---|---|---|---|---|---|---|---|
| Q | Port Block | line | physical | 55 / 10s | 90 +11 | Shield-charge in a line; the first enemy hero is stopped and stunned 0.6s. | - | **Port Slam**: Charge stuns every enemy hero in the line. | 200 / 100 |
| W | Hex Barrier | ally-or-self | - | 65 / 14s | - | Throw a hex barrier onto an ally (or self); it absorbs damage. Taunts the next attacker of that ally to her for 1s. | - | **Hex Mesh**: Barrier also shields allies within 5 of the target. | 250 / 150 |
| E | Packet Inspection | cone | magic | 50 / 9s | 80 +10 | Scan a cone in front: damage and 30% slow; revealed for 3s. | reveals 3s | **Deep Inspection**: Scan roots the first enemy hero for 0.8s. | 350 / 200 |
| R | Lockdown Protocol | aoe-self | magic | 150 / 75s | 40 +6 | Plant the shield: a hex dome (5.5) for 3s. Enemies inside are taunted to her every 1s; allies inside take 20% less damage. | unstoppable while planted | - | 700 / 400 |
| D | **Android Aegis** | self | - | 150 / 110s | - | Android Kachi with a plasma tower-shield: every 4th hit is a shield bash (stun 0.5s, splash), Hex Barrier covers nearby allies. | - | - | reveal 800 |
| F | **Firewall Wall** (secret, lvl 18) | line | magic | 260 / 165s | 90 | Draws a 12-unit burning wall for 7s: enemies crossing take 90 magic and are slowed 50%; ally projectiles through it deal +25%. | - | - | 1100 / 600 |

**Passive, Packet Filter:** Damage from enemies in front of her shield (90-degree arc) is reduced by 18%.

**Combos:**
- **SHIELD SCAN** (E): Q charge stun, then E scan: +40%
- **LOCKDOWN** (R): R ticks on slowed enemies: +25%
- **TEAM COMBO**: any skill on an enemy stunned while a teammate is near (+15%)

**Voice lines:**
- Q/W/E [SHORT]: "Blocked!" / "Protected ka." / "Scanning..."
- R [STRONG]: "Lockdown Protocol!"
- D [EXAGGERATED]: "AEGIS ONLINE, WALANG MAKAKALUSOOOT!!"
- F [EXAGGERATED]: "FIREWALL... WAAAAALL!!"
- Kill [CHEER]: "Access denied, bossing." / Death [DOWN]: "Na-breach ako..."

## Kachi Defrag (STR primary)
The Platter Crusher. Big-hearted, loud-laughing, a bit clumsy; loves "tidying up" the enemy team. Role: initiator / bruiser.

**Fighting style:** Spin up, magnet-pull a group with Seek Pull, then leap with Head Crash; Fragmented stacks reward staying in the brawl.

Big-hearted hammer heavy with a spinning hard-drive hammer. Groups enemies up and slams them.

HP 800, MP 260 (+1.2/s), armor 4.5, MR 15%, speed 6.9, range 2.3, attack 62, BAT 1.25s, attack point 420 ms / backswing 330 ms. Chain: 3 hits, finisher +70% knockback 2.
Attributes STR 25 +3 / AGI 14 +1.3 / INT 14 +1.3.

| Key | Skill | Target | Type | MP / CD | Dmg (+/lvl) | Effect | Status | Evolved (rank 4) | Cast/impact ms |
|---|---|---|---|---|---|---|---|---|---|
| Q | Sector Swing | cone | physical | 45 / 7s | 100 +13 | Wide hammer swing in a cone; applies 2 Fragmented stacks. | - | **Full Sector Sweep**: Swing becomes a full 360 spin. | 450 / 300 |
| W | Disk Spin-Up | self | - | 60 / 15s | - | The hammer spins up: +30% move speed and +25% attack speed for 4s; the next hit slows 40%. | +30% MS, +25% AS | **RAID Spin**: Spin-up lasts 6s and every 3rd hit slows. | 0 / 0 |
| E | Seek Pull | aoe-point | magic | 70 / 13s | 60 +8 | Magnetise a point: enemies within 3 are dragged to its centre. | - | **Magnet Seek**: Pulled enemies are stunned 0.5s. | 400 / 300 |
| R | Head Crash | aoe-point | physical | 160 / 70s | 260 +30 | Leap and crash the hammer down: damage and 1.2s stun; +12% per Fragmented stack. | -3 armor for 4s | - | 900 / 650 |
| D | **Android Defragmenter** | self | - | 150 / 110s | - | Android Kachi with a piston drive-hammer: every 3rd hit is a slowing quake, wider Seek Pull. | - | - | reveal 800 |
| F | **Defrag** (secret, lvl 18) | aoe-point | physical | 260 / 165s | 340 | Pulls every enemy within 7 into a tight grid (0.8s), then slams it: 340 damage and a 1s stun. | - | - | 1400 / 800 |

**Passive, Fragmented:** Her hits fragment an enemy (max 4 stacks, 4s): each stack makes them take +4% damage from her skills.

**Combos:**
- **FULL DEFRAG** (R): E pull, then R crash: +40%
- **SPUN SWING** (Q): W spin-up, then Q: +30%
- **TEAM COMBO**: any skill on an enemy stunned while a teammate is near (+15%)

**Voice lines:**
- Q/W/E [SHORT]: "Ayusin natin!" / "Spin up!" / "Lapit kayo!"
- R [STRONG]: "Head Crash!"
- D [EXAGGERATED]: "MAX RPM, LINISIN ANG LAHAAAAT!!"
- F [EXAGGERATED]: "DEEEEE-FRAAAAAG!!"
- Kill [CHEER]: "Organized na, bossing." / Death [DOWN]: "Bad sector..."

## Kachi Cloud (STR primary)
The Uplink Medic. Sunny and caring, always checking on the team. Role: frontline support / sustain (STR support).

**Fighting style:** Stays close: tethers allies to heal or enemies to drain, Sync Dash to whoever is in trouble, Server Mirror the carry.

Cheerful field-medic with a cloud-server backpack and a tether-cable. Front-line support who links the team.

HP 760, MP 300 (+1.8/s), armor 4.5, MR 20%, speed 7.2, range 2.2, attack 50, BAT 1.2s, attack point 330 ms / backswing 270 ms. Chain: 3 hits, finisher +60% slow 20%.
Attributes STR 22 +2.6 / AGI 14 +1.3 / INT 19 +2.

| Key | Skill | Target | Type | MP / CD | Dmg (+/lvl) | Effect | Status | Evolved (rank 4) | Cast/impact ms |
|---|---|---|---|---|---|---|---|---|---|
| Q | Upload Link | unit-any | magic | 55 / 9s | 80 +10 | Tether a unit for 3s. Ally: heals 25 HP/s. Enemy: damage over time and 20% slow; breaks beyond 11 range. | - | **Multi-Upload**: Link forks to a second unit. | 250 / 150 |
| W | Data Burst | aoe-self | magic | 60 / 11s | 85 +11 | Burst of data around her: damages enemies, heals allies for 60% of it. | allies +8 HP/s for 3s | **Data Fountain**: Heals allies for 80% of damage dealt. | 350 / 200 |
| E | Sync Dash | unit-ally | - | 50 / 12s | - | Dash to an ally; both gain +20% move speed for 2s. | cleanses the ally | **Sync Shield**: Both she and the ally get a 120 shield. | 120 / 60 |
| R | Server Mirror | unit-ally | - | 160 / 80s | - | Mirror an ally to the cloud: a big shield for 5s; if it breaks, the ally is healed for 30% of the shield. | - | - | 500 / 300 |
| D | **Android Datacenter Medic** | self | - | 150 / 110s | - | Android Kachi with twin uplink cables: keeps 2 extra healing tethers on nearby allies, Upload Link forks. | - | - | reveal 800 |
| F | **Cloud Sync** (secret, lvl 18) | self | magic | 250 / 160s | - | Links her and up to 3 allies within 14: damage taken is shared evenly and every heal is copied to all of them for 6s. | - | - | 900 / 500 |

**Passive, Auto-Backup:** Allied heroes within 6 units regenerate +2.5 HP/s; doubled for allies below 30% HP.

**Combos:**
- **LINKED BURST** (W): Q tether an enemy, then W: +35%
- **HOT SWAP** (R): E dash to an ally, then R on them: +30% shield
- **TEAM COMBO**: any skill on an enemy stunned while a teammate is near (+15%)

**Voice lines:**
- Q/W/E [SHORT]: "Uploading!" / "Data burst!" / "Papunta na ako!"
- R [STRONG]: "Server Mirror!"
- D [EXAGGERATED]: "DATACENTER MEDIC, FULL BANDWIDTH NA!!"
- F [EXAGGERATED]: "CLOUD... SYYYYNC!!"
- Kill [CHEER]: "Backed up na kita, bossing." / Death [DOWN]: "Connection lost..."

## Kachi Kitsune (AGI primary)
The Shrine Fox. Playful, teasing trickster with a shrine-maiden calm side. Role: dual-form skirmisher (ranged poke <-> melee assassin).

**Fighting style:** Swap-weaving: Charm Tag from range, swap (D, 5s cd) into the fox, free Pounce on the tagged target, Fang Rend, swap back while fox skills recharge. Every swap empowers the next hit.

Shrine-maiden techie who swaps between Kachi (charm-tag skirmisher) and a circuit-fur fox (pouncing assassin).

HP 690, MP 290 (+1.6/s), armor 3.5, MR 20%, speed 7.6, range 6, attack 52, BAT 1.05s, attack point 280 ms / backswing 220 ms. Chain: 4 hits, finisher +60% slow 20%.
Attributes STR 17 +1.7 / AGI 23 +2.7 / INT 18 +1.8.

| Key | Skill | Target | Type | MP / CD | Dmg (+/lvl) | Effect | Status | Evolved (rank 4) | Cast/impact ms |
|---|---|---|---|---|---|---|---|---|---|
| Q | Charm Tag | line | magic | 40 / 6s | 95 +11 | Throw a circuit charm tag; the first enemy hit is marked 4s (fox Pounce on a marked target is free). | - | **Twin Charm**: Throws two charm tags in a narrow fan. | 250 / 150 |
| W | Shrine Ward | aoe-point | magic | 55 / 12s | 60 +8 | Plant a ward circle that slows and burns enemies for 3s. | - | **Shrine Seal**: Ward roots enemies on its first tick. | 300 / 200 |
| E | Leaf Step | aoe-point | - | 50 / 11s | - | Short blink in a swirl of leaves; leaves a decoy that lasts 1.5s. | invisible 0.5s while the decoy lives | **Leaf Trick**: Leaf Step refreshes Charm Tag. | 100 / 50 |
| R | Nine-Tail Cache | aoe-self | magic | 150 / 70s | 45 +6 | Nine foxfire tails orbit her for 4.5s, hitting enemies they pass; usable in both forms. | - | - | 500 / 300 |
| D | **Kitsune Form** | self | - | 0 / 5s | - | Swap between human Kachi (ranged charm tags) and the fox (melee pounce assassin). 5s swap cooldown; each skill keeps its own cooldown so you weave sets. | - | - | swap 300 ms |
| F | **Dual Monitor** (secret, lvl 18) | self | magic | 240 / 160s | - | Splits into two Kachis (one in each form) for 6s; both cast skills at 60% damage; the real one is revealed when hit. | - | - | 800 / 400 |

**Fox form skills (Q/W/E while in fox form; cooldowns tracked separately from the human set):**

| Key | Skill | Target | Type | MP / CD | Dmg | Effect | Evolved |
|---|---|---|---|---|---|---|---|
| fox Q | Foxfire Pounce | unit-enemy | magic | 40 / 7s | 105 +13 | Pounce on an enemy. Free and +30% on a Charm-Tagged target.  | **Foxfire Frenzy**: Pounce resets on a hero kill. |
| fox W | Mirage Tails | self | - | 50 / 13s | - | Tails split into illusions: 40% evasion for 2s and a burst of speed. (40% evasion 2s) | - |
| fox E | Fang Rend | cone | physical | 45 / 8s | 90 +12 | Claw swipe in a short cone; heals 20% of damage.  | - |

**Passive, Foxfire Weave:** The first attack or skill hit within 3s after a form swap deals +50% magic damage.

**Combos:**
- **TAG POUNCE** (foxQ): Q tag, swap, fox Q pounce: free and +30%
- **SEALED** (W): W ward on slowed enemies: +25%
- **NINE-TAIL WEAVE** (R): Swap form, then R within 2s: +30%
- **TEAM COMBO**: any skill on an enemy stunned while a teammate is near (+15%)

**Voice lines:**
- Q/W/E [SHORT]: "Tag!" / "Bantay ka." / "Hehe, dito!"
- R [STRONG]: "Nine-Tail Cache!"
- D [EXAGGERATED]: "Kitsune mode~! / Balik tao!"
- F [EXAGGERATED]: "DUAL MONITOOOOR, DOBLE AKOOO!!"
- Kill [CHEER]: "Naloko ka, bossing~" / Death [DOWN]: "Ay... nahuli ang buntot..."

## Kachi Overclocker (AGI primary)
The Redline. Reckless, hyper, talks fast; lives at 100% usage. Role: melee hyper-carry (attack speed).

**Fighting style:** Builds Heat by hitting; Vent dumps it as a burst; Liquid Nitrogen lets her ride max Heat safely. Fragile when overheated.

Reckless speed-demon with twin heat-sink tonfas. Builds heat to hit faster; vents it as explosions.

HP 700, MP 260 (+1.3/s), armor 4, MR 15%, speed 7.7, range 2, attack 50, BAT 0.95s, attack point 220 ms / backswing 180 ms. Chain: 5 hits, finisher +50% knockback 0.8.
Attributes STR 19 +2.1 / AGI 23 +3 / INT 14 +1.1.

| Key | Skill | Target | Type | MP / CD | Dmg (+/lvl) | Effect | Status | Evolved (rank 4) | Cast/impact ms |
|---|---|---|---|---|---|---|---|---|---|
| Q | Turbo Jab | line | physical | 40 / 6s | 85 +11 | Dash-jab through a line; +20 Heat. | 12% spell vamp | **Turbo Combo**: Turbo Jab resets on a kill. | 120 / 60 |
| W | Vent | aoe-self | magic | 50 / 10s | 50 +6 | Dump all Heat as a burst: +1.5 damage per Heat. Resets Heat to 0. | - | **Thermal Runaway**: Vent at 60+ Heat stuns 0.5s. | 300 / 150 |
| E | Thermal Paste Slide | line | - | 45 / 11s | - | Slide along a line leaving a slick trail that slows enemies. | - | **Coolant Trail**: Trail slows harder and longer. | 100 / 50 |
| R | Liquid Nitrogen | self | - | 120 / 60s | - | For 6s Heat never burns her and is locked at max; her hits splash 40% around the target. | CC immune 6s | - | 400 / 200 |
| D | **Android Overclock** | self | - | 150 / 110s | - | Android Kachi with turbine tonfas: every 5th hit becomes a 3-hit flurry, bigger Vent. | - | - | reveal 800 |
| F | **Overclock Gamble** (secret, lvl 18) | self | magic | 220 / 150s | 60 | +60% attack speed for 8s but she takes 3% max HP/s heat; recast to vent early: AoE explosion of 60 + all heat damage taken. | - | - | 600 / 300 |

**Passive, Thermal Throttle:** Each hit adds 8 Heat (max 100, -10/s out of combat). +0.4% attack speed per Heat; at 100 Heat she burns 1% max HP/s.

**Combos:**
- **REDLINE VENT** (W): Q jab, then W vent within 2s: +35%
- **SLIP JAB** (Q): Q on an enemy slowed by E trail: +30%
- **TEAM COMBO**: any skill on an enemy stunned while a teammate is near (+15%)

**Voice lines:**
- Q/W/E [SHORT]: "Turbo!" / "Vent!" / "Slide!"
- R [STRONG]: "Liquid Nitrogen!"
- D [EXAGGERATED]: "VOLTAGE MAX, WALANG LIMIT!!!"
- F [EXAGGERATED]: "OVERCLOCK... GAAAAAMBLE!!"
- Kill [CHEER]: "Benchmark: panalo." / Death [DOWN]: "Thermal shutdown..."

## Kachi Rewind (AGI primary)
The Speedrunner. Cocky streamer who talks to "chat"; never panics. Role: mobile dive assassin.

**Fighting style:** Save State before diving, Grind Rail in, Cable Lash, Speedrun the target, snap back to the save. Momentum passive rewards always moving.

Cocky streamer-skater on hover inline skates with a fibre-cable whip. Dives, rewinds out, does it again.

HP 680, MP 270 (+1.5/s), armor 3.5, MR 15%, speed 8, range 3, attack 54, BAT 1s, attack point 260 ms / backswing 220 ms. Chain: 4 hits, finisher +60% slow 25%.
Attributes STR 17 +1.8 / AGI 25 +2.9 / INT 15 +1.4.

| Key | Skill | Target | Type | MP / CD | Dmg (+/lvl) | Effect | Status | Evolved (rank 4) | Cast/impact ms |
|---|---|---|---|---|---|---|---|---|---|
| Q | Cable Lash | line | physical | 40 / 5s | 90 +12 | Whip-crack in a line; hits every enemy in it. | - | **Double Lash**: Lash cracks twice. | 250 / 150 |
| W | Save State | self | - | 55 / 14s | - | Drop a save point; recast within 3s to snap back to it, cleansing slows. | snapback cleanses slows | **Quick Save**: Snapping back heals 50% of the HP lost since the save. | 0 / 0 |
| E | Grind Rail | line | physical | 45 / 10s | 60 +8 | Skate along a light rail, knocking enemies aside. | - | **Rail Loop**: Grind Rail refreshes Cable Lash. | 120 / 60 |
| R | Speedrun | unit-enemy | physical | 140 / 65s | 70 +9 | Skate-dash through the target 5 times in 1.8s (other enemies near take 50%). | unstoppable during Speedrun | - | 300 / 150 |
| D | **Android Speedrunner** | self | - | 150 / 110s | - | Android Kachi on mag-lev skates: every 3rd hit leaves an afterimage that repeats it, longer Save State. | - | - | reveal 800 |
| F | **Latency Rewind** (secret, lvl 18) | self | true | 200 / 140s | 150 | Marks herself; after 4s (or on recast) she rewinds to the mark with the HP and mana she had then, dealing 150 true damage where she lands. | - | - | 500 / 200 |

**Passive, Frame Skip:** Her next attack deals +1.2% damage per unit she moved in the last 2s (max +30%).

**Combos:**
- **RAIL LASH** (Q): E grind, then Q lash: +40%
- **ANY% RUN** (R): R on an enemy hit by her Q/E in 4s: +30%
- **TEAM COMBO**: any skill on an enemy stunned while a teammate is near (+15%)

**Voice lines:**
- Q/W/E [SHORT]: "Lash!" / "Save!" / "Grind!"
- R [STRONG]: "Speedrun!"
- D [EXAGGERATED]: "ANY PERCENT, WORLD RECORD PACE!!"
- F [EXAGGERATED]: "LATENCY... REWIIIIIND!!"
- Kill [CHEER]: "GG, chat. Clip that." / Death [DOWN]: "Lag... lag talaga..."

## Kachi RGB (AGI primary)
The Idol. Bubbly stage performer who treats fights like a concert. Role: ranged rhythm skirmisher / AoE carry.

**Fighting style:** Hit on the beat (every 3rd), Stage Dive for a double Ring Throw, Spotlight to stun, Encore to shred grouped enemies.

Stage-idol dancer with twin light-chakram rings that cycle colours. Rhythm fighter who changes stance mid-fight.

HP 670, MP 290 (+1.7/s), armor 3, MR 20%, speed 7.5, range 7.5, attack 50, BAT 1.1s, attack point 300 ms / backswing 240 ms. Chain: 4 hits, finisher +60% slow 25%.
Attributes STR 16 +1.6 / AGI 22 +2.6 / INT 18 +1.9.

| Key | Skill | Target | Type | MP / CD | Dmg (+/lvl) | Effect | Status | Evolved (rank 4) | Cast/impact ms |
|---|---|---|---|---|---|---|---|---|---|
| Q | Ring Throw | line | physical | 40 / 6s | 90 +11 | Throw a chakram that flies out and returns, hitting enemies both ways. | -2 armor 3s | **Prism Rings**: Ring bounces to 2 more enemies. | 300 / 200 |
| W | Spotlight | aoe-point | magic | 60 / 12s | 70 +9 | A spotlight lands after 0.6s; enemies inside are dazzled (stun 0.8s). | - | **Stage Lights**: Three spotlights in a row. | 400 / 600 |
| E | Stage Dive | line | - | 50 / 10s | 55 +7 | Cartwheel dash; the next Ring Throw within 2s throws two rings. | 40% evasion 1.5s | **Crowd Surf**: Landing bursts magic damage. | 150 / 80 |
| R | Encore | aoe-self | magic | 150 / 70s | 50 +7 | Dance routine: rings orbit wide for 2.5s, hitting and slowing everything; she can move at half speed. | - | - | 500 / 300 |
| D | **Android Idol** | self | - | 150 / 110s | - | Android Kachi with holo light-chakrams: basics bounce to a second enemy, bigger Ring Throw. | - | - | reveal 800 |
| F | **RGB Overdrive** (secret, lvl 18) | self | magic | 230 / 150s | - | 10s of cycling phases every 1.5s: Red +35% damage, Blue +12 armor, Cyan heals allies within 6 for 40/s. Recast to lock the current phase. | - | - | 800 / 400 |

**Passive, On Beat:** Every 3rd hit lands on the beat: +35% damage and the next skill costs 20% less mana.

**Combos:**
- **DOUBLE RING** (Q): E dive, then Q: two rings, +30%
- **SPOTLIGHT ENCORE** (R): R on spotlight-stunned enemies: +40%
- **TEAM COMBO**: any skill on an enemy stunned while a teammate is near (+15%)

**Voice lines:**
- Q/W/E [SHORT]: "Ring!" / "Spotlight!" / "Dive!"
- R [STRONG]: "Encore!"
- D [EXAGGERATED]: "IDOL MODE, FULL BRIGHTNESS!!"
- F [EXAGGERATED]: "RGB... OVERDRIIIIIVE!!"
- Kill [CHEER]: "Salamat sa panonood~" / Death [DOWN]: "Show's over..."

## Kachi Sysadmin (INT primary)
The Root User. Strict, dry, by-the-book; disapproves of everything. Role: lockdown caster (silence, stun, anti-carry).

**Fighting style:** Permission Denied silences a key target, Ping Flood punishes (Admin Rights +20%), Forced Restart catches a group. Blue Screen wins team fights.

Strict, no-nonsense system admin with a keycap command-rod. Locks down enemies with permissions and crashes.

HP 640, MP 340 (+2.4/s), armor 3, MR 30%, speed 7.1, range 9, attack 44, BAT 1.25s, attack point 360 ms / backswing 300 ms. Chain: 3 hits, finisher +60% slow 25%.
Attributes STR 16 +1.6 / AGI 14 +1.2 / INT 25 +3.

| Key | Skill | Target | Type | MP / CD | Dmg (+/lvl) | Effect | Status | Evolved (rank 4) | Cast/impact ms |
|---|---|---|---|---|---|---|---|---|---|
| Q | Ping Flood | line | magic | 45 / 6s | 100 +11 | A stream of packets in a line; hits the first enemy and burns 20 mana. | burns 20 mana | **DDoS**: Packets pierce every enemy in the line. | 300 / 200 |
| W | Permission Denied | unit-enemy | magic | 70 / 13s | 60 +8 | Revoke an enemy's rights: silence 2s. | - | **Account Locked**: Silence lasts 3s and also disarms 1s. | 250 / 150 |
| E | Patch Deploy | ally-or-self | - | 60 / 12s | - | Patch an ally: shield and removes one slow/silence. | removes one slow/silence | **Hotfix**: Patch also shields allies within 5. | 250 / 150 |
| R | Forced Restart | aoe-point | magic | 180 / 75s | 240 +28 | A 1s countdown ring, then everything inside is restarted: damage and 1.5s stun. | - | - | 800 / 1000 |
| D | **Android Root Access** | self | - | 150 / 110s | - | Android Kachi with a holo command-rod: every 4th basic silences 0.8s, Permission Denied becomes an area silence. | - | - | reveal 800 |
| F | **Blue Screen of Doom** (secret, lvl 18) | aoe-point | magic | 280 / 170s | 320 | The area crashes: enemies inside are silenced and their HUD glitches for 2s, then the reboot burst deals 320 magic damage. | - | - | 1300 / 900 |

**Passive, Admin Rights:** Enemies that are silenced or stunned take +20% magic damage from her.

**Combos:**
- **LOCKED PING** (Q): W silence, then Q: +35%
- **HARD REBOOT** (R): W silence, then R: +30%
- **TEAM COMBO**: any skill on an enemy stunned while a teammate is near (+15%)

**Voice lines:**
- Q/W/E [SHORT]: "Ping." / "Denied." / "Patched."
- R [STRONG]: "Forced restart!"
- D [EXAGGERATED]: "ROOT ACCESS GRANTED, SUDO LAHAT!!"
- F [EXAGGERATED]: "BLUE SCREEEEEN... OF DOOOOM!!"
- Kill [CHEER]: "Ticket closed." / Death [DOWN]: "Kernel panic..."

## Kachi Clipboard (INT primary)
The Prankster Artist. Mischievous, giggly, creative; rearranges the fight like a canvas. Role: utility caster / playmaker.

**Fighting style:** Cut and Paste a target into her team, Sketch Bolt follow-up, Undo Shape a burst on an ally, Layer Swap to save or pick. Ctrl+C/V steals the enemy ultimate.

Mischievous prankster artist with a holo-tablet and giant stylus. Copies, pastes and rearranges the fight.

HP 630, MP 330 (+2.3/s), armor 3, MR 25%, speed 7.2, range 8.5, attack 43, BAT 1.25s, attack point 340 ms / backswing 290 ms. Chain: 3 hits, finisher +60% slow 20%.
Attributes STR 16 +1.5 / AGI 16 +1.5 / INT 24 +2.8.

| Key | Skill | Target | Type | MP / CD | Dmg (+/lvl) | Effect | Status | Evolved (rank 4) | Cast/impact ms |
|---|---|---|---|---|---|---|---|---|---|
| Q | Sketch Bolt | line | magic | 45 / 5.5s | 100 +11 | Draw a stylus stroke that flies in a line; hits the first enemy. | - | **Brush Storm**: Stroke bounces to 2 more enemies. | 300 / 200 |
| W | Cut and Paste | unit-enemy | magic | 75 / 15s | 70 +9 | Cut an enemy out of place and paste them 4 units toward her. | - | **Cut and Drop**: Pasted enemy is stunned 1s. | 400 / 250 |
| E | Undo Shape | ally-or-self | - | 60 / 13s | - | Restore an ally (or self) by 60% of the damage they took in the last 2s. | removes stuns too | **Version History**: Restores 90% of recent damage. | 250 / 150 |
| R | Layer Swap | unit-any | magic | 150 / 60s | 150 +18 | Swap places with any hero; enemies near both spots take damage. | swap breaks channels | - | 600 / 400 |
| D | **Android Artist** | self | - | 150 / 110s | - | Android Kachi with a holo drawing-tablet: basics leave ink that chains to 2 enemies, double Sketch Bolt. | - | - | reveal 800 |
| F | **Ctrl+C / Ctrl+V** (secret, lvl 18) | self | magic | 230 / 150s | - | Copies the last R or F cast by an enemy hero within 18; for 15s she can paste it once at 70% power. | - | - | 700 / 300 |

**Passive, Clipboard History:** 20% chance that her Q or W is pasted again 0.5s later for 40% damage.

**Combos:**
- **PASTE SHOT** (Q): W paste, then Q: +40%
- **LAYER BURST** (R): R swap onto an enemy hit by her Q/W in 4s: +30%
- **TEAM COMBO**: any skill on an enemy stunned while a teammate is near (+15%)

**Voice lines:**
- Q/W/E [SHORT]: "Sketch!" / "Cut... paste!" / "Undo!"
- R [STRONG]: "Layer swap!"
- D [EXAGGERATED]: "MASTERPIECE MODE, ON!!"
- F [EXAGGERATED]: "CONTROL C... CONTROL VEEEEE!!"
- Kill [CHEER]: "Erased, bossing." / Death [DOWN]: "Unsaved work..."

## Kachi Dronemaster (INT primary)
The Commander. Proud, bossy little general who names every drone. Role: summoner / pusher / vision control.

**Fighting style:** Wingmates add damage to every attack; Recon Drone spots, Drone Strike dives, Carpet Bomb lines up the push. Botnet Swarm snowballs on kills.

Proud little commander with a drone-controller gauntlet and three mini drone-Kachis. Summoner and pusher.

HP 650, MP 330 (+2.2/s), armor 3, MR 25%, speed 7.1, range 8, attack 42, BAT 1.3s, attack point 360 ms / backswing 300 ms. Chain: 3 hits, finisher +60% slow 20%.
Attributes STR 17 +1.8 / AGI 15 +1.3 / INT 23 +2.7.

| Key | Skill | Target | Type | MP / CD | Dmg (+/lvl) | Effect | Status | Evolved (rank 4) | Cast/impact ms |
|---|---|---|---|---|---|---|---|---|---|
| Q | Drone Strike | unit-enemy | magic | 45 / 6s | 95 +11 | Send a drone to dive an enemy, exploding on impact. | - | **Drone Barrage**: Three drones dive. | 300 / 200 |
| W | Recon Drone | aoe-point | - | 50 / 16s | - | Park a scout drone that gives vision (radius 8) for 8s and reveals invisible enemies. | reveals invisible 8s | **Sentry Drone**: Scout drone also shoots enemies in vision. | 350 / 250 |
| E | Shield Swarm | ally-or-self | - | 60 / 13s | - | Drones circle an ally forming a shield; when it ends they zap nearby enemies. | - | **Repair Swarm**: Also heals for half the shield. | 250 / 150 |
| R | Carpet Bomb | line | magic | 170 / 70s | 220 +25 | Drone squadron bombs a long line after 0.8s. | -2 armor for 4s | - | 700 / 800 |
| D | **Android Command Core** | self | - | 150 / 110s | - | Android Kachi with a drone-carrier pack: 4 Wingmates instead of 2, Drone Strike splits. | - | - | reveal 800 |
| F | **Botnet Swarm** (secret, lvl 18) | self | magic | 280 / 170s | 45 | Launches 6 mini drone-Kachis for 8s that dive the lowest-HP enemy in 16; each kill spawns another drone. | - | - | 1200 / 700 |

**Passive, Wingmates:** 2 mini drones orbit her and shoot whatever she attacks for 10 (+1.5/level) magic damage.

**Combos:**
- **SPOTTED** (Q): Q on an enemy revealed by W drone: +25%
- **TARGET LOCK** (R): Q dive, then R carpet bomb: +35%
- **TEAM COMBO**: any skill on an enemy stunned while a teammate is near (+15%)

**Voice lines:**
- Q/W/E [SHORT]: "Strike!" / "Recon up." / "Shields, team!"
- R [STRONG]: "Carpet bomb!"
- D [EXAGGERATED]: "COMMAND CORE, ALL UNITS, LAUNCH!!"
- F [EXAGGERATED]: "BOTNET... SWAAAAARM!!"
- Kill [CHEER]: "Target down. Good job, squad." / Death [DOWN]: "Signal lost..."

## Art (phase 1, Astra)
Per hero: `client/public/brand/splash/<short>.png` (cut-out) + `<short>-mask.png`, `client/public/brand/thumbs/<short>.webp`, `client/public/brand/skills/<id>/{Q,W,E,R,D,F,Q_evo,W_evo,E_evo}.webp`. Sources and turnarounds: `D:\kachi-tmp\newheroes\<id>\` (Kitsune also has fox-turnaround.png for the fox model).
