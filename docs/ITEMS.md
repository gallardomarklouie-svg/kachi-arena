# Items v3 (PC WORTH: KACHI ARENA)

Original PC Worth item system modelled on classic AoS / Dota 1 item mechanics (no names/items copied). Source of truth: `shared/src/items.js` (+ NPC stock in `shared/src/shops.js`); server logic: `server/src/sim/items.js`, `server/src/sim/inventory.js`. Generated tables below (re-run the generator after edits).

## Rules
- **NPC shops (server-validated):** buy and sell only within **6 m** of a vendor NPC. Each base plaza has five vendors (Snack Bar = consumables, Parts Counter = tier 1, Build Guide Desk = tier 2 + recipe scrolls, Pro Builds = tier 3 + hero exclusives, Flagship Builds = tier 4); the neutral **Back-Alley Bazaar** (46, 74), on the anti-diagonal and equally far from both bases, sells rare components and the two legendaries. Enemy-base vendors refuse you. Shops open **only from an NPC**: left/right-click a vendor (out of range: your hero walks there and the shop opens on arrival) or press **B** while standing next to one (otherwise a "walk to a vendor" hint and a minimap ping on the nearest vendor). The panel shows only that NPC's stock. There is no global SHOP button (the console slot is now the STASH counter). Minimap shows every shop (team colour square, violet = neutral).
- **Shop panel:** readable rows (icon, name, tier chip, fit tag, one-line role, owned-parts badge "2/3 parts", price or "Build · total"), and a detail card with STATS (one line per stat), PASSIVE (plain-language procs), ACTIVE (what the click does, target, range, cooldown), BUILD (visual recipe tree: owned parts ticked, Buy buttons only for parts this NPC sells, otherwise "Sold by <NPC> at base" / "Outside shop" / "Boss drop: <boss>, <zone>"; recipe scroll; cost left), BUILDS INTO and sell price. The same card appears when hovering an inventory item. Right-click an inventory item: Sell (near any vendor) / Drop.
- **Target builds:** star (☆) up to 2 builds as goals; goal 1 = cyan, goal 2 = violet (a 3rd pin replaces the oldest, with a toast). Every part / sub-build / scroll a goal needs glows in its colour (split border if both) with "Needed for <goal>" and sorts to the top; a HUD tracker shows "x/y parts, N G left, next step"; vendors that sell a needed part get a marker in that colour above their head and a ring on the minimap. Finished goal = "BUILD COMPLETE" toast. Pins last for the match (session).
- **Recipe scrolls:** every non-secret build with a recipe cost needs its scroll `recipe-<id>` (bought at the Build Guide Desk) in the bag; parts + scroll auto-combine. Builds marked *parts only* combine from parts alone. Secret builds keep a hidden recipe paid in gold on combine.
- **Direct buy vs build tree:** a build has a buy button only if it has a purchasable recipe and needs no rare / drop part you do not already own; otherwise the panel shows the build tree and a "still needed, where" list.
- **Buy finished:** pays only the missing parts + recipe; +500 G if you own none of its parts.
- **Stash:** buying with a full bag inside your base fountain puts the item in the stash (6 slots); it moves to the bag (and auto-combines) as soon as there is room while you are at base. No courier.
- **Selling:** any vendor in range buys at **50%** of the full cost (**100% within 10 s** of buying, WC3 style). Recipe scrolls sell for full. Consumables by remaining charges. Legendaries cannot be sold.
- **Dropping / picking up:** Alt + item key or Alt+click drops the item at your feet (glowing pickup). Right-click it to walk over and pick it up. Normal items are owner-bound for 60 s, then anyone may take them.
- **Legendary items:** one copy each in the world. Bought at the Bazaar; **drop on the holder's death** where they died; anyone may pick them up (global announcement + pulsing minimap marker); unsellable; if nobody picks it up within 120 s it returns to the shop pool.
- **Attributes:** items give STR / AGI / INT (Dota 1 rules, see HEROES.md); every non-consumable grants attributes and/or stats. "Fit" tag = dominant attribute (STR / AGI / INT / ANY) shown in the shop; anyone can buy anything.
- **Non-stacking proc rules (Dota 1 orb logic, simplified):** crit, bash, maim, chain lightning, lifesteal, slow-on-hit, mana burn and cleave use the **highest single item** (no stacking from duplicates). Evasion stacks multiplicatively (1 - (1-a)(1-b)), cap 50%. Spell shield uses the shortest cooldown. Flat stats and attributes stack.
  - Bash: chance x1 melee / x0.5 ranged, stun + bonus magic damage, 2 s cooldown per holder; bosses take the damage but are not stunned.
  - Maim: chance to slow (pct, duration). Cleave: melee only, % of the attack to other enemies within 2.5 m. Chain lightning: chance, magic damage bouncing to the nearest enemy within 6 m. Mana burn: burns mana per hit and deals half of it as magic damage.
  - Procs roll only on attacks that land (not evaded/blocked).
