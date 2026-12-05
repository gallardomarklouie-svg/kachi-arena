# Creeps, zones and bosses

Data: `shared/src/creeps.js` (CREEPS, CAMPS, ZONES, EVOLVE_CHAIN, scaling constants).
Logic: `server/src/sim/creeps.js` (spawn, scaling, abilities, auras, rewards, evolution, milestone), plus small hooks in `server/src/sim/game.js` (kill payout, damage buff, `teleport()`, snapshot `stage`/`stack`/`title`).

## Zone map: FoC-like layout (owner 5 Dec; our streets, art and props, FoC's zone structure only)

Read the map with base A at 9 o'clock and base B at 3 o'clock (the A-B diagonal is horizontal). The NW corner is 12 o'clock and the SE corner is 6 o'clock. Coordinates 0..120; bases A (10,10) and B (110,110). 28 camps, 77 creeps.

```
z=120 +-------------------------------------------------------------+
      | BOSS/Titan(14,106)      GOLD 1 o'clock (B side)  t1-b1(90,106)
      |  KERNEL VAULT (12)   mini-b(46,104) t3b-b(62,112)     [B]   |
      | ab-edge-a2(6,86) vault-guard(28,92)  ab-gold-b(76,100)       |
      |  trader(34,86)  legend-n(40,80)                 t1-b2(106,90)|
      | t3x-a(16,76)            t2-b1(60,75)       ab-safe-b(94,94)  |
      | EXP 11 o'clock  t2-a2(45,60) DUEL(60,60) t2-b2(75,60)       |
      | t3f-a(6,62)  (A side)   t2-a1(60,45)    t3x-b(104,44)        |
      | ab-edge-a1(4,44)        legend-s(80,40)  t3f-b(114,58)       |
      | t1-a2(14,30)   ab-safe-a(26,26)          EXP 5 o'clock (B)   |
      |  [A]       ab-gold-a(44,20) mini-a(74,16)  top-2(92,28)      |
      |   t1-a1(30,14)   t3b-a(58,8)  GOLD 7 (A)  top-1(106,14)      |
      |                                            BOSS ARENA (6)    |
z=0   +-------------------------------------------------------------+
     x=0                                                        x=120
```

