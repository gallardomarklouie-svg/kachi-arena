# Owner spec (4 Dec): attributes, NPC shops, item system v3, level-scaled visuals

## 1. Hero attributes (Dota 1 model)
- Each hero has a PRIMARY attribute: STR (Brawler, Feudal?), AGI (Shadow, Ranger, Feudal), INT (Mage, Engineer). Decide per hero personality; document.
- Base STR/AGI/INT + growth per level.
- STR: +HP per point (Dota1: 19), +HP regen per point. AGI: +armor (1 per 7), +attack speed (1% IAS per point). INT: +mana per point (13), +mana regen per point.
- Primary attribute: +1 attack damage per point.
- +STATS pick = +2 all attributes (replace the old flat bonuses).
- HUD stats panel shows STR/AGI/INT with base + bonus (green).

## 2. Items v3
- Every item grants attribute and/or stats (STR, AGI, INT, damage, armor, attack speed, HP, mana, regen ...).
- Item "fit" by archetype (STR / AGI / INT items) is shown in the shop, but anyone can buy anything (mix & match).
- Passive item skills (orbs/procs): lifesteal, slow-on-hit, bash (% chance to stun), crit %, maim, mana burn, cleave (melee), chain lightning proc, evasion, spell shield.
- Active (clickable) items stay.
- Balance by level: cheap early items, expensive late; power curve tuned with balance-sim.

## 3. NPC shops (buy only when near the NPC)
- Shops are NPCs placed in the world; buying requires being within ~6 units of that NPC (server-validated). Click NPC / press B near it to open that NPC's list.
- NPCs at each team base:
  - Consumables vendor
  - Basic parts vendor (tier 1)
  - Recipe vendor (recipe scrolls for items that need a recipe)
  - Tier 3 vendor and Tier 4 vendor: show those items; if the item is built from parts (no purchasable recipe), the panel shows the build tree "what to buy/build at lower tiers" instead of a buy button.
- Some items need a recipe scroll, some combine from parts only.
- Outside shop: a neutral NPC somewhere mid/outer map (contested, both teams) selling rare components used for stronger tier 2/3/4 items.
- Auto-combine still works when you own all parts (+recipe if needed).
- Stash: if you buy while bag is full at base → stash; courier is out of scope.

## 3b. Selling, dropping, droppable legendary items
- Sell any item to any NPC vendor when near it: 50% of cost (100% within 10 s of buying, WC3 style); recipe scrolls sell for full.
- Drop items on the ground (drag out of the inventory or a Drop button / Alt+item key); dropped items show as glowing pickups; anyone may pick them up by right-clicking (walk to it), except normal items stay owner-bound for 60 s (anti-steal) — then free.
- "Cursed/legendary" droppable items: a few very strong items (e.g. 'Quantum Core Blade', 'Overclocked Divine Rig') that DROP ON DEATH where the holder dies; the killer or anyone can pick them up and owns it until they drop it or die. Shown on minimap with a pulsing marker; global announcement when picked up. Cannot be sold; disappear back to the shop/boss pool if left on the ground 120 s.

## 3c. Economy & XP study (Dota 1 / WC3 hero-arena / FoC research → our numbers)
Study and design, then simulate with balance-sim (gold/xp curves per minute, item timing):
- Gold sources: passive income per second, creep kill by tier (small/elite/area boss/top boss/titan), last-hit only vs shared, hero kill base + per victim level, assist gold split by nearby allies, first-blood bonus.
- Streaks (Dota 1 style): killing spree announcer (3 Killing Spree, 4 Dominating, 5 Mega Kill, 6 Unstoppable, 7 Wicked Sick, 8 Monster Kill, 9 Godlike, 10+ Beyond Godlike) — bounty on a hero grows with their streak; ending a streak pays the killer a shutdown bonus. Multi-kills (Double/Triple/Ultra/Rampage within ~12 s) with small bonuses. Announcer text banners (+ voice later).
- Death penalty: lose gold on death (e.g. unreliable gold % or level-based amount), respawn time by level, buyback option (cost scales with level/net worth) with cooldown.
- Comeback: losing team gets bonus kill gold/XP vs higher net worth enemies.
- XP: per-level XP table to 18; XP for creeps by tier, heroes by victim level, shared among heroes in radius; passive XP small; bosses big XP; catch-up XP for lower-level heroes.
- Show in HUD: gold (reliable/unreliable optional), net worth on Tab scoreboard, kill streak badge, "+gold" popups on kills.
- Write docs/ECONOMY.md with tables, formulas, research sources, and sim graphs (avg gold/xp per minute, level at 5/10/15/20 min, item timing for tier 2/3/4).

