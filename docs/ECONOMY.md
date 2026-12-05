# Economy & XP (PC WORTH: KACHI ARENA)

Owner spec s3c. Code: `server/src/sim/economy.js` (constants `ECON`), `shared/src/xp.js` (XP table), creep bounties in `shared/src/creeps.js` (unchanged values), shops/items in `shared/src/items.js` + `shared/src/shops.js`. Simulated with `node server/balance-sim.js N 3 econ` (bot-vs-bot, 3v3, 24-min score mode so every match runs the full clock).

## Research basis (Dota 1 / WC3 hero arena / FoC)
Reference values are the classic **DotA Allstars 6.x (WC3)** rules as documented by the community (PlayDota / Liquipedia "Dota 1" changelog pages, the DotA Allstars 6.8x in-game guide) plus our own FoC notes in `research/FOC-MECHANICS.md` (FoC = PC-arena hero game with kill-target matches, no lanes). The Dota 1 numbers below were taken from those references from memory and **should be re-checked against the 6.83/6.88 changelogs before quoting them externally**; our game uses its own scaled numbers anyway.

| Topic | Dota 1 (6.8x) | Kachi Arena | Why different |
|---|---|---|---|
| Starting gold | 603 (random +200) | 600 | same idea |
| Passive income | ~1 gold / 0.8 s (75/min) | 2 /s (120/min) | no lanes/creep waves: passive gold has to carry more |
| Creep bounty | last hit only, lane creeps 38-48, neutrals by camp | last hit only; small 15-25, medium 35-90, big 90-180, area boss 250-600, mini boss 700, top/evolving boss 600+, titan 800 + team 150 | values unchanged from `creeps.js` (zone gold multipliers 0.6-1.6) |
| Hero kill | 200 + 9 x victim level (+ streak) | 200 + 16 x victim level + streak bounty | short matches, fewer levels |
| Assist gold | split between nearby heroes, scaled by victim level | 50% of the base bounty split among allied heroes within 15 m | simple, predictable |
| First blood | +200 (old builds) | +150 to the killer | |
| Streak bounty on the victim | +60 per kill beyond 2, cap at 10 (Beyond Godlike) | same: 60 x (streak - 2), cap 480 | |
| Shutdown | ending a streak pays the streak bounty | same + "SHUT DOWN" banner | |
| Multi-kills (Double/Triple/Ultra/Rampage) | announcer only | +50 / +100 / +150 / +200, 12 s window | spec asked for small bonuses |
| Gold lost on death | 30 x level (unreliable) | 15 x level | no reliable/unreliable split (optional later) |
| Respawn | 4 x level s | 4 + 1 x level s (unchanged) | kill-target pacing |
| Buyback | 100 + level^2 x 1.5 + minutes x 15, ~6-7 min cd | same formula, 4 min cd | shorter matches |
| XP table | 200, 500, 900, 1400, 2000 ... 17000 at 18 | Dota 1 table x 0.5 (100 ... 8500 at 18) | matches 12-20 min |
| Hero kill XP | by victim level, shared in radius | (100 + 25 x victim level), split among killer + allies within 15 m | |
| Catch-up | kill XP bonus vs higher level victims | +10% per level the victim is above you (cap +50%); passive XP x(1 + 0.25 per level below the enemy average, cap x2) | |
| Comeback | (6.8x) team net-worth based bonus gold/XP | 5% of the net-worth gap (cap 500) split among killer + assisters; kill XP up to +50% | |

## Formulas (server/src/sim/economy.js)
```
bounty(victim)    = 200 + 16 * victim.lvl + streakBounty(victim.streakAtDeath)
streakBounty(s)   = s >= 3 ? min(480, 60 * (s - 2)) : 0
assist            = 0.5 * bounty (base, incl. streak) / allies within 15 m
comeback          = min(500, 0.05 * (victimTeamNW - killerTeamNW)) / (1 + assisters)   if positive
multi-kill bonus  = [0, 0, 50, 100, 150, 200][min(5, kills within 12 s)]
first blood       = +150
death loss        = min(gold, 15 * lvl)
buyback cost      = round(100 + lvl^2 * 1.5 + minutes * 15), cooldown 240 s
kill XP           = (100 + 25 * victimLvl) * (1 + min(0.5, gap/20000)) / (1 + assisters) * min(1.5, 1 + 0.1 * max(0, victimLvl - myLvl))
passive XP        = 2/s * min(2, 1 + 0.25 * max(0, enemyAvgLvl - myLvl))
net worth         = gold + full cost of bag + stash items (consumables at half)
```
Announcer (text banners now, voice later): 3 KILLING SPREE, 4 DOMINATING, 5 MEGA KILL, 6 UNSTOPPABLE, 7 WICKED SICK, 8 MONSTER KILL, 9 GODLIKE, 10+ BEYOND GODLIKE; DOUBLE / TRIPLE / ULTRA KILL / RAMPAGE; FIRST BLOOD; SHUT DOWN; BUYBACK; LEGENDARY picked up / dropped.
HUD: "+N G" popups for every bounty (cyan, red for losses), streak tag on the overhead bar, net worth + streak columns on the Tab scoreboard, BUYBACK button with cost/cooldown while dead.