- **Core Spring (centre):** four 4-creep camps ring the centre plaza; they level up 3x (5/10/15 min). Medium gold, low EXP. The plaza itself is the duel arena (FoC's select zone).
- **Debug Wastes (11 o'clock A side, 5 o'clock B side):** high EXP, low gold. A sentinel pack, an EXP pack and 2 Rootkit Behemoths each.
- **Server Vaults (7 o'clock A side, 1 o'clock B side):** high gold. A brute pack, a BIOS Wraith mini-boss pack and a Spyware Stalker each.
- **Kernel Vault (12 o'clock, NW corner):** the final boss, Blue Screen Titan, at the deepest point behind a guard pack. Equally far from both bases.
- **Boss Arena (6 o'clock, SE corner):** the 2 evolving bosses. Equally far from both bases.
- **Safe zones** beside each base: 2 four-creep camps + Adware Overlord.
- **Bosses spread around:** 13 camp bosses (per side: Adware Overlord, 2 Rootkit Behemoths, BIOS Wraith, Spyware Stalker; plus the Titan and 2 evolving bosses) plus the Legends of IT at legend-n / legend-s (anti-diagonal).
- **Teleport pads:** 5 per base (EXP, Gold, Core Spring, Kernel Vault, Boss Arena) with a return pad at each destination. See docs/GAME-DESIGN.md "Teleport pads".

Fairness: every camp has a point-mirror `(120-x, 120-z)` with the same spawns, except camps on the anti-diagonal `x+z=120` (Titan, vault guard, Boss Arena), which are as far from base A as from base B. `shared/test.js` checks this; `server/test-map.js` checks that no system spot (camps, runes, legends, duel, shops, statues, pads) overlaps another or a prop, and that pads are mirrored.

## Zones (reward profiles, adapted from FoC's map structure)

| Zone | Tier | Min lvl (bots) | XP x | Gold x | Notes |
|---|---|---|---|---|---|
| safe-a / safe-b | 1 | 1 | 1.0 | 1.0 | 2 x 4-creep camps + Adware Overlord each, 40 s respawn |
| centre (Core Spring) | 2 | 3 | 0.8 | 1.0 | 4 x 4-creep camps; level up at 5/10/15 min (+20% hp/dmg/xp/gold each) |
| exp-w / exp-e (Debug Wastes) | 3 | 6 | **1.5** | 0.6 | sentinel pack + EXP pack + 2 Rootkit Behemoths each |
| gold-s / gold-n (Server Vaults) | 3 | 6 | 0.8 | **1.6** | brute pack + BIOS Wraith pack + Spyware Stalker each |
| vault (Kernel Vault) | 4 | 9 | 1.0 | 1.3 | Blue Screen Titan (final boss, team reward) + guard pack |
| arena (Boss Arena) | 5 | 10 | 1.0 | 1.3 | 2 evolving bosses |

Creep levels shown (`lvl`) = tier + centre level-ups + evolve stack. Denser camps (4 per pack): tier 2/3 pack creeps pay x0.85 of their old xp/gold so the curve in docs/ECONOMY.md stays close.

## Creeps (base stats, before scaling)

| Creep | Tier/role | HP | Dmg | CD | Range | Armor | XP | Gold | Respawn | Ability / aura |
|---|---|---|---|---|---|---|---|---|---|---|
| glitch-bug | T1 minion | 160 | 8 | 1.0 | 1.5 | 0 | 25 | 15 | 40 | - |
| popup-swarm | T1 leader | 260 | 12 | 1.0 | 1.6 | 0 | 40 | 25 | 40 | - |
| malware-mite | T2 minion | 360 | 15 | 1.2 | 1.8 | 1 | 55 | 35 | 60 | - |
| trojan-knight | T2 leader | 700 | 26 | 1.2 | 2 | 3 | 110 | 70 | 60 | stun 0.8 s +30 dmg / 8 s |
| overheat-golem | T3 minion | 950 | 40 | 1.5 | 2.2 | 3 | 140 | 90 | 90 | - |
| kernel-panic-elemental | T3 caster | 750 | 36 | 1.4 | 7 | 1 | 130 | 85 | 90 | slow 35% 2.5 s / 6 s |
| ransomware-brute | T3 elite leader | 1600 | 58 | 1.5 | 2.4 | 5 | 260 | 180 | 120 | AoE r3.5 90 dmg / 7 s; aura +20% dmg +2 armor |
| firewall-sentinel | T3 elite leader | 1450 | 48 | 1.4 | 2.4 | 8 | 250 | 170 | 120 | heals lowest mate 8% / 5 s; aura +15% dmg +3 armor |
| adware-overlord | T1 area boss | 700 | 24 | 1.2 | 2.2 | 2 | 120 | 250 | 120 | slow 30%; kill buff +8% dmg 45 s |
| spyware-stalker | T2 area boss | 1400 | 38 | 1.2 | 2.4 | 3 | 240 | 400 | 150 | stun 1 s +50; buff +10% 60 s |
| rootkit-behemoth | T3 area boss | 3200 | 85 | 1.5 | 2.8 | 7 | 420 | 600 | 180 | AoE r4 120; buff +12% 60 s |
| bios-wraith | SE vault mini-boss | 3200 | 85 | 1.5 | 2.8 | 6 | 420 | 700 | 180 | AoE r4 110 + stun 0.8; aura |
| blue-screen-titan | centre boss | 7000 | 125 | 1.8 | 3 | 8 | 800 | 800 | 300 | AoE r4.5 160 + stun 1; **team** +150 gold each and +15% dmg 90 s |
| evolving chain (7 kinds) | top arena | 4200 | 95 | 1.6 | 3 | 6-12 | 500 | 600 | 90-150 | per kind, see below |

Gold reference: hero kill = 200 + 20 x level, start gold 600, items in `shared/src/items.js`.

## Boss component drops (items v3, owner 5 Dec)
Component drops on the ground at the boss (rarity glow: rare cyan, epic violet, legendary white + crimson); the last-hitter's team has 10 s priority, then anyone; gone after 180 s. Used in fusion recipes (docs/ITEMS.md "Boss components"). Code: `server/src/sim/inventory.js` dropComponent (creep files unchanged).

| Boss | Zone | Component | Rarity | Chance |
|---|---|---|---|---|
| Adware Overlord | Home Safe Zones | Adware Core | rare | 50% |
| Spyware Stalker | Core Plaza | Spyware Lens | rare | 50% |
| Rootkit Behemoth | Debug Wastes W/E | Rootkit Shard | rare | 60% |
| BIOS Wraith | Server Vault SE | BIOS Fragment | epic | 100% |
| Overclock Dragon | Top Arena | Overclock Heart | epic | 100% |
| Firewall Colossus | Top Arena | Firewall Plate | epic | 100% |
| Ransomware Hydra | Top Arena | Hydra Lock Key | epic | 100% |
| Kernel Panic Avatar | Top Arena | Kernel Spark | epic | 100% |
| Botnet Queen | Top Arena | Botnet Silk | epic | 100% |
| Zero-Day Phantom | Top Arena | Zero-Day Edge | epic | 100% |
| Memory Leak Leviathan | Top Arena | Leviathan Memory | epic | 100% |
| Blue Screen Titan | Core Plaza (centre) | Blue Screen Core | legendary | 100% |

All monsters have true sight (invisible heroes are not hidden from them). Bots contest bosses from level 8 and pick up components they have priority on.

## Rules

- **Camps (passive, owner 5 Dec):** first spawn is the leader. Neutral monsters never aggro on proximity: only hitting a creep makes it and its whole camp fight back. Bosses and Legends of IT are passive too until hit. Heroes' idle auto-attack and attack-move skip calm (not fighting) neutrals, so walking past a camp never pulls it; right-click or an ability starts the fight.
- **Leash (WC3 style):** leash radius from the camp centre: tier 1 = 12, tier 2 = 14, tier 3+ = 16, any camp with a boss = 18 (`leashOf` in `server/src/sim/creeps.js`). When a creep is pulled past it, the whole camp stops chasing and walks back to its spawn spots at 1.35x speed (it still takes damage). Hitting a returning creep again re-aggros it (repeatable), but a hero standing more than leash+2 from the camp centre can't re-aggro it, so it can't be lured past the limit. There is no instant heal on return: within 3 of its spot, out of combat, and with no hero hit in the last 3 s, a creep regenerates 2% max HP/s (small) or 1%/s (elites and bosses). Bosses resist kiting: each pull to the leash edge gives +10% damage (max +30%), reset when back at full HP. The snapshot carries `ret` (returning) and `cp/cx/cz/lr` (camp + leash circle) for aggroed creeps; the client draws a faint leash circle (toggle with L).
- **Elite aura:** while a camp leader with `aura` lives, its camp-mates get the bonus dmg/armor. Kill the leader first.
- **Time scaling:** +8% hp/dmg/xp/gold every 4 min, max +40% (`CREEP_SCALING`). It applies on spawn/respawn, so a living creep keeps its stats.
- **Centre level-ups:** centre-zone creeps also get +20% at 5, 10 and 15 min (3 levels).
- **Rewards:** creep XP is shared with allies within 15; gold goes to the killer; zone XP/gold multipliers apply.
- **Boss kill buffs:** area/mini/evolving bosses give the killer and nearby allies a short damage buff. The Titan gives the whole team gold plus +15% damage for 90 s (`fx: boss-kill`).
- **Boss count:** 17 bosses (6 per side by mirror pairs + mini-se pair on the SE diagonal + Titan + 2 evolving). Following FoC, which had about 16 bosses split per side.
- **Milestone:** when a team reaches **8 boss kills**, every hero on it gets the title `Root Admin` (in the snapshot as `title`) and can call `Game.teleport(u, x, z)` to its base or next to an allied hero, with a 60 s cooldown (`fx: milestone`, `fx: teleport`). TODO: protocol/room wiring for a teleport command and a client button.
- **Top arena (owner request):** 2 slots on `x+z=120` in the NW vault. Each kill sets stack+1 (+25% hp/dmg, +1.5 armor, +25% xp/gold per stack), moves the slot to the next kind in the chain and sets respawn to min(150, 90 + 10 x stack) s. The chain loops forever, with the stack still rising. The snapshot carries `stage` and `stack`, and on respawn the server sends `fx {kind:'boss-evolve', name, stage, stack}`. Slot 1 starts at stage 0 and slot 2 at stage 3.
  Chain: Overclock Dragon (AoE) > Firewall Colossus (heal, 12 armor) > Ransomware Hydra (AoE + slow) > Kernel Panic Avatar (AoE stun) > Botnet Queen (fast slow) > Zero-Day Phantom (160 dmg stun) > Memory Leak Leviathan (big AoE slow).

## Difficulty checks (headless, auto-attack only, no spells or items)

From `D:\kachi-tmp\creep-check.mjs`:
- T1 camp, level 1 solo: win with 44-75% hp left. Safe.
- T1 area boss, level 1 solo: win (19-63% hp).
- T2 camp: a level 3-5 melee hero wins. Ranged heroes without kiting or spells lose.
- T3 camp: solo at level 6-11 loses. 2 heroes at level 8 or 3 at level 6 win. This is the group zone.
- Titan: 3 heroes at level 9 deal about 80% of its hp before dying; 4 at level 10 win. Needs most of a team.
- Balance-sim 100x 3v3 after the change: average 15.9 min, 45 kills, hero win rates similar to before (35-62%).

## Client notes

New kinds render with an existing mesh via `CREEPS[id].mesh` (in `client/src/render/units.js`). Still to do: their own low-poly meshes for popup-swarm, trojan-knight, kernel-panic-elemental, ransomware-brute, firewall-sentinel, the 3 area bosses, bios-wraith and the 7 evolving bosses. Also to do: rebuilding the mesh when an evolving unit's `heroId` changes, a size scale per `size`, and HUD/fx for `boss-evolve`, `boss-kill`, `milestone`, `teleport`, `aoe` and `heal`.

## Sources

- Internal research: `research/FOC-MECHANICS.md`. It covers FoC areas (centre camp that levels up 3x with medium gold and low EXP, 2 high-EXP/low-gold corners, 2 high-gold hard corners), 16 bosses split per side with big gold, and 8 boss kills giving a title plus teleport. Its main sources are the namu.wiki mirror, ko.wikipedia and epicwar. Only mechanics were adopted; no names or art.
- WC3 creep camps, leash behaviour and difficulty tiers: https://warcraft.wiki.gg/wiki/Creeps, https://classic.battle.net/mod/dev/melee.shtml (green/orange/red camp levels, easy camps near start, harder toward contested areas), https://classic.battle.net/war3/neutral/creepbasics.shtml
- DotA/Dota neutral camps (small/medium/large/ancient, minute respawn): https://liquipedia.net/dota2/Neutral_Creep, https://dota2.fandom.com/wiki/Creeps
- Camp design thoughts: https://gamedeveloper.com/design/you-re-creepin-me-out-some-thoughts-about-creep-camps-in-rts-multiplayer

## Legends of IT (spec 3f10, owner 5 Dec)
Data: `shared/src/creeps.js` (`legend-*` kinds, `LEGENDS`, zone `legend`); logic: `server/src/sim/legends.js` (hooks in creeps.js/game.js); client: `client/src/render/legends.js`; tests: `server/test-legends.js`.
- Rotation: first legend at 12:00, one at a time, next 4 min after it falls (or leaves after 5 min if nobody fights it). Spots alternate between (40,80) and (80,40): point-mirrors on the anti-diagonal, same distance from both bases. Global banner + minimap ping on spawn.
- Reward: killer's whole team +250 gold and +400 XP each, plus the legend's component (legendary, 100%) on the ground; counts as a boss kill. Each component has one fusion (docs/ITEMS: Founders Edition Cannon, Keynote Codex, Summer Sale Vault, Restart Bulwark, Rocket Thrusters, Open Source Aegis).
- All legends: 3-move attack sequence (3rd hit 1.6x + 50% splash r2.5), leash 18, boss regen, time scaling. Ranged ones (GPU King, Window Emperor, Penguin Sage) fire projectiles.

| Legend | HP | Mechanics |
|---|---|---|
| Leather Jacket GPU King | 7500 | +1.2 armour per hit taken (max 10 stacks, -1 per 1.5 s unhit); summons 2 Founders Edition drones / 14 s (max 4) |
| Turtleneck Visionary | 6000 | at 0 HP fakes death 3 s (invulnerable), then "One more thing…" revives once at 60% HP, form 2: +35% dmg, +20% speed, Reality Distortion AoE + 1.5 s silence / 9 s |
| Steam Overlord | 8000 | "Part Three: Coming Soon" shown every 11 s, never cast; Summer Sale / 16 s: drains 20 gold/s for 4 s from heroes within 7 into its bounty (the killer gets it back) |
| Window Emperor | 6500 | 3 pop-up minions / 12 s (max 6); Update & Restart: 2 s progress bar, then 1.6 s stun r8; a stun or 6% max-HP burst interrupts it |
| Rocket Baron | 6500 | always hovering (melee still hits); telegraphed dive-bomb / 7 s (r3, 1.3x, knock-up); speech bubble every 8 s: random self buff (+30% dmg / heal 4%) or debuff (slow 35% / silence 1.5 s r9) |
| Penguin Sage | 7000 | at 50% forks 2 copies (25% HP, 50% dmg each, no component); "Not a bug, it's a feature": reflects 35% of damage for 3 s every 10 s |

Voice taunts: `client/public/audio/voice/legend-*/taunt*.ogg` (ElevenLabs premade library voices, -16 LUFS), texts in `tools/legend-taunts.json`.