## 3d. 10 new Kachi heroes (total 16)
- Original Kachi variants with distinct personalities, roles and move patterns (no copies of existing characters).
- Primary attribute split across all 16 heroes roughly even: ~5 STR, ~6 AGI, ~5 INT; new 10 = e.g. 3 STR, 4 AGI, 3 INT (adjust after the first 6 are assigned).
- Each: full kit (Q/W/E/R, evolved Q/W/E, awaken D, super F, passive, combos, attack chain, BAT/attack point, statuses), Astra turnaround + splash + mask + thumbnail + 9 skill cards (closed-mouth smile rule), Tripo 3D + preset animations (Edge browser), choreography/VFX recipes, docs.
- Balance-sim with all 16: every hero 44–56%.

## 3e. Character life animations (all heroes, incl. the new 10)
- Personality idle: a unique idle pose per hero + occasional idle "fidget" actions every 6–12 s when standing still (e.g. Feudal adjusts katana, Mage twirls staff, Engineer spins wrench, Ranger checks bowstring, Brawler cracks knuckles, Shadow fades in/out) — blend seamlessly, never during combat.
- Kill cheer: on a hero kill the killer plays a short cheer/taunt (≤1.2 s, cancellable by any order) + small personal VFX; streak kills = bigger cheer.
- Death: a let-down / collapse animation (knees drop, fall) when killed, then fade; teammates nearby may do a short dismay reaction (optional).
- Victory/defeat poses on the end screen with the hero's model.
- Use Tripo free presets (Edge browser, 0 credits: cheer, defeat, idle variants, wave, victory) + code-layered motion; wire into units.js/actions.js state machine (idle → fidget → idle; kill → cheer; death → collapse).

- Same for MONSTERS: idle pose + idle fidgets per creep kind (sniff, scan, twitch, roar), a victory roar/taunt when a monster kills a hero, death collapse per body type, bosses get dramatic death sequences.

## 3f. Owner asset libraries found on this PC (use them; copy, never modify sources)
- C:\Project\Roblox Project\MonsterOrchard\vfx (textures, meshes\kits 82, meshes\pieces, mfrc flipbooks) + creature\out\*\aura_textures
- C:\Project\Roblox Project\MonsterOrchard\integration\kaykit-r22b-glb (42 GLB) and claude-kos\library\monster-orchard\staging\tree-resource-preview-20261010\assets\kaykit (257 files: trees/nature)
- C:\Project\Roblox Project\MonsterOrchard\items\out\props3d\src (62 props), plants\out (fruits/plants)
- Downloads zips: brackeys_vfx_bundle.zip, KayKit_Forest_Nature_Pack_1.0 (FREE + SOURCE), KayKit_Medieval_Hexagon_Pack_1.0_FREE, KayKit_ResourceBits_1.0_FREE, "SoulShroud Ultimate VFX Pack - V1.9", "Spell Effects (Free)" (188 MB), "Status Effects (Free)"
- Check each pack's licence file before shipping; extract into D:\kachi-tmp\libs (not C:), pick what fits the PC-Worth city + IT-monster style, optimise, list sources/licences in docs/ASSETS.md.

## 3f2. NPC vendors art (owner: "make sure the NPC is designed by Astra and Tripo")
- Each NPC (Vendor Mika – Snack Bar, Tech Jun – Parts Counter, Builder Ate – Build Guide Desk, Master Builder Lola – Flagship Builds, Pro Builder Rico – Pro Builds, outside rare-components trader, and any others) gets: an Astra turnaround (original PC-Worth staff characters in PC Worth uniforms with the official logo added later as a texture/decal, never AI-drawn; friendly closed-mouth expressions; distinct look per role) → Tripo 3D (Edge browser, rig + idle/wave/talk presets, 0-credit presets) → in-game with idle loop, a wave/greet when a player comes near, a nod when they buy.
- Their stall/counter is a proper 3D prop (Astra concept → Tripo, or KayKit/props3d library pieces): snack bar, parts counter with GPUs/RAM boxes, build-guide desk with monitor, flagship showcase with a PC tower, pro-builds bench, outside trader cart. Replace the current capsule + box placeholders.
- Astra thumbnail portrait per NPC for the shop window header.