- **Combat statuses (server/src/sim/items.js + game.js; exposed in snapshot `sts` for VFX):**
  - **Evasion / dodge** (`evasion`): % chance to dodge basic attacks only (never skills); multiple sources stack multiplicatively, cap 50%; a dodge sends fx `miss` (floating "MISS"). **True Strike** (`trueStrike` sts): attacks cannot miss (ignores evasion and skill evasion). Sources: Ray-Traced Reaper, Quantum Core Blade (passive), Overclock Chip (15 s).
  - **Armor:** WC3 physical reduction 0.06*armor/(1+0.06*armor); negative armor amplifies damage (2 - 0.94^-armor). Shred / Armor Break / armor pen lower it. Magic resist is separate (magic damage only, cap 60%); true damage ignores both.
  - **Invisibility** (`invis` sts; Smoke Cache or hero skills): enemies cannot target, attack-order or auto-acquire you unless they have detection; AoE / splash still hits you. Attacking breaks it at once; casting a skill fades you in after 0.5 s (`INVIS_FADE_S`). Allies still see you (client shimmer).
  - **Invulnerability** (`invuln` sts): takes no damage at all and cannot be targeted (different from CC immunity `immune` = BIOS Lock). Sources: 2 s fountain spawn protection on respawn, Super Ultimate (F) wind-up, Safe Mode Boot consumable (2 s).
  - **Detection / true sight:** Ward Cam (12 m, 90 s) and Sentry Scanner (9 m true-sight ward, 180 s) circles, Packet Sniffer (true-sight aura 9 m around the holder, `trueSight` sts), Debug Dust (enemy heroes within 10 m `revealed` for 10 s + 15% slow), Ranger Piercing Fibre (Q) hits reveal 4 s, Engineer skill hits reveal 3 s (drone telemetry). All monsters (guardians, bosses) have true sight. Revealed units carry `revealed` in sts (marker).
- **Exclusives:** one per hero, 3000 G, only that hero; upgrades one skill. **Secrets:** hidden until discovered.
- Bots walk to the vendor that sells their next missing leaf (part / scroll / rare), use Thermal Paste / Energy Drink / Recall Ticket, pick up legendaries lying nearby, and buy back when the wait is long and gold is plentiful.

## Vendors
| Vendor | Kind | Stock |
|---|---|---|
| Vendor Mika · Snack Bar | consumables | Thermal Paste Tube, Energy Drink, Antivirus Scan, Ward Cam, Overclock Chip, Smoke Cache, Recall Ticket, Sentry Scanner, Debug Dust, Safe Mode Boot, Firewall Grenade |
| Tech Jun · Parts Counter | parts | DDR5 RAM, NVMe SSD, RTX GPU, Liquid Cooler, Gold PSU, Ryzen CPU, Case Fan, M.2 Heatsink, RGB Strip, Mech Keyboard, UPS Battery, Shielded Cable, Ergo Mouse, Steel Chassis, Pro Mousepad, Cache Chip, Tower Frame, Speed Switches, Neural Chip |
| Builder Ate · Build Guide Desk | recipes | Overclocked Rig, Fortress Tower Case, Render Station, RAID Turbo, Siphon PSU, Macro Keyboard, Hyperthread Core, Mesh Router, Dual GPU Bridge, Firewall Appliance, Surge Hammer, Cable Cleaver, Lag Switch, Kachi Wristband, Packet Sniffer, Mana Leech Drive + all recipe scrolls |
| Pro Builder Rico · Pro Builds | tier3 | Kachi Battlestation, Data Center Bulwark, Quantum Workstation, Esports Rig, Singularity Rig, Founders Edition Board, DDoS Hammer, Tesla Coil Array, Spyglass Visor, Adware Bulwark, Rootkit Dagger, Crimson Katana Case, Arcane GPU Crystal, Smart Turret Firmware, Fibre Optic Longbow, Titanium PSU Gauntlets, Zero-Ping Blade |
| Master Builder Lola · Flagship Builds | tier4 | Titan Mainframe, Ray-Traced Reaper, Neural Supercomputer, Storm Cluster, BIOS Codex, Dragon Heart PSU, Zero-Day Reaper, Hydra Firewall, Kernel Storm Core, Botnet Swarm Rig |
| Smuggler Paco · Back-Alley Bazaar | outside | Titan Alloy, Fiber Core, Quantum Cache, Tesla Capacitor, Quantum Core Blade, Overclocked Divine Rig, Ward Cam, Thermal Paste Tube |

