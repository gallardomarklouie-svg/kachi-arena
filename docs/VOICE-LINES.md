# Kachi Arena — voice lines (draft for owner review)

Delivery key: **[EXAGGERATED]** = over-the-top anime battle shout, long stretched vowels, reverb (D Awaken, F Super) · **[STRONG]** = loud, confident (R) · **[SHORT]** = quick, calm-confident (Q/W/E) · **[CHEER]** kill · **[DOWN]** death.

## Shared (all heroes)
- Kill [CHEER]: "UMUWI KA NA, BOSSING!!" · "Next customer, please!" · "Sulit 'yan, bossing!" · "Ayan, upgraded ka na sa respawn!"
- Taunt / big kill [CHEER]: "BOBO KA BAAAAA?!" · "'Di ka pasok sa budget ko!" · "Below Gilmore price 'yang galawan mo!"
- Streaks: 3 "Killing spree na, bossing!" · 5 "Mega sulit!" · 7 "Wicked sale!" · 9 "PINAKAMALAKAS SA UNIVERSE!" · ended "Ay, na-out of stock ang streak mo!"
- Death [DOWN]: "Ay… blue screen…" · "Teka lang, magre-restart ako…" · "Huhu, low battery…"
- Respawn: "Back online, bossing!" · Level 18: "MAX SPECS NA AKO!"
- Boss kill: "Boss na-patch na!" · Item built: "Build complete, sulit!"

## Feudal — The Crimson Blade (calm iaido duelist)
- Q: "Hiwa!" · W: "Subukan mo." · E: "Halika rito!"
- R [STRONG]: "Thousand Petal Cut!"
- D [EXAGGERATED]: "GISING NA ANG ESPADA KOOOOO!!"
- F [EXAGGERATED]: "THOUSAND SAKURA… REQUIEEEEEM!!"
- Kill: "Isang hiwa lang." · Death: "Hindi pa… tapos…"

## Mage — circuit-rune scholar
- Q: "Circuit bolt!" · W: "Protected ka na." · E: "Blink!"
- R [STRONG]: "Overclock Storm!"
- D [EXAGGERATED]: "FULL POWER, WALANG THROTTLE!!!"
- F [EXAGGERATED]: "KERNEL… OVERCLOOOOOCK!!"
- Kill: "Na-debug ka na." · Death: "Nag-overheat ako…"

## Engineer — playful tinkerer
- Q: "Turret, deploy!" · W: "Ingat, madulas!" · E: "Surge protect!"
- R [STRONG]: "Server Rack, incoming!"
- D [EXAGGERATED]: "TOOLBOX MODE, ACTIVATEEEED!!"
- F [EXAGGERATED]: "DATA CENTER… DEPLOOOOOY!!"
- Kill: "Na-fix ko na ang problema — ikaw 'yon." · Death: "Nasira ang build ko…"

## Ranger — cool sniper
- Q: "Fiber arrow!" · W: "Ping!" · E: "Hop!"
- R [STRONG]: "Gigabit Lance!"
- D [EXAGGERATED]: "LOCKED ON, WALANG LAG!!!"
- F [EXAGGERATED]: "ORBITAL… UPLIIIIINK!!"
- Kill: "Headshot, bossing." · Death: "Na-disconnect…"

## Brawler — loud hot-blooded fighter
- Q: "SLAM!" · W: "Sige, tira ka!" · E: "Hook!"
- R [STRONG]: "Overvolt Rampage!"
- D [EXAGGERATED]: "BOBO KA BAAAAA?! LAPIT KAAAA!!"
- F [EXAGGERATED]: "MELTDOWN… TITAAAAAN!!"
- Kill: "UMUWI KA NA, BOSSING!!" · Death: "Ouch… sulit pa rin…"

## Shadow — silent assassin
- Q: "Sa likod mo." · W: "…" (whisper: "Wala ako.") · E: "Shuriken."
- R [STRONG]: "Blackout."
- D [EXAGGERATED]: "ANG DILIM… AKIN NA KAYONG LAHAAAAT!!"
- F [EXAGGERATED]: "TOTAL… BLACKOOOOOUT!!"
- Kill: "Tahimik lang." · Death: "Nakita mo ako…?"