## 3f3. Base Guardians (owner)
- Each team base has Guardian defenders (e.g. 2–3 per base, at the base entrance/plaza edge) that attack enemy heroes (and their summons) entering their range with long-range projectiles; they ignore neutral creeps.
- Behaviour (WC3/DotA tower style): range ~12–14u, priority = enemy hero attacking an allied hero > closest enemy; high damage that ramps on the same target; armor + magic resist; very high HP; slow regen; can't be killed early (invulnerable until X minutes or shielded while the base is healthy — design), destroyed guardians respawn after a long timer. Protects the base shops/NPCs from spawn camping.
- Server: units with owner:'guardian', team A/B, projectile attacks synced via the same atk/proj/hit events; included in snapshots; bots avoid enemy guardian range unless pushing with allies.
- Art: Astra concept (PC Worth themed sentinel — e.g. armored server-tower golem / cyber guardian with a turret arm, team-coloured red/navy accents, official logo applied as a decal, not AI-drawn) → Tripo 3D (Edge, rig + idle/attack presets) → idle hover/scan, charge-up + fire animation timed to the server attack point, hit-react, destroyed collapse; range circle shown when an enemy approaches.
- Document in docs/GAME-DESIGN.md and balance with balance-sim.

## 3f4. Awakening = Android Kachi transformation (owner)
- When D (Awaken) is cast, the hero TRANSFORMS into a humanoid ANDROID version of herself: ~1.3× size, cybernetic armor plates, glowing seams and core, visor eyes, hero-specific weapon upgraded into tech form (Feudal plasma katana, Mage holo-staff, Engineer mech arms, Ranger rail-bow, Brawler hydraulic gauntlets, Shadow phase blades). Same face/red-ponytail identity, closed mouth.
- Transformation sequence (~0.8 s, invulnerable during it): energy pillar, armor plates assembling on the body, flash, ground shockwave; reverse disassembly when it ends.
- While active: GRAND aura (hero colour + white-cyan energy, floating hex shards, ground rune circle, light pillar flicker), heavier footsteps, plus a passive AoE damage pulse around her every 1 s (radius ~4u, magic damage scaling with level/INT, small slow), shown as a visible pulse ring synced to server ticks.
- Server: awaken grants the aura-damage pulse + size/stat buff; snapshot flags awakened + 'aw-pulse' fx with radius.
- Art: Astra android concept + turnaround per hero (6 now, later the 10 new heroes) → Tripo 3D (Edge, rig + same preset clips) → kachi-<hero>-android.glb; client swaps model on awaken (crossfade/dissolve), swaps back at the end. Voice: exaggerated awaken line (docs/VOICE-LINES.md).
- Balance with balance-sim.

## 3g. Seamless locomotion ↔ attack blending (heroes and monsters)
- Crossfade run → attack (≈120–180 ms) and attack → run (≈150 ms) with no snaps, T-poses or foot pops; run cycle phase preserved when re-entering run.
- Smooth turn-to-target (rotation slerp, ≤0.15 s) before the attack point; no instant facing snaps.
- Deceleration: short stop blend (lean back) when the unit arrives in range; acceleration lean when starting to run.
- Attack-move / chasing: if the target walks out of range mid-backswing, blend straight into run (backswing cancel) instead of finishing the clip.
- Ranged heroes: allow upper-body aim while stepping (optional), otherwise stop-and-shoot with quick plant.
- Root motion stays zeroed; foot sliding minimised by scaling run clip speed to actual move speed.
- Same for monsters (code-driven walk/attack blends).
- Verify with frame strips of run→attack→run for one melee and one ranged hero.
- Owner bugs (5 Dec): (a) heroes sometimes stand in idle pose while dealing damage — every damage instance must have a visible swing/shot; between swings show a combat-ready stance, never plain idle; (b) dashes/leaps/backflips look like a BLINK (teleport) — server must move dash units over time (dash speed ~25–35 u/s with a travel duration) instead of one-tick jumps, and the client plays a dash clip/lean + motion trail/afterimages along the path; only true blink skills teleport (with a blink VFX at both ends).

## 4. Level-scaled visuals
- Owner (5 Dec): skill animations and projectiles must be GRAND, not mediocre — AAA MOBA/anime-game quality: layered effects (core + glow + trail + sparks + distortion/shockwave + ground decal + light flash), bigger readable silhouettes, anticipation (charge-up) → release → impact → aftermath, camera punch/hit-stop on big hits, screen-space speed lines on ultimates, unique colour language per hero; ranged projectiles with head, glowing core, ribbon trail, sparkle wake and a big impact bloom. Built from the owner's libraries (Spell Effects, Status Effects, SoulShroud, brackeys, MonsterOrchard vfx/aura). Review every skill with frame strips; anything that looks generic gets redone.
- The higher the hero level, the grander the attack and aura visuals: lvl 1-5 basic, 6-11 enhanced (bigger trails, more particles, light aura), 12-17 strong (glow on weapon, footstep sparks, bigger impacts), 18 max (full aura, signature colour flare, screen-impact on crits). Applies to melee swings and ranged projectiles. Uses the owner's own effect libraries (MonsterOrchard vfx + aura_textures + other libraries found).