## Parts (tier 1, Parts Counter)
| Item | Cost | Fit | Bonus |
|---|---|---|---|
| DDR5 RAM `ddr5-ram` | 400 | INT | mp 150, int 3 |
| NVMe SSD `nvme-ssd` | 450 | AGI | speed 1, agi 2 |
| RTX GPU `rtx-gpu` | 900 | AGI | attackDmg 25, agi 3 |
| Liquid Cooler `liquid-cooler` | 500 | STR | hpRegen 4, str 2 |
| Gold PSU `gold-psu` | 600 | STR | hp 250, str 3 |
| Ryzen CPU `ryzen-cpu` | 800 | INT | cdrPct 0.15, int 4 |
| Case Fan `case-fan` | 450 | AGI | atkSpdPct 0.15, agi 3 |
| M.2 Heatsink `m2-heatsink` | 450 | STR | armor 3, str 2 |
| RGB Strip `rgb-strip` | 350 | INT | mpRegen 2, int 2 |
| Mech Keyboard `mech-keyboard` | 500 | AGI | critChance 0.1, agi 2 |
| UPS Battery `ups-battery` | 500 | INT | magicResist 0.15, int 2 |
| Shielded Cable `shielded-cable` | 450 | STR | tenacity 0.2, str 2 |
| Ergo Mouse `ergo-mouse` | 450 | AGI | evasion 0.1, agi 2 |
| Steel Chassis `steel-chassis` | 150 | STR | str 3 |
| Pro Mousepad `pro-mousepad` | 150 | AGI | agi 3 |
| Cache Chip `cache-chip` | 150 | INT | int 3 |
| Tower Frame `tower-frame` | 450 | STR | str 6 |
| Speed Switches `speed-switches` | 450 | AGI | agi 6 |
| Neural Chip `neural-chip` | 450 | INT | int 6 |

## Rare components (Back-Alley Bazaar only)
| Item | Cost | Fit | Bonus |
|---|---|---|---|
| Titan Alloy `titan-alloy` | 1100 | STR | str 8, hp 200 |
| Fiber Core `fiber-core` | 1100 | AGI | agi 8, attackDmg 12 |
| Quantum Cache `quantum-cache` | 1100 | INT | int 8, mp 200 |
| Tesla Capacitor `tesla-capacitor` | 900 | AGI | agi 3, attackDmg 15, atkSpdPct 0.1 |

