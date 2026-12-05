# Asset QA (Tripo models in game)

Pass 1: 5 Dec 2026. QA server copy on :7481 (client/dist), headless Chrome. Screenshots in `D:\kachi-tmp\qa\`.
Checked 49 GLBs in client/public/models (21 creeps, 12 heroes, 6 NPCs, 10 props). public/models and dist/models are in sync.

## Clean checks (no action)
- Textures: every GLB has an embedded WebP base colour. None missing.
- Yellow/gold: textures scanned for yellow/gold pixels (hue 32-65 deg, sat/val > 0.35): 0% on all 49 (max 0.1% loot-chest-lid). Loot chest tier colours are white / cyan / red, trim2 grey / blue / purple. No gold.
- Pivots: all GLBs are centred on X/Z with the bottom at y=0 (quantized node offset). Game code re-normalises the height anyway.
- Part recipes (models/props/parts/*.json): none has `"ready": true`, and none of their `glb` files exist on disk yet. So no primitive is shown where a Tripo part is already installed. ready.json lists the 9 loot-chest files and matches what is on disk.
- Loot chest (all 3 tiers, closed and open): Tripo base, lid, trim, core and holder all load and sit correctly. See `chest-front.png`, `chest-side.png`.

## Issues

| # | Asset | Problem | Suggested fix | Screenshot |
|---|---|---|---|---|
| 1 | creeps/malware-mite | Flat model (2.3 x 1.1 x 2.5 m footprint) scaled by height 1.1 (`KIND_H` in render/creeps.js). Each mite covers more ground than its camp leader, Trojan Knight. | Code (assembler): set `KIND_H['malware-mite']` to about 0.55, or scale small creeps by their largest dimension instead of height. | `camp-t2-a1.png` |
| 2 | creeps/popup-swarm | A single thin window (0.98 x 0.90 x 0.40 m) at 0.9 m tall. From the top-down camera you see its edge, so it is close to invisible at the t1 camp centre. It is one window, not a "swarm". | Code: raise `KIND_H['popup-swarm']` to about 1.6 and tilt the model back about 30 deg toward the camera. Art: a 3-window Tripo set would fit the name. | `camp-t1-a1.png` |
| 3 | creeps/glitch-bug | 0.8 m tall: a speck at camp zoom, smaller than one hero foot. | Code: `KIND_H['glitch-bug']` about 1.1. | `camp-t1-a1.png` |
| 4 | Static creeps and NPCs (14 creeps, 6 NPCs) | About 45k triangles each: the Tripo default with no decimation. A full map has more than 25 camp units, so over 1M triangles. Rigged creeps and heroes are 10-20k. | Tripo agent: export at 10-15k (or decimate with gltf-transform `simplify`) for adware, bios-wraith, botnet-queen, glitch-bug, guardian, kernel-panic-elemental, malware-mite, memory-leak, overclock-dragon, popup-swarm, ransomware-hydra, rootkit, spyware, zero-day and npc-*. Glitch-bug and mite matter most (many on the map). | none |
| 5 | City and camp props (store-shell, shop-counter, store-podium, billboard, tower-crane, holo-pylon, instanced boxes in instparts) | Still code primitives: flat black or dark boxes near camps (mini-a, t3f-a), the base shop, and the legend area. They read as untextured black cubes and hide some creeps (the mini-a mites are behind them). Expected until the Tripo parts land. | Install the recipe GLBs and set `ready: true` per part. Priority: the dark boxes near camps (instanced crates or racks), then shop-counter and store-podium at base. | `camp-mini-a.png`, `camp-t3f-a.png`, `store-A.png`, `legend-portal.png` |
| 6 | props/loot-chest-trim (all tiers) | Trim depth is 0.38-0.44 m and is placed at z=0 inside a base that is 0.8 m deep, so it is hidden in the closed chest. You only see thin wires once the lid opens. Rare and legendary closed chests look the same as common, apart from the gem and floor glow. | Code (lootchest.js): put the trim at the front face (z of about 0.4) or scale its depth to 0.82 so the tier trim shows. | `chest-front.png` |
| 7 | Skinned creeps (trojan-knight, firewall-sentinel, overheat-golem, ransomware-brute, blue-screen-titan, kernel-panic-avatar) | No visual fault. Their geometry bounds are about 2x the posed size (bind-pose bbox), so any bbox-based sizing or culling on them is unreliable. | Note for the assembler. Use the skeleton or posed `Box3.setFromObject(model, true)` if anything sizes from them. | none |

Trivial data fixes made this pass: none needed (ready.json and the recipe scales are consistent).

Rerun: `node D:\kachi-tmp\qa\run\cap.mjs` (game shots, needs a server on :7481); `node D:\kachi-tmp\qa\chest\shot.mjs` (chest harness, needs `node D:\kachi-tmp\qa\chest\serve.mjs` on :7482).