## XP table (cumulative, shared/src/xp.js)
| Level | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| XP | 100 | 250 | 450 | 700 | 1000 | 1300 | 1600 | 2200 | 2700 | 3000 | 4100 | 4500 | 5200 | 5950 | 6750 | 7600 | 8500 |

Level 6 / 10 / 18 totals equal the old linear curve (1000 / 2700 / 8500), so skill timings stay balanced; the Dota shape makes 11-12 and 17-18 the slow steps.

## Simulation (24 bot matches, 3v3, 24-min score mode, `node server/balance-sim.js 24 3 econ`)
Average per hero; "gold earned" = start gold + passive + all bounties (before spending).

| min | gold earned (avg) | GPM | net worth | XP | XPM | level |
|---|---|---|---|---|---|---|
| 1 | 915 | 915 | 894 | 267 | 267 | 2.5 ## |
| 2 | 1368 | 684 | 1408 | 633 | 317 | 4.2 #### |
| 3 | 1976 | 659 | 2266 | 1215 | 405 | 6.2 ###### |
| 4 | 2619 | 655 | 3542 | 2014 | 503 | 8.2 ######## |
| 5 | 3315 | 663 | 4358 | 2493 | 499 | 9.1 ######### |
| 6 | 4080 | 680 | 5414 | 3010 | 502 | 10.0 ########## |
| 7 | 4831 | 690 | 6118 | 3531 | 504 | 10.9 ########### |
| 8 | 5567 | 696 | 6961 | 4061 | 508 | 11.7 ############ |
| 9 | 6282 | 698 | 7589 | 4586 | 510 | 12.5 ############# |
| 10 | 6942 | 694 | 8223 | 5077 | 508 | 13.2 ############# |
| 11 | 7553 | 687 | 8770 | 5545 | 504 | 13.9 ############## |
| 12 | 8166 | 680 | 9282 | 6036 | 503 | 14.5 ############### |
| 13 | 8699 | 669 | 9762 | 6449 | 496 | 15.0 ############### |
| 14 | 9116 | 651 | 10147 | 6784 | 485 | 15.4 ############### |
| 15 | 9412 | 627 | 10383 | 7045 | 470 | 15.6 ################ |
| 16 | 9661 | 604 | 10593 | 7271 | 454 | 15.8 ################ |
| 17 | 9895 | 582 | 10790 | 7486 | 440 | 16.0 ################ |
| 18 | 10083 | 560 | 10945 | 7667 | 426 | 16.2 ################ |
| 19 | 10292 | 542 | 11124 | 7864 | 414 | 16.4 ################ |
| 20 | 10533 | 527 | 11331 | 8083 | 404 | 16.5 ################# |
| 21 | 10754 | 512 | 11514 | 8287 | 395 | 16.7 ################# |
| 22 | 10942 | 497 | 11687 | 8465 | 385 | 16.8 ################# |
| 23 | 11089 | 482 | 11830 | 8613 | 374 | 16.8 ################# |
| 24 | 11269 | 470 | 11997 | 8790 | 366 | 17.0 ################# |

Graph (level by minute, from the table): each `#` = one level.

Level at 5 / 10 / 15 / 20 min: **9.1 / 13.2 / 15.6 / 16.5**. GPM ~660-700 in the first 10 min, falling to ~530 by minute 20; XPM ~500 early, ~400 by minute 20 (level 18 reached by many).

### Item timing (first time a hero holds an item of that tier)
| first item of tier | heroes reaching it | median minute |
|---|---|---|
| 2 | 99% | 4.4 |
| 3 | 37% | 8.4 |
| 4 | 8% | 8.7 |

Tier 2 lands around minute 4-5 for nearly everyone. Tier 3 (median ~8.5 min) is reached by about a third of heroes and tier 4 only by a few within 24 min: the bot build paths now spend on recipe scrolls and boss-contest trips, and tier 4 / fusion items need rare or boss components. That keeps tier 4 and legendaries a late / comeback goal, as intended.

## Balance (kill mode, `node server/balance-sim.js 300 3`)
Final run 5 Dec: 600 matches (3 x 200), 3v3 bots, items v3 + attributes + economy + statuses + boss components.

| Hero | Primary | Win % | hero-games |
|---|---|---|---|
| Kachi Ranger | AGI | 53.7 | 603 |
| Kachi Brawler | STR | 50.9 | 630 |
| Kachi Mage | INT | 46.7 | 584 |
| Kachi Engineer | INT | 46.5 | 563 |
| Kachi Feudal | STR | 46.4 | 619 |
| Kachi Shadow | AGI | 46.4 | 601 |

All six inside 44-56%. Avg match 16.8 min, ~38 kills (about half reach the time limit: invisibility now really hides heroes and boss contests slow the pace). Tuning made on the way (heroes.js, 5 Dec): Brawler HP 760->730, growth HP 90->72, dmg growth 4->3.3, armor growth 0.6->0.45; Shadow HP 640->790, dmg 57->68, BAT 0.95->0.8, armor 3->4, growth HP 68->72 / dmg 5->6; Mage HP 540->650, dmg 42->46, armor 2->3.5, MP regen 2.4->3, HP growth 62->68; Engineer HP 550->630, dmg 40->42; Ranger dmg 48->45.