## Builds (tier 2-4)
| Build | Tier | Fit | Recipe | Full cost | Direct buy | Bonus | Active |
|---|---|---|---|---|---|---|---|
| Kachi Wristband `kachi-wristband` | 2 | ANY | Steel Chassis + Pro Mousepad + Cache Chip + scroll 150 G | 600 | yes | str 5, agi 5, int 5 |  |
| Packet Sniffer `packet-sniffer` | 2 | INT | Cache Chip + RGB Strip + scroll 200 G | 700 | yes | int 6, mpRegen 2, trueSight 9 |  |
| RAID Turbo `raid-turbo` | 2 | AGI | NVMe SSD + Case Fan (parts only) | 900 | tree | speed 1.8, atkSpdPct 0.2, evasion 0.1, agi 7 | **SSD Blink** (15s): Blink up to 10m toward the target point. |
| Mesh Router `mesh-router` | 2 | INT | RGB Strip + Liquid Cooler + scroll 300 G | 1150 | yes | mpRegen 2, aura {radius:8,hpRegen:3,armor:2}, magicResist 0.1, int 5, str 3 | **Packet Loss** (18s): Slow an enemy 40% for 3s and purge its shield/stance. |
| Mana Leech Drive `mana-leech-drive` | 2 | INT | Neural Chip + DDR5 RAM + scroll 300 G | 1150 | yes | int 10, mp 200, manaBurnOnHit 30 |  |
| Lag Switch `lag-switch` | 2 | AGI | Speed Switches + NVMe SSD + scroll 300 G | 1200 | yes | agi 10, speed 0.8, maim {chance:0.2,slow:0.3,dur:2} |  |
| Firewall Appliance `firewall-appliance` | 2 | ANY | UPS Battery + Shielded Cable + scroll 300 G | 1250 | yes | magicResist 0.25, tenacity 0.3, spellShield 30, str 4, int 4 | **BIOS Lock** (35s): Immune to stun, silence, root and slow for 3s. |
| Fortress Tower Case `fortress-tower` | 2 | STR | Gold PSU + M.2 Heatsink + scroll 300 G | 1350 | yes | hp 500, armor 5, thorns 0.15, str 7 | **Tempered Glass** (22s): Gain a 300 HP shield. |
| Macro Keyboard `macro-keyboard` | 2 | AGI | Mech Keyboard + RTX GPU (parts only) | 1400 | tree | attackDmg 25, critChance 0.2, critMult 2, armorPen 4, agi 7 | **Keybind: Break** (18s): -6 armor on an enemy for 5s. |
| Render Station `render-station` | 2 | INT | Ryzen CPU + DDR5 RAM + scroll 250 G | 1450 | yes | cdrPct 0.2, mp 250, mpRegen 2, spellVamp 0.1, int 8 | **Render Blast** (20s): Deal 200 magic damage to an enemy. |
| Cable Cleaver `cable-cleaver` | 2 | STR | Steel Chassis + Tower Frame + RTX GPU (parts only) | 1500 | tree | str 9, attackDmg 30, cleave 0.35 |  |
| Hyperthread Core `hyperthread-core` | 2 | INT | Ryzen CPU + Case Fan + scroll 300 G | 1550 | yes | cdrPct 0.25, atkSpdPct 0.1, manaBurnOnHit 20, int 6, agi 3 | **Thread Lock** (22s): Silence an enemy for 2.5s. |
| Overclocked Rig `overclocked-rig` | 2 | AGI | RTX GPU + Liquid Cooler + scroll 300 G | 1700 | yes | attackDmg 45, hpRegen 5, atkSpdPct 0.1, agi 5, str 3 | **Turbo Boost** (22s): +40% move speed for 4s. |
| Surge Hammer `surge-hammer` | 2 | STR | Tower Frame + RTX GPU + scroll 350 G | 1700 | yes | str 10, attackDmg 30, bash {chance:0.2,stun:1,dmg:40} |  |
| Siphon PSU `siphon-psu` | 2 | STR | Gold PSU + RTX GPU + scroll 300 G | 1800 | yes | hp 250, attackDmg 20, lifesteal 0.15, str 5, agi 3 | **Power Siphon** (25s): Heal yourself for 250 HP. |
| Spyglass Visor `spyglass-visor` | 3 | AGI | Spyware Lens + Packet Sniffer + scroll 300 G | 1600 | tree | agi 10, int 8, trueSight 11, evasion 0.15 |  |
| Rootkit Dagger `rootkit-dagger` | 3 | AGI | Rootkit Shard + Macro Keyboard (parts only) | 2100 | tree | agi 14, attackDmg 40, armorPen 8, critChance 0.2, critMult 2 |  |
| Adware Bulwark `adware-bulwark` | 3 | STR | Adware Core + Fortress Tower Case + scroll 400 G | 2350 | tree | str 16, hp 500, armor 6, thorns 0.2 |  |
| Esports Rig `esports-rig` | 3 | AGI | Siphon PSU + RAID Turbo (parts only) | 2700 | tree | hp 300, attackDmg 40, lifesteal 0.25, speed 2, atkSpdPct 0.25, evasion 0.15, slowOnHit 0.2, agi 12, str 7 | **Clutch Mode** (28s): +40% lifesteal and spell vamp for 5s. |
| Tesla Coil Array `tesla-coil-array` | 3 | AGI | Tesla Capacitor + Macro Keyboard + scroll 400 G | 2700 | tree | agi 12, attackDmg 30, atkSpdPct 0.25, chain {chance:0.25,dmg:140,bounces:4} |  |
| Data Center Bulwark `datacenter-bulwark` | 3 | STR | Fortress Tower Case + Mesh Router + scroll 500 G | 3000 | yes | hp 800, armor 8, mpRegen 2, aura {radius:10,hpRegen:4,armor:4}, thorns 0.25, magicResist 0.2, tenacity 0.25, str 15, int 5 | **Mirror Firewall** (25s): Reflect 40% of damage taken for 4s. |
| Quantum Workstation `quantum-workstation` | 3 | INT | Render Station + Hyperthread Core + scroll 500 G | 3500 | yes | cdrPct 0.35, mp 500, mpRegen 5, atkSpdPct 0.1, spellVamp 0.2, magicPen 0.1, int 16, agi 4 | **Memory Leak** (20s): Burn 200 MP and deal that much magic damage. |
| DDoS Hammer `ddos-hammer` | 3 | STR | Surge Hammer + Fortress Tower Case + scroll 500 G | 3550 | yes | str 18, hp 400, attackDmg 45, armor 4, bash {chance:0.25,stun:1.3,dmg:60} |  |
| Kachi Battlestation `kachi-battlestation` | 3 | AGI | Overclocked Rig + Macro Keyboard + scroll 500 G | 3600 | yes | attackDmg 80, hpRegen 5, atkSpdPct 0.15, critChance 0.25, critMult 2.2, armorPen 8, vsBossPct 0.15, agi 14, str 5 | **Max Settings** (30s): +30% damage dealt for 6s. |
| Dragon Heart PSU `dragon-heart-psu` | 4 | STR | Overclock Heart + Siphon PSU + scroll 600 G | 3600 | tree | str 26, hp 800, hpRegen 20, lifesteal 0.2, attackDmg 30 |  |
| Hydra Firewall `hydra-firewall` | 4 | STR | Hydra Lock Key + Firewall Plate + Firewall Appliance + scroll 500 G | 4150 | tree | str 20, int 10, magicResist 0.35, spellShield 12, tenacity 0.4 |  |
| Kernel Storm Core `kernel-storm-core` | 4 | AGI | Kernel Spark + Tesla Coil Array + scroll 500 G | 4400 | tree | agi 20, attackDmg 40, atkSpdPct 0.3, chain {chance:0.35,dmg:260,bounces:6} |  |
| Botnet Swarm Rig `botnet-swarm-rig` | 4 | INT | Botnet Silk + Leviathan Memory + Render Station + scroll 500 G | 4450 | tree | int 24, mp 600, cdrPct 0.2, spellVamp 0.25, maim {chance:0.2,slow:0.3,dur:2} |  |
| Storm Cluster `storm-cluster` | 4 | AGI | Tesla Coil Array + Lag Switch + scroll 600 G | 4500 | tree | agi 24, attackDmg 50, atkSpdPct 0.35, chain {chance:0.3,dmg:200,bounces:6}, maim {chance:0.25,slow:0.35,dur:2} |  |
| Ray-Traced Reaper `ray-traced-reaper` | 4 | AGI | Kachi Battlestation + Fiber Core (parts only) | 4700 | tree | agi 28, attackDmg 100, atkSpdPct 0.3, critChance 0.3, critMult 2.4, evasion 0.15, trueStrike true |  |
| Titan Mainframe `titan-mainframe` | 4 | STR | Data Center Bulwark + Titan Alloy + scroll 700 G | 4800 | tree | str 28, hp 700, armor 10, hpRegen 10, thorns 0.25, aura {radius:10,hpRegen:5,armor:5} |  |
| Zero-Day Reaper `zero-day-reaper` | 4 | AGI | Zero-Day Edge + Kachi Battlestation (parts only) | 4900 | tree | agi 26, attackDmg 90, critChance 0.35, critMult 2.5, trueStrike true |  |
| BIOS Codex `bios-codex` | 4 | INT | BIOS Fragment + Quantum Workstation + scroll 600 G | 5100 | tree | int 30, mp 500, cdrPct 0.25, spellShield 20, spellVamp 0.15 |  |
| Quantum Core Blade `quantum-core-blade` | L | AGI | Blue Screen Core + Fiber Core + RTX GPU + scroll 1200 G | 5200 | tree | attackDmg 120, agi 15, str 10, critChance 0.3, critMult 2.6, lifesteal 0.2, trueStrike true |  |
| Neural Supercomputer `neural-supercomputer` | 4 | INT | Quantum Workstation + Quantum Cache + scroll 700 G | 5300 | tree | int 32, mp 600, mpRegen 6, cdrPct 0.3, spellShield 15, spellVamp 0.2 |  |
| Overclocked Divine Rig `overclocked-divine-rig` | L | ANY | Blue Screen Core + Overclock Heart + Kachi Wristband + scroll 1500 G | 5300 | tree | str 25, agi 25, int 25, attackDmg 60, hp 300, mp 300 |  |