## Streak announcer (owner 5 Dec, v2 FUNNY): Adam - Radio Announcer, eleven_v4, stability 0.35, tags [booming announcer][shouting][funny|hyped][comedic pause], beat before the punchline, 3 takes, reverb; -14 LUFS, monster/ultra/godlike/rampage -13, beyond godlike -12 (escalating)
- First blood: "FIRST BLOOD! May unang nag-RMA, bossing!"
- 3: "SULIT SPREE! Tatlo na, wala pang warranty claim!" · 4: "DOMINATING! Parang 50% OFF, walang kalaban-laban!" · 5: "MEGA SULIT! Lima na! Sale pa more!"
- 6: "UNSTOPPABLE! Parang RTX 5090 na walang bottleneck!" · 7: "WICKED SALE! Ubos na ang stocks ng kalaban!" · 8: "MONSTER KILL! Grabe, pang-Kachi Friday ang pagwalis!"
- 9: "GODLIKE! PINAKAMALAKAS SA BUONG UNIVERSE!" · 10+: "BEYOND GODLIKE! Tama na, bossing, wala nang stock sa respawn!"
- Shut down: "SHUT DOWN! Na-OUT OF STOCK ang streak mo!"
- Multi: "DOUBLE KILL! Buy one, take one!" · "TRIPLE KILL! Bundle deal 'yan, bossing!" · "ULTRA KILL! Ultra sulit, ultra sakit!" · "RAMPAAAGE! Clearance sale, LAHAT KASAMA!"

## Hook names (code, no audio yet)
fx events carry `voice`; the client calls `globalThis.kaVoice(heroId, key, fx)` (vfx/android-fx.js):
- `D` on `awaken` = the hero's D [EXAGGERATED] line above.
- `D-end` on `aw-end` (new, short, tired): Feudal "Tapos na…" · Mage "Cooldown muna." · Engineer "Battery low…" · Ranger "Signal lost." · Brawler "Hingal… sulit!" · Shadow "…babalik ako."
- `F` on `timestop` (Mage, replaces Kernel Overclock): "CTRL… Z! FREEEEEZE!!"
- `swap` on `form-swap` (future Kitsune hero).

## Audio pipeline (5 Dec)
- Files: `client/public/audio/voice/<heroId>/<key>.ogg` (+ `<key>-2.ogg`, `-3.ogg` alternates), `announcer/<slug>.ogg` (slug of server announce text, e.g. `first-blood`). Keys: Q W E R D F D-end kill taunt death respawn max boss item.
- `python tools/voice-post.py <takes_dir> <out_dir> [--reverb]` = trim, gentle compression, -16 LUFS, light reverb on D/F (and announcer with --reverb), ranks takes, flags flat shouts. Then `node tools/voice-manifest.mjs` rebuilds the manifest.
- Client (`client/src/audio/audio.js`): Q/W/E/R/F on cast fx, D on awaken (delayed so the peak hits the reveal), kill/taunt + announcer from `announce` fx, death/respawn; 3D falloff + pan for heroes (45u), announcer global and queued; music ducks; Voice slider. Keys without files speak the text via speechSynthesis as a placeholder.
- Model/settings (generated 5 Dec, API): **eleven_v4** for all lines (works with the Kachi IVC clone `fKQv1axAXuZUga55eo86`; louder/more emotive than v3 in a test). Kachi: stability 0.3, similarity 0.8, style 0.7, speaker boost; grunts stability 0.5. Announcer: library voice "Adam - Radio Announcer" (`wBXNqKUATyqu0RtYt25i`), stability 0.4, tags `[booming, dramatic announcer][slow, powerful]`, 3 takes each, reverb in post.
- Emotion tags: Q/W/E `[calm, confident]` (Engineer `[playful]`, Ranger `[cool]`, Shadow `[whispers]/[cold]`, Brawler `[hot-blooded]`); evolved `[energetic, stronger]`; R `[confident, strong]`; D/F `[shouting][battle cry]` (+ personality tags); kill `[gleeful, taunting][laughs]`; death `[sad, deflated][sighs]`; attack efforts `[quiet][effort]`.
- Takes: 3 for R, D, F, kill and shared kill/taunt lines + announcer; best (loudest) = `<key>.ogg`, the rest are random in-game alternates.
- Loudness tiers (owner rule): attack -24 LUFS < Q/W/E/D-end/death/respawn -20 < evolved Q/W/E -18 < R/kill -16 < D/F/taunt/max/announcer -14 (checked, e.g. Brawler -24.3/-20.0/-18.2/-16.0/-13.9).

