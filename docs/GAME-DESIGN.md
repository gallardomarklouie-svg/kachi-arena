# Kachi Arena: Game Design (v0.1)

This design borrows only the genre and mechanics of the WC3 hero-arena map "Fight of Characters" (FoC). We use none of its heroes, names, art, text or sounds. All heroes are original Kachi variants.

## 1. Reference facts (FoC, gameplay only)
- Reference build: **Fight Of Characters 7.7b E** (wc3maps.com #4448). wc3maps lists **7.7b F** as the newest version. Original authors are Korean (dlakwwkd). AF_FOC made the English edit.
- 8 players, **4v4 teams**, 96x96 map (Cityscape tileset), WC3 1.19–1.21b, JASS, 3.9 MB. It is still hosted (245 games in 2026).
- Loop: pick one hero, then kill neutral creeps in the middle to level up, fight the enemy heroes, and buy items. The match ends when a **boss** in a corner (lower-left) is killed.
- Ability kit follows the standard WC3 hero layout: 3 basic abilities and 1 ultimate, with levels on a points system. Heroes respawn after a timer.
- We could not download the map file (see the report), so the numbers below are our own tuning, not values taken from the map.

## 2. MVP scope
- 1 map, 1 mode: **Team Arena, 5v5** (from 1v1 up to 5v5; empty slots can be bots later).
- 2 heroes: kachi-feudal and kachi-mage.
- Right-click to move or attack. Q/W/E/R to cast. Auto-attacks.
- Mid creep camps give XP and gold. One shop at each base. 4 items.
- Respawn timer, kill score and a match timer.
- Not in MVP: boss objective, item recipes, ability-point leveling, FFA, bots.

## 3. Win condition (MVP)
- The first team to reach **30 hero kills** wins. If no team has, the team with more kills wins when the **20:00** timer runs out.
- If kills are tied at 20:00, play continues in **sudden death**: the next kill wins.
- Phase 2 (FoC-style objective): the **Warden** boss spawns mid at 12:00 (HP 6000, dmg 120). The team that kills it gets +5 score and a 60 s team buff (+20% dmg).

## 4. Map (MAP_SIZE = 120, x/z 0..120; FoC-like zone layout, owner 5 Dec)
Our own night-city streets (ring avenues at 40/80, a boulevard from each base), PC Worth stores and props; the zone arrangement follows FoC's described structure. Read with base A at 9 o'clock and base B at 3 o'clock:
- **Bases** in opposite corners: A (10,10), B (110,110). Each has the NPC shop arc, the Guardian Statue behind it, and 5 teleport pads.
- **Core Spring (centre):** leveling creep camps ring the centre plaza; the plaza is the **duel arena** (60,60).
- **High-EXP / low-gold zones** at 11 o'clock (A side, west edge) and 5 o'clock (B side, east edge).
- **High-gold zones** at 7 o'clock (A side, south edge) and 1 o'clock (B side, north edge).
- **Kernel Vault** (12 o'clock, NW corner): the final boss (Blue Screen Titan). **Boss Arena** (6 o'clock, SE corner): evolving bosses. Both corners and the two **Legends of IT** spots sit on the anti-diagonal, equally far from both bases.
- **Runes** (shared/src/runes.js): power spots by the centre and the gold zones, bounty spots at zone edges; all point-mirrored.
- **Back-Alley Bazaar** (outside trader) at the Kernel Vault mouth (34,86).
- Full zone map and camp list: docs/CREEPS.md. Layout test: server/test-map.js.

### Teleport pads (owner 5 Dec)
- Each base has 5 pads (shared/src/teleports.js): Debug Wastes (EXP), Server Vault (Gold), Core Spring, Kernel Vault, Boss Arena. Each destination has the team's **return pad** that sends you home.
- Stand on your own team's pad for **2.5 s** (walking on it restarts the channel; taking damage, stun or death cancels). Per-player cooldown **40 s**. Enemy pads do nothing for you.
- After arriving, step off the pad before it can be used again. Fair: team B's pads mirror team A's; at the shared corners both teams land the same distance from their base.
- Client: data-stream portal ring with the PC Worth logo glyph and a destination label (own team only), channel arc, minimap rings. Uses models/props/teleport-pad.glb when present. Bots use pads to reach far camps.

## 5. Creeps
| Camp | Units | HP each | Dmg | XP (total) | Gold (total) | Respawn |
|---|---|---|---|---|---|---|
| Small (c1, c2, c5, c6) | 3 Byte-mites | 220 | 12 | 90 | 60 | 45 s |
| Big (c3, c4) | 1 Overheat Golem + 2 mites | 900 | 35 | 260 | 150 | 75 s |
| Warden (phase 2) | 1 | 6000 | 120 | 600 to every member of the team | 300 to every member of the team | 240 s |

- Creeps are passive (only fight back when hit; whole camp joins) and leash back to camp (see docs/CREEPS.md).
- XP and gold split evenly among allied heroes within 14 units. Gold goes to the hero that lands the last hit.

## 6. XP and levels
- Max level is **10**. The ultimate (R) unlocks at level 3, so the early game is about farming.
- XP needed to reach the next level = `100 * L + 60 * (L-1)^2`:

| Lvl | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| XP for that level | 100 | 260 | 540 | 940 | 1460 | 2100 | 2860 | 3740 | 4740 |
| Cumulative | 100 | 360 | 900 | 1840 | 3300 | 5400 | 8260 | 12000 | 16740 |

- Hero kill XP = `120 + 40 * victimLvl`, shared within 14 units.
- Each level gives +8% base HP, MP and attack damage, and +6% ability damage. MVP uses auto-scaling, with no ability points.
- Phase 2: each level gives 1 point to spend on Q, W or E (max 4 each) or R (levels 3, 6 and 9).
- There is a passive trickle of **+2 XP/s** so a losing player never stalls completely.

## 7. Gold and items
- Start with 150 gold. Passive income is **+2 gold/s**.
- Hero kill = `200 + 25 * victimLvl`. Assist (damage in the last 10 s) = 60.
- Shop use: right-click the shop while inside your base. Max 4 item slots.

| Item | Cost | Effect |
|---|---|---|
| Red Ribbon Charm | 300 | +15 attack damage |
| Cooling Pad | 350 | -15% cooldowns |
| Power Bank | 300 | +250 max HP, +3 HP/s regen |
| Turbo Sneakers | 250 | +15% move speed |
| Mana Crystal (phase 2) | 300 | +150 max MP, +3 MP/s |
| Rescue Potion (phase 2) | 75, consumable | Heals 400 HP over 8 s |

## 8. Respawn
- Respawn time = `6 + 2 * level` seconds (8 s at L1, 26 s at L10). After 15:00, add +5 s.
- You respawn at your base with full HP and MP and **2 s of spawn invulnerability**.
- Death costs no gold. Kill streaks (3 or more kills) add a +100 gold bounty on the hero.

## 9. Combat basics
- 20 ticks per second. Attacks hit instantly when in range.
- **Mana + cooldowns (WC3-style).** Every skill costs MP and has a cooldown; MP regenerates per hero (faster in base) and items add MP/regen. Early pools cannot pay for a full Q+W+E combo twice in a row.
- Damage types: **physical** (auto-attacks and most blades/arrows, reduced by armor, WC3 formula), **magic** (reduced by `magicResist`, a 0..0.6 fraction, base 0.15-0.25), **true** (ignores both). Shields absorb any type first.
- Skillshots collide with the first enemy hero or creep.

## 10. Heroes (live data: shared/src/heroes.js; full sheet: docs/HEROES.md)
Six Kachi heroes: feudal, mage, engineer, ranger, brawler, shadow. Each has Q/W/E/R, one **passive**, one **combo** (two skills in the right order give a bonus), and an **Awakening** on key **D** (unlocks at level 10, 25 s form, 90 s cooldown: stat multipliers, upgraded skills, client shows 1.2x size + glow ring). R still unlocks at level 6.

Balance target: every hero 42-58% win rate in `node server/balance-sim.js 200 3`.

## 12. Phases
- **MVP**: everything in sections 2–10 except the parts marked phase 2.
- **Phase 2**: Warden boss, ability points, 2 more items, bots fill empty slots, FFA mode (up to 10 players, first to 15 kills).
- **Phase 3**: 4 more heroes, item recipes (2 items + gold = 1 upgraded item), ranked lobby, Electron desktop wrapper.

## Base Guardians: Guardian Statue (owner 5 Dec)
- ONE statue per base (`shared/src/guardians.js`, `GUARDIAN_SPOTS`: gA0 at base A -6.4,-6.4; gB0 mirrored), behind the NPC shop arc. Range 19, fires every 0.6 s, 260 dmg ramping +35% per shot on the same target (max x3).
- Your OWN statue can never be targeted or damaged (server `guardianImmune`, `handleOrder` team check; client shows it in ally colours, no attack cursor, right-click = move). Bots never farm a statue (`bots.js`).
- The ENEMY statue is killable but near-impossible: 60,000 HP, armor 30, 70% magic resist (magic damage lands as 30% true). Regen 0.2%/s, 3%/s once no enemy hero has been near it for 5 s.
- Siege rules (`guardianHit`): every hit is scaled by the attacker's siege multiplier = 0.05 + 0.05 per tier-4 / legendary item held (6 end-game items = x0.35). Attackers with fewer than 2 end-game items also split their damage by the number of enemy heroes near the statue (crowds of fresh heroes do nothing).
- **Counter-build "Siege Breaker"**: hold all three of true strike (Zero-Day Reaper / Ray-Traced Reaper / Quantum Core Blade) + lifesteal (Dragon-Heart PSU / Quantum Core Blade) + spell shield (Hydra Firewall / BIOS Codex / Neural Supercomputer). Your attacks pierce the statue's armor (true damage, x0.35) and its shots stop ramping on you, so lifesteal out-heals it. Example: Zero-Day Reaper, Dragon-Heart PSU, Hydra Firewall, Quantum Core Blade, Titan Mainframe, Ray-Traced Reaper.
- Destroyed: every hero of the killing team gets +1500 gold and +2500 XP, announcer banner "STATUE DESTROYED"; it respawns after 240 s at full HP.
- Balance test `server/test-guardian.js` (part of `npm test -w server`): 5 heroes lv10 with tier-2 items fail (statue stays ~100%); 5 heroes lv18 with tier-4 items kill it in ~25 s; 1 lv18 Siege Breaker kills it in ~85 s; 1 lv18 hero with random items fails over 10 min.
- Client: renders through the creep path (`client/src/render/creeps.js`, GLB `models/creeps/guardian.glb` with a procedural fallback); team-coloured range ring while it is targeting someone.