## Boss components (drop on the ground at the boss)
Glowing pickup in rarity colour (rare = cyan, epic = violet, legendary = white core with crimson ring). The last-hitter's **team has 10 s priority**, then anyone; it disappears after 180 s. Components can be stashed and sold for 25% of their value; they cannot be bought.
| Component | Rarity | Boss · zone | Chance | Bonus | Used in |
|---|---|---|---|---|---|
| Adware Core `adware-core` | rare | Adware Overlord · Home Safe Zones | 50% | str 4, hp 150 | Adware Bulwark |
| Spyware Lens `spyware-lens` | rare | Spyware Stalker · Core Plaza | 50% | agi 5, evasion 0.05 | Spyglass Visor |
| Rootkit Shard `rootkit-shard` | rare | Rootkit Behemoth · Debug Wastes W/E | 60% | int 5, armorPen 3 | Rootkit Dagger |
| BIOS Fragment `bios-fragment` | epic | BIOS Wraith · Server Vault SE | 100% | str 4, agi 4, int 4, mp 150 | BIOS Codex |
| Overclock Heart `overclock-heart` | epic | Overclock Dragon · Top Arena | 100% | str 6, hp 250 | Dragon Heart PSU, Overclocked Divine Rig |
| Firewall Plate `firewall-plate` | epic | Firewall Colossus · Top Arena | 100% | str 5, armor 4 | Hydra Firewall |
| Hydra Lock Key `hydra-lock-key` | epic | Ransomware Hydra · Top Arena | 100% | int 5, magicResist 0.1 | Hydra Firewall |
| Kernel Spark `kernel-spark` | epic | Kernel Panic Avatar · Top Arena | 100% | agi 6, attackDmg 12 | Kernel Storm Core |
| Botnet Silk `botnet-silk` | epic | Botnet Queen · Top Arena | 100% | int 6, mp 200 | Botnet Swarm Rig |
| Zero-Day Edge `zero-day-edge` | epic | Zero-Day Phantom · Top Arena | 100% | agi 7, critChance 0.1 | Zero-Day Reaper |
| Leviathan Memory `leviathan-memory` | epic | Memory Leak Leviathan · Top Arena | 100% | int 7, mpRegen 3 | Botnet Swarm Rig |
| Blue Screen Core `blue-screen-core` | legendary | Blue Screen Titan · Core Plaza (centre) | 100% | str 8, agi 8, int 8 | Quantum Core Blade, Overclocked Divine Rig |