## D/F funny alternates (generated, Taglish, playful)
- Feudal D: "HANDA KA NA BANG MAHIWA, BOSSIIIING?! HAHAHA!" · "ANG ESPADA KO, MAS MATALIM PA SA PRESYO NAMIIIN!!" — F: "SAKURA SEASON NA... PARA SA RESPAWN MOOOO!!" · "ISANG LIBONG HIWA, ISANG BAYAAAAD!!"
- Mage D: "IQ KO 200, IKAW? LOADING PA RIIIN?! HAHAHA!" · "OVERCLOCKED NA AKO, IKAW NAKA-POWER SAVING MODE PAAAA!!" — F: "CTRL Z MO NGA BUHAY MO, BOSSIIING!!" · "FREEEEZE! PARANG PC MONG WALANG RAAAAM!!"
- Engineer D: "SINO NAG-INSTALL NG BUG? AH, IKAW PALAAAA!! HAHAHA!" · "TURNILYO LANG KULANG SA'YO, BOSSIIING!!" — F: "FULL DATA CENTER! IKAW NAKA-DIAL-UP PAAAA!!" · "WARRANTY VOID KA NA, BOSSIIIING!!"
- Ranger D: "KITA KITA KITA, WALANG TAGUAN, BOSSIIIING!!" · "PING KO 1MS, IKAW 999 PAAAA?!" — F: "MULA SA SPACE, HEADSHOT PA RIIIIN!!" · "UPLINK COMPLETE! UMUWI KA NA, BOSSIIIING!!"
- Brawler D: "BOBO KA BAAAAA?! SUNTUKAN NA LANG TAYOOOO!!" · "UMUWI KA NA, BOSSIIIING!! WALA KANG LABAAAAN!!" — F: "TITAAAAN MODE! LIPAD KA HANGGANG GILMOOOORE!!" · "MELTDOWN! PARANG PSU MONG FAKE, BOSSIIIING!!"
- Shadow D: "...nandito ako... sa likod mo... lagi... hehehe..." · "DILIIIM... WALA KANG MAKIKITA, KAHIT FPS MOOO!!" — F: "patay ang ilaw... patay ka rin... hehe..." · "BLACKOUUUUT! PATI MONITOR MO, NAMATAAAAY!!"
- Every hero also has: evolved Q/W/E (`Q-evo` …, base text, stronger read) and 4 quiet attack efforts (Hah!/Hup!/Tsk!/Hyah!, own hero, 1 in 4 swings).

## Error lines (owner 5 Dec; eleven_v4, `[playful, frustrated]`, 2 takes each, -19 LUFS; own hero only, 2.5 s cooldown per type)
- Not enough mana: "WALANG MANA, TEKA LANG BOSSING!!" · "Low batt pa ako, bossing!" · "Nagre-recharge pa, saglit!"
- On cooldown: "Hindi pa ready, bossing!" · "Loading pa…" — Out of range: "Ang layo naman, bossing!" — Invalid target: "Hindi pwede 'yan!"
- Inventory full: "Puno na bag ko!" — Not enough gold: "Kulang ang budget, bossing!"
- Hero-flavoured extra: Feudal cd "Hindi pa handa ang espada ko!" · Mage mana "Out of memory! Walang mana!" · Engineer cd "Nagco-compile pa, saglit lang!" · Ranger range "Out of range, kahit sniper ako!" · Brawler gold "KULANG ANG PERA, BOSSING!!" · Shadow target "...hindi pwede."
- Keys `err-mana/err-cd/err-range/err-target/err-full/err-gold`; hooked from `controls.js` err() and server `err` fx.