## 3f5. Guardian Statue (owner 5 Dec, replaces 3 front guardians)
- ONE Guardian Statue per base, Dota-1 well style, placed BEHIND the NPC shop arc (shared/src/guardians.js), always invulnerable, range 19, fast fire (0.6 s), damage ramps on the same target; covers the whole base.
- Art TODO: Astra concept of a grand Kachi statue (stone/chrome monument of Kachi on a PC-tower pedestal, team-coloured energy core, glowing eyes that light up when firing; official logo only as a decal) → Tripo 3D (static, no rig) → models/props/guardian-statue.glb; firing = eyes/core charge flash + beam/orb projectile from the statue's hand/staff; idle = slow energy pulse.

## 3f6. Runes (owner 5 Dec, Dota-style power-up runes)
- Rune spots: 2 symmetric river/mid spots (equal distance from both bases) + 2 bounty spots near each side's jungle; power runes spawn every 2 min (first at 2:00), bounty runes every 3 min; a rune disappears when the next one spawns.
- Picking up: walk over / right-click; the effect is RANDOM from the pool (show the rune type only when it spawns? Dota shows type — owner wants random on pickup: show a "?" mystery rune that rolls on pickup, with a slot-machine flash).
- Pool (temporary 30–45 s): Haste (max move speed), Overclock (attack speed +80%), Double Damage (+100% base damage), Regeneration (full HP/MP regen over 5 s, breaks on damage), Invisibility (until attack/cast, 45 s), Illusion (2 illusions that deal 35% damage), Arcane (−30% cooldowns and mana cost), Shield (absorb barrier), plus Bounty = gold (scales with match time) + small XP to the picker and a little to allies.
- Statuses appear in unit.sts for auras (each rune buff gets its own aura colour/icon); global announcer line on pickup ("Overclock rune!"), Kachi voice line.
- Art: Astra concept per rune type + the mystery rune (floating glowing crystal/chip with hologram glyph, distinct colour per type, no yellow/gold) → Tripo 3D (static props) → models/runes/<type>.glb, spinning + bobbing + glow light; rune icons (Astra) for the HUD buff bar.
- Bots contest runes; balance-sim check.
- Owner refinement (5 Dec): there is a SET of specific rune spots around the map (e.g. 6–8 named spots, symmetric for fairness); each spawn picks a RANDOM spot from that set (power runes and bounty runes have their own spot sets). A visible COUNTDOWN shows when the next rune drops (HUD timer "Rune in 0:42" + a faint marker/countdown ring at each possible spot in the last 10 s, so players gather; the exact spot is revealed only at drop). Minimap ping + announcer when a rune drops.

## 3f7. Skill props as real 3D models (owner 5 Dec)
- Any skill that drops/summons/throws a physical object must use a proper Astra concept → Tripo 3D prop (no plain boxes/rectangles): e.g. Engineer Server Rack Drop (falling server rack with blinking LEDs + cables), Data Center Deploy fortress racks, Brawler slam debris/rock chunks, Ranger orbital satellite/beam emitter, Mage crystal shards/staff crystal, Feudal petal/slash props, Shadow shuriken/smoke canisters, ice/frost shards for slows, wall/firewall segments, drones, turrets (done: fan-turret), boss-drop components on the ground, runes, crater rocks/debris set (3–5 variants), statue projectiles.
- Audit actions.js/grand.js/props.js for every BoxGeometry/primitive used as a visible object and list them; replace each with a Tripo GLB (≤1 MB each, shared materials, instanced when repeated), keep the primitive as a loading fallback.