## Legendary (drop on death)
| Item | Cost | Bonus |
|---|---|---|
| Quantum Core Blade `quantum-core-blade` | 5200 | attackDmg 120, agi 15, str 10, critChance 0.3, critMult 2.6, lifesteal 0.2, trueStrike true |
| Overclocked Divine Rig `overclocked-divine-rig` | 5300 | str 25, agi 25, int 25, attackDmg 60, hp 300, mp 300 |

## Hero exclusives
| Item | Hero | Cost | Bonus | Skill upgrade |
|---|---|---|---|---|
| Crimson Katana Case `feudal-katana-case` | kachi-feudal | 3000 | attackDmg 30, hp 200, str 8 | Dash Slash +50% dmg, -30% cd |
| Arcane GPU Crystal `mage-arcane-crystal` | kachi-mage | 3000 | mp 300, mpRegen 3, int 10 | Overclock Storm +50% dmg, -20% cd |
| Smart Turret Firmware `engineer-smart-firmware` | kachi-engineer | 3000 | hp 250, armor 2, int 8 | Fan Turret +60% dmg, -25% cd |
| Fibre Optic Longbow `ranger-fibre-longbow` | kachi-ranger | 3000 | atkSpdPct 0.15, attackDmg 15, agi 8 | Fibre Arrow +40% dmg, -25% cd |
| Titanium PSU Gauntlets `brawler-titan-gauntlets` | kachi-brawler | 3000 | hp 350, armor 3, str 10 | PSU Slam +60% dmg, -30% cd |
| Zero-Ping Blade `shadow-zero-ping-blade` | kachi-shadow | 3000 | critChance 0.15, attackDmg 15, agi 10 | Blackout +40% dmg, -30% cd |

