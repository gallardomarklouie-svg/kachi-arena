# Controls (Warcraft III / DotA style)

Code: `client/src/input/` (keys.js = the one key list, controls.js = input + aim guides + item actives + help/scoreboard/selection, controls.css), server `server/src/sim/actives.js` (orders, skill targeting validation, item actives).

| Key / mouse | Action |
|---|---|
| Right-click ground | Move |
| Right-click enemy / creep | Attack that target (chases) |
| Left-click unit | Select: panel with HP, mana, level, team, state, K/D, items |
| A + left-click | Attack-move (left-click an enemy = attack it) |
| S / H | Stop / Hold position (attacks only what is in range, never chases) |
| Q W E R | Skill: aim guide, left-click casts, right-click / Esc cancels |
| D | Awaken (level 10) |
| F | Secret Super Ultimate: same aim system, HUD slot shows ??? + lock until level 16 |
| T | Root Admin teleport to base (after 8 boss kills) |
| 1-6 or click item icon | Use active item (slot order = 3x2 item grid) |
| Left/right-click a shop NPC | Walk to it; its shop opens when you are within 6 m (shops show only that NPC's stock) |
| B | Open the vendor you are standing next to; otherwise a "walk to a vendor" hint + minimap ping |
| Right-click inventory item | Sell (near any vendor) / Drop |
| Alt + 1-6 / Alt+click item | Drop item |
| Right-click a dropped item | Walk to it and pick it up |
| ☆ in the shop | Pin up to 2 target builds (cyan / violet tracker + highlights) |
| Space | Centre camera on hero |
| Arrows / screen edge / wheel | Pan / zoom |
| Tab (hold) | Scoreboard |
| Enter / Shift+Enter | All chat / team chat |
| F1 or ? button | Help overlay (with settings) |

Settings in the F1 overlay (saved in localStorage): **Quick cast** (guide shows while the key is held, casts at the mouse on release) and **Cast at range edge** (clamp instead of walking).

## Skill targeting (`targetType` in shared/src/heroes.js)
| targetType | Guide | Abilities |
|---|---|---|
| line | dashed arrow to the mouse, clamped to range, width = ability radius x2, first enemy hit ringed | Dash Slash, Crimson Ribbon, Circuit Bolt, Fibre Arrow, Packet Hop, Gigabit Lance, Cable Hook, Latency Strike, Glitch Shuriken |
| aoe-point | circle at mouse + range ring; red when beyond range (hero walks in, then casts); blink clamps | Crystal Blink, Overclock Storm, Fan Turret, Thermal Paste, Server Rack Drop, Ping Volley, Dark Mode, Blackout |
| aoe-self | circle around hero; key again or click casts | Thousand Petal Cut, PSU Slam, Overvolt Rampage |
| self | instant | Counter Stance, Steel Panel Guard |
| ally-or-self | hover allies ring cyan, click to cast, key again = self-cast | Rune Shield, Surge Protector |
| F supers | Thousand Sakura Requiem: self · Ctrl+Z Freeze: aoe-point · Data Center Deploy: aoe-point · Orbital Uplink: aoe-point (map-wide) · Meltdown Titan: aoe-self · Total Blackout: self | |
| unit-enemy / unit-ally / unit-any / cone | supported by client + server, no ability uses them yet (unit-enemy used by items) | - |

Colours: red = damaging, cyan = friendly/range ring, white = first-hit/invalid. Decals sit just above the ground, under units.

Server checks (`precast` in actives.js, called from `Game.cmdCast`): cooldown, mana, stun, target validity (`invalid target`), range. Out-of-range unit/point casts become a walk-then-cast order. Errors come back as `{t:'error', msg}` and the client shows floating text at the cursor (On cooldown / Out of range / Not enough mana / Invalid target / Silenced/Stunned) with a short buzz.

## Orders (C2S)
`{t:'attack', targetId}`, `{t:'attackMove', x, z}`, `{t:'hold'}`, `{t:'useItem', slot, x, z, targetId?}` (validators in shared/src/protocol.js). `move`/`stop` clear any order. Snapshot heroes carry `icd` (item cooldowns left by item id), `k`, `d`, `order`.

## Active items (`active` field in shared/src/items.js)
| Item | Active | Target | CD |
|---|---|---|---|
| RAID Turbo | SSD Blink 10m | point | 15s |
| Siphon PSU | Power Siphon: heal 250 | self | 25s |
| Fortress Tower Case | Tempered Glass: 300 shield 4s | self | 22s |
| Mesh Router | Packet Loss: slow 40% 3s + purge shield/stance/buffs | enemy, 9m | 18s |
| Render Station | Render Blast: 200 magic dmg | enemy, 9m | 20s |
| Overclocked Rig | Turbo Boost: +40% speed 4s | self | 22s |

Item icons show the hotkey, a cyan frame, a cooldown sweep with seconds left, and a hover tooltip.