## 3f8. Unique auras & inscriptions (owner 5 Dec)
- Owner: auras/effects look template-like. Do a deeper pass through ALL owner libraries (MonsterOrchard vfx incl. vfx\out\meshes\kits (82) + pieces + mfrc flipbooks + creature aura_textures, Brackeys CC0, plus Spell Effects / Status Effects once the owner provides their licence) and pick more UNIQUE, cool inscriptions/sigils/runes/trails per hero and per status — no generic circles/rings where a distinctive pattern exists.
- Each hero gets a signature inscription set (ground sigil, weapon trail, aura motif) that appears consistently in her skills, auras, awaken and level-up; statuses get distinct, readable motifs.
- If library options run out, design custom inscriptions (Astra-generated flat glyph textures in the hero's motif: e.g. sakura crest for Feudal, circuit mandala for Mage, gear/blueprint for Engineer, crosshair/compass for Ranger, piston/hex-bolt for Brawler, glitch-pixel sigil for Shadow) as alpha textures.
- Side-by-side before/after sheets; no yellow/gold.
- Owner theme rule (5 Dec): skill objects should be PC PARTS / PC BUILDS wherever possible instead of generic ice/rocks/blocks. Examples: drop a whole PC build (tower with RGB fans) that smashes and SCATTERS into broken parts (GPU, RAM sticks, fans, PSU, cables, side-panel glass shards) with sparks; GPU-shaped projectiles; RAM-stick shuriken; cooler-fan saw blades; keyboard-key shrapnel; cable whips/hooks; monitor shockwave with a blue screen flash; SSD/NVMe blink trail; PSU explosion; motherboard-trace ground cracks instead of plain cracks. Tripo props: pc-tower (intact) + a shatter set of 8–12 part meshes (gpu, ram, fan, psu, ssd, cpu-cooler, side-glass shards, cables, keycaps) reused across skills with physics-style scatter (arc + bounce + settle + fade 6–10 s).

## 3f9. Every monster must be Astra+Tripo (owner 5 Dec)
- No procedural/placeholder monsters left. Currently missing GLBs: trojan-knight, overheat-golem, rootkit-behemoth, kernel-panic-avatar (generated in Tripo, not exported: ids hydra 7a8c8ff4, kernel 07cd4746, colossus 49136511, bios b2b19ea6 — check the account's Tripo history for trojan/golem/rootkit). Export (free), shrink ≤1.5 MB, install to client/public/models/creeps/<kind>.glb. Any future creep kind (and summons/illusions) follows the same rule. Add a test that fails if a CREEPS kind has no GLB.
- Owner monster animation checklist (5 Dec), EVERY monster kind incl. small ones: idle loop; idle taunt / howl / growl / roar variations every few seconds (per body type, with matching growl SFX); walk + run (run when chasing); a multi-step attack SEQUENCE (2–3 different attack moves cycling, e.g. swipe → bite → slam) synced to the server attack point; VISIBLE projectiles for any ranged monster (glowing bolts/spit/beams with trail + impact) from the right body part; hit flinch; death animation/motion (body-type specific; bosses multi-stage). Prefer Tripo rig + presets (walk/run/attack variants/roar/death) where the body supports a rig; otherwise code animation with the same states. Verify with frame strips per kind; add a checklist table per kind in docs/CREEPS.md (✓ per state).

## 3f10. Legends of IT bosses (owner approved 5 Dec)
- Concepts approved: D:\kachi-tmp\legends\{leather-jacket-gpu-king, turtleneck-visionary, steam-overlord (chest hole = numeral 3), window-emperor, rocket-baron, penguin-sage}.png. Original monster/android faces only (recognisable by outfit/props/jokes, never a real person's face).
- Tripo 3D (rig where humanoid) + full animation checklist (idle taunts, walk/run, 3-move attack sequence, visible projectiles, flinch, multi-stage death) + mechanics from the chat: GPU King raises armour when hit and summons "Founders Edition" drones; Turtleneck Visionary fake-death "one more thing" revive phase; Steam Overlord one ability always "coming soon", Summer Sale ult drains gold; Window Emperor pop-up minions + "Update & Restart" stun; Rocket Baron rides his rocket and is ALWAYS FLOATING/HOVERING above the ground (bobbing, exhaust flames, shadow on the ground beneath, dives and swoops; never touches the ground except his death crash), random speech-bubble buffs/debuffs; Penguin Sage forks into copies.
- Legendary bosses: special arena zones / rotating legendary spawn after 12:00, big rewards + unique components. Funny voice taunts (ElevenLabs, original voices). Balance with balance-sim.
- Owner floating rules: every floating element must REALLY float (separate meshes animated in code, not baked into the body): GPU King's orbiting GPU drones hover + orbit with bob; Rocket Baron's speech bubbles float/orbit around him; Window Emperor's loading-circle crown hovers above his head and spins; Penguin Sage's forked copies drift. Export these as separate Tripo props (or split meshes) so they can bob/orbit independently, with soft shadows on the ground.

## Art rule (owner 5 Dec): character/splash art = Astra-generated transparent PNGs
- All character splash arts (and any cut-out art) must be produced by Astra directly as RGBA PNG with a true transparent background (prompt: "transparent background, RGBA PNG, preserve fine hair strands and soft edges, no white halo"). Never cut out backgrounds with scripts (flood-fill / defringe / threshold) — those chipped the edges. If an existing white-background art must be converted, ask Astra to re-output it as a transparent PNG.