## Secrets
| Item | Tier | How | Bonus |
|---|---|---|---|
| Quantum Core `quantum-core` | s | evolving top boss kill | attackDmg 15, mp 200, agi 4, int 4 |
| Platinum Motherboard `golden-motherboard` | s | team's 8th boss kill | hp 300, mp 200, cdrPct 0.05, str 4, int 4 |
| Singularity Rig `singularity-rig` | 3 | Quantum Core + Kachi Battlestation (parts only) | attackDmg 120, atkSpdPct 0.2, critChance 0.3, critMult 2.5, lifesteal 0.15, armorPen 10, agi 20, str 8 |
| Founders Edition Board `founders-board` | 3 | Platinum Motherboard + Gold PSU + Ryzen CPU + hidden recipe 300 G | hp 700, mp 400, cdrPct 0.2, aura {radius:10,attackDmg:10,hpRegen:3}, spellShield 30, tenacity 0.3, str 10, int 10 |
| Dual GPU Bridge `dual-gpu-bridge` | 2 | RTX GPU + RTX GPU + Case Fan + hidden recipe 400 G | attackDmg 70, atkSpdPct 0.25, vsCreepPct 0.25, agi 10 |

## Consumables (Snack Bar)
| Item | Cost | Charges | Use |
|---|---|---|---|
| Thermal Paste Tube `thermal-paste-tube` | 100 | 3 (max 9) | Heal 240 HP over 8s. |
| Energy Drink `energy-drink` | 90 | 2 (max 9) | Restore 150 MP. |
| Antivirus Scan `antivirus-scan` | 150 | 1 (max 9) | Remove stun, slow, silence, root and debuffs. |
| Ward Cam `ward-cam` | 120 | 2 (max 9) | Reveal a 12m circle (incl. invisible) for 90s. |
| Overclock Chip `overclock-chip` | 200 | 1 (max 9) | +25% attack speed and True Strike (attacks cannot miss) for 15s. |
| Smoke Cache `smoke-cache` | 200 | 1 (max 9) | Invisible for 4s (breaks when you attack). |
| Recall Ticket `recall-ticket` | 100 | 1 (max 9) | Teleport to base after a 3s channel (cancelled by moving or damage). |
| Sentry Scanner `sentry-scanner` | 100 | 2 (max 9) | True-sight ward: reveals invisible enemies in 9m for 180s. |
| Debug Dust `debug-dust` | 150 | 1 (max 9) | Reveal enemy heroes within 10m for 10s (even invisible) and slow them 15%. |
| Safe Mode Boot `safe-mode-boot` | 250 | 1 (max 9) | Invulnerable for 2s: no damage, cannot be targeted. |
| Firewall Grenade `firewall-grenade` | 175 | 2 (max 9) | Slow enemies in a 4m zone by 35% for 4s. |

## Icons
Item art lives at `client/public/brand/items/<id>.webp`; the HUD falls back to vector art when a file is missing. Recipe scrolls share `recipe-scroll.webp`.
Missing art (new in v3): `sentry-scanner`, `debug-dust`, `safe-mode-boot`, `packet-sniffer`, `steel-chassis`, `pro-mousepad`, `cache-chip`, `tower-frame`, `speed-switches`, `neural-chip`, `titan-alloy`, `fiber-core`, `quantum-cache`, `tesla-capacitor`, `surge-hammer`, `cable-cleaver`, `lag-switch`, `kachi-wristband`, `mana-leech-drive`, `ddos-hammer`, `tesla-coil-array`, `titan-mainframe`, `ray-traced-reaper`, `neural-supercomputer`, `storm-cluster`, `adware-core`, `spyware-lens`, `rootkit-shard`, `bios-fragment`, `overclock-heart`, `firewall-plate`, `hydra-lock-key`, `kernel-spark`, `botnet-silk`, `zero-day-edge`, `leviathan-memory`, `blue-screen-core`, `spyglass-visor`, `adware-bulwark`, `rootkit-dagger`, `bios-codex`, `dragon-heart-psu`, `zero-day-reaper`, `hydra-firewall`, `kernel-storm-core`, `botnet-swarm-rig`, `quantum-core-blade`, `overclocked-divine-rig`, `recipe-scroll`.
