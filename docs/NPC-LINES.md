# Shop NPC lines (owner 5 Dec)

Source of truth: client/src/render/npclines.js (bubble pools) -> tools/voice-manifest.mjs (manifest npcs section).
Bubbles: navy/cyan, 2-3 s above the head. Voiced lines marked (v:key) -> client/public/audio/voice/npc-<name>/<key>.ogg.
Voice: ElevenLabs eleven_v4, one premade library voice per NPC (never the Kachi clone), stability 0.4 / similarity 0.8 / style 0.5, 1 take, tools/voice-post.py tier 2 (-20 LUFS). Played only for the local player who opens the shop / buys / sells / walks away, 3D falloff from the NPC.
Pools: hi = approach greeting (bubble only) and shop-open talk; buy = approval reaction + sparkle; sell; bye = walked away after shopping.

## Mika (voice: Jessica - Playful, Bright, Warm)
- **hi**: Uy bossing! Snacks muna bago laban? (v:hi-1) / Potion before push, para sulit ang respawn! (v:hi-2) / Low HP? Dito ka muna, libre ang ngiti. (v:tip-1) / Pro tip: dalawang potion lagi sa bag, bossing. (v:tip-2) / Hello po! Ano pong order natin today? / Mana low? May blue drink ako dito. / Bawal mag-AFK sa pila, ha! / Below Gilmore price pati snacks namin! / Wag kang mag-alala, walang expiry ang potion ko. / Open every day, kahit may boss fight!
- **buy**: Thank you, bossing! Enjoy! (v:buy) / Sulit! Balik ka pag gutom ulit! / Salamat po! Ingat sa lane!
- **sell**: Sige, bibilhin ko 'yan! (v:sell)
- **bye**: Balik ka ha! (v:bye) / Ingat bossing, kain ka ulit!

## Jun (voice: Liam - Energetic, Social Media Creator)
- **hi**: Bossing! Anong parts natin today? (v:hi-1) / GPU check muna, tapos laban. (v:hi-2) / Damage build? Start ka sa sword parts. (v:tip-1) / Pro tip: armor muna kung puro physical ang kalaban. (v:tip-2) / Bagong dating, sealed pa ang box! / Walang bottleneck sa parts ko, promise. / Thermal paste? Joke lang, items lang dito. / Free PC assembling, pero ikaw ang mag-a-assemble ng build mo. / Ayan, tested and working lahat. / Compatible lahat ng parts ko sa build mo.
- **buy**: Thank you, bossing! Solid na build mo! (v:buy) / Ayos! Plug and play na 'yan! / Salamat! Tested 'yan, walang DOA.
- **sell**: Sige, bibilhin ko 'yan! (v:sell)
- **bye**: Balik ka ha! (v:bye) / Sige bossing, upgrade ulit next time!

## Ate (voice: Matilda - Knowledgable, Professional)
- **hi**: Hi bossing! Tulungan kita sa build mo. (v:hi-1) / Pin mo ang goal mo, ako bahala sa listahan. (v:hi-2) / Recipe scroll lang ang kulang, auto-combine na. (v:tip-1) / Tip: kumpletuhin mo muna ang isang item bago mag-iba. (v:tip-2) / Ano ang hero mo? May build guide ako para diyan. / Wag mong kalimutan ang boots, ha. / Planado ang build, panalo ang laban. / Huwag puro damage, bossing, kailangan mo rin mabuhay. / Type ko lang dito ang next part mo. / Sulit build, sulit laro!
- **buy**: Thank you, bossing! Isang step na lang! (v:buy) / Ayan, malapit na ang build mo! / Salamat! Galing ng pili mo!
- **sell**: Sige, bibilhin ko 'yan! (v:sell)
- **bye**: Balik ka ha! (v:bye) / Good luck sa build, bossing!

## Rico (voice: Chris - Charming, Down-to-Earth)
- **hi**: Pro builds lang dito, bossing. (v:hi-1) / Ready ka na sa tier three? (v:hi-2) / Pang-late game ang mga 'to, ipon muna. (v:tip-1) / Tip: isang malakas na item, mas sulit kaysa tatlong mahina. (v:tip-2) / Hinigpitan ko na lahat ng turnilyo. / Clean cable management, clean na laro. / Overclocked pero stable, parang ako. / Pag pro build, pro din dapat ang laro, ha. / Test ko muna, saglit lang. / May stress test na 'to, pasado.
- **buy**: Thank you, bossing! Pro build ka na! (v:buy) / Ayos! Halimaw na 'yan! / Salamat! Gamitin mo nang maayos, ha.
- **sell**: Sige, bibilhin ko 'yan! (v:sell)
- **bye**: Balik ka ha! (v:bye) / Sige, kita tayo sa late game!

## Lola (voice: Lily - Velvety Actress)
- **hi**: Halika, apo, tingnan mo ang flagship ko. (v:hi-1) / Pinakamagandang build, dito lang sa akin. (v:hi-2) / Apo, legendary items ay pinag-iipunan. (v:tip-1) / Payo ni Lola: huwag kang magmadali sa end game. (v:tip-2) / Pinupunasan ko pa ang showcase, saglit lang. / Noong panahon ko, isang core lang ang CPU. / Kumain ka na ba, apo? Bili ka muna ng item. / Ang flagship, parang lola, matibay at maaasahan. / Pinakamurang PC store sa universe, apo! / Ingatan mo ang mga gamit mo, ha.
- **buy**: Salamat, apo! Ingatan mo 'yan! (v:buy) / Ay, ang galing ng apo ko! / Thank you, apo! Bagay sa'yo!
- **sell**: Sige, bibilhin ko 'yan, apo! (v:sell)
- **bye**: Balik ka ha, apo! (v:bye) / Mag-iingat ka, apo!

## Paco (voice: Callum - Husky Trickster)
- **hi**: Psst, bossing! Rare stock, dito lang! (v:hi-1) / Bilang ko pa stocks, pero sige, tingin ka. (v:hi-2) / Rare components, pang-boss build 'to. (v:tip-1) / Tip: lumabas ka lang pag may kasama, delikado sa mid. (v:tip-2) / Limited stock, bossing, mabilis maubos. / Isa, dalawa, tatlo... ay, sige, bili ka na. / Original lahat, may resibo pa. / Malayo ang base, pero sulit ang lakad. / Walang tawad, pero may ngiti. / Ako ang pinakasulit na trader sa mid!
- **buy**: Thank you, bossing! Solid deal! (v:buy) / Ayos! Sulit ang lakad mo! / Salamat! Bawas isa sa stock!
- **sell**: Sige, bibilhin ko 'yan! (v:sell)
- **bye**: Balik ka ha! (v:bye) / Ingat sa daan, bossing!

