// Builds client/public/audio/voice/manifest.json (texts = docs/VOICE-LINES.md). Run from repo root: node tools/voice-manifest.mjs
// files[] = takes found on disk (<dir>/<key>[-N].ogg|mp3). Empty files => client speaks the text with speechSynthesis (placeholder).
import fs from 'node:fs'; import path from 'node:path';
import { NPC_LINES } from '../client/src/render/npclines.js'; // shop NPC lines (docs/NPC-LINES.md)
const ROOT = path.resolve('client/public/audio/voice');
const SHARED = {
  kill: ['UMUWI KA NA, BOSSING!!', 'Next customer, please!', "Sulit 'yan, bossing!", 'Ayan, upgraded ka na sa respawn!'],
  taunt: ['BOBO KA BAAAAA?!', "'Di ka pasok sa budget ko!", "Below Gilmore price 'yang galawan mo!"],
  death: ['Ay… blue screen…', 'Teka lang, magre-restart ako…', 'Huhu, low battery…'],
  respawn: ['Back online, bossing!'], max: ['MAX SPECS NA AKO!'], boss: ['Boss na-patch na!'], item: ['Build complete, sulit!'],
};
const H = {
  'kachi-feudal': { Q: 'Hiwa!', W: 'Subukan mo.', E: 'Halika rito!', R: 'Thousand Petal Cut!', D: 'GISING NA ANG ESPADA KOOOOO!!', F: 'THOUSAND SAKURA… REQUIEEEEEM!!', kill: 'Isang hiwa lang.', death: 'Hindi pa… tapos…', 'D-end': 'Tapos na…' },
  'kachi-mage': { Q: 'Circuit bolt!', W: 'Protected ka na.', E: 'Blink!', R: 'Overclock Storm!', D: 'FULL POWER, WALANG THROTTLE!!!', F: 'CTRL… Z! FREEEEEZE!!', kill: 'Na-debug ka na.', death: 'Nag-overheat ako…', 'D-end': 'Cooldown muna.' },
  'kachi-engineer': { Q: 'Turret, deploy!', W: 'Ingat, madulas!', E: 'Surge protect!', R: 'Server Rack, incoming!', D: 'TOOLBOX MODE, ACTIVATEEEED!!', F: 'DATA CENTER… DEPLOOOOOY!!', kill: "Na-fix ko na ang problema — ikaw 'yon.", death: 'Nasira ang build ko…', 'D-end': 'Battery low…' },
  'kachi-ranger': { Q: 'Fiber arrow!', W: 'Ping!', E: 'Hop!', R: 'Gigabit Lance!', D: 'LOCKED ON, WALANG LAG!!!', F: 'ORBITAL… UPLIIIIINK!!', kill: 'Headshot, bossing.', death: 'Na-disconnect…', 'D-end': 'Signal lost.' },
  'kachi-brawler': { Q: 'SLAM!', W: 'Sige, tira ka!', E: 'Hook!', R: 'Overvolt Rampage!', D: 'BOBO KA BAAAAA?! LAPIT KAAAA!!', F: 'MELTDOWN… TITAAAAAN!!', kill: 'UMUWI KA NA, BOSSING!!', death: 'Ouch… sulit pa rin…', 'D-end': 'Hingal… sulit!' },
  'kachi-shadow': { Q: 'Sa likod mo.', W: 'Wala ako.', E: 'Shuriken.', R: 'Blackout.', D: 'ANG DILIM… AKIN NA KAYONG LAHAAAAT!!', F: 'TOTAL… BLACKOOOOOUT!!', kill: 'Tahimik lang.', death: 'Nakita mo ako…?', 'D-end': '…babalik ako.' },
  // 10 new heroes (docs/HEROES-NEW.md voice lines; Eleven v4 Kachi clone, 6 Dec)
  'kachi-firewall': { Q: 'Blocked!', W: 'Protected ka.', E: 'Scanning...', R: 'Lockdown Protocol!', D: 'AEGIS ONLINE, WALANG MAKAKALUSOOOT!!', F: 'FIREWALL... WAAAAALL!!', kill: 'Access denied, bossing.', death: 'Na-breach ako...' },
  'kachi-defrag': { Q: 'Ayusin natin!', W: 'Spin up!', E: 'Lapit kayo!', R: 'Head Crash!', D: 'MAX RPM, LINISIN ANG LAHAAAAT!!', F: 'DEEEEE-FRAAAAAG!!', kill: 'Organized na, bossing.', death: 'Bad sector...' },
  'kachi-cloud': { Q: 'Uploading!', W: 'Data burst!', E: 'Papunta na ako!', R: 'Server Mirror!', D: 'DATACENTER MEDIC, FULL BANDWIDTH NA!!', F: 'CLOUD... SYYYYNC!!', kill: 'Backed up na kita, bossing.', death: 'Connection lost...' },
  'kachi-kitsune': { Q: 'Tag!', W: 'Bantay ka.', E: 'Hehe, dito!', R: 'Nine-Tail Cache!', D: 'Kitsune mode~!', F: 'DUAL MONITOOOOR, DOBLE AKOOO!!', kill: 'Naloko ka, bossing~', death: 'Ay... nahuli ang buntot...' },
  'kachi-overclocker': { Q: 'Turbo!', W: 'Vent!', E: 'Slide!', R: 'Liquid Nitrogen!', D: 'VOLTAGE MAX, WALANG LIMIT!!!', F: 'OVERCLOCK... GAAAAAMBLE!!', kill: 'Benchmark: panalo.', death: 'Thermal shutdown...' },
  'kachi-rewind': { Q: 'Lash!', W: 'Save!', E: 'Grind!', R: 'Speedrun!', D: 'ANY PERCENT, WORLD RECORD PACE!!', F: 'LATENCY... REWIIIIIND!!', kill: 'GG, chat. Clip that.', death: 'Lag... lag talaga...' },
  'kachi-rgb': { Q: 'Ring!', W: 'Spotlight!', E: 'Dive!', R: 'Encore!', D: 'IDOL MODE, FULL BRIGHTNESS!!', F: 'RGB... OVERDRIIIIIVE!!', kill: 'Salamat sa panonood~', death: "Show's over..." },
  'kachi-sysadmin': { Q: 'Ping.', W: 'Denied.', E: 'Patched.', R: 'Forced restart!', D: 'ROOT ACCESS GRANTED, SUDO LAHAT!!', F: 'BLUE SCREEEEEN... OF DOOOOM!!', kill: 'Ticket closed.', death: 'Kernel panic...' },
  'kachi-clipboard': { Q: 'Sketch!', W: 'Cut... paste!', E: 'Undo!', R: 'Layer swap!', D: 'MASTERPIECE MODE, ON!!', F: 'CONTROL C... CONTROL VEEEEE!!', kill: 'Erased, bossing.', death: 'Unsaved work...' },
  'kachi-dronemaster': { Q: 'Strike!', W: 'Recon up.', E: 'Shields, team!', R: 'Carpet bomb!', D: 'COMMAND CORE, ALL UNITS, LAUNCH!!', F: 'BOTNET... SWAAAAARM!!', kill: 'Target down. Good job, squad.', death: 'Signal lost...' },
};
// keys = server announce text (server/src/sim/economy.js STREAK_NAMES / MULTI_NAMES)
const ANN = {
  'FIRST BLOOD': 'FIRST BLOOD! May unang nag-RMA, bossing!', 'KILLING SPREE': 'SULIT SPREE! Tatlo na, wala pang warranty claim!', DOMINATING: 'DOMINATING! Parang 50% OFF, walang kalaban-laban!', 'MEGA KILL': 'MEGA SULIT! Lima na! Sale pa more!',
  UNSTOPPABLE: 'UNSTOPPABLE! Parang RTX 5090 na walang bottleneck!', 'WICKED SICK': 'WICKED SALE! Ubos na ang stocks ng kalaban!', 'MONSTER KILL': 'MONSTER KILL! Grabe, pang-Kachi Friday ang pagwalis!', GODLIKE: 'GODLIKE! PINAKAMALAKAS SA BUONG UNIVERSE!',
  'BEYOND GODLIKE': 'BEYOND GODLIKE! Tama na, bossing, wala nang stock sa respawn!', 'SHUT DOWN': 'SHUT DOWN! Na-OUT OF STOCK ang streak mo!',
  'DOUBLE KILL': 'DOUBLE KILL! Buy one, take one!', 'TRIPLE KILL': "TRIPLE KILL! Bundle deal 'yan, bossing!", 'ULTRA KILL': 'ULTRA KILL! Ultra sulit, ultra sakit!', RAMPAGE: 'RAMPAAAGE! Clearance sale, LAHAT KASAMA!',
};
const ERRS = { 'err-mana': ['WALANG MANA, TEKA LANG BOSSING!!', 'Low batt pa ako, bossing!', 'Nagre-recharge pa, saglit!'], 'err-cd': ['Hindi pa ready, bossing!', 'Loading pa…'],
  'err-range': ['Ang layo naman, bossing!'], 'err-target': ["Hindi pwede 'yan!"], 'err-full': ['Puno na bag ko!'], 'err-gold': ['Kulang ang budget, bossing!'] };
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const takes = (dir, key) => {
  const d = path.join(ROOT, dir); if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d).filter(f => new RegExp(`^${key}(-\\d+)?\\.(ogg|mp3)$`).test(f)).sort().map(f => `${dir}/${f}`);
};
const entry = (dir, key, text) => ({ text: [].concat(text), files: takes(dir, key) });
const out = { heroes: {}, announcer: {}, npcs: {} };
for (const [h, lines] of Object.entries(H)) {
  const o = out.heroes[h] = {};
  for (const [k, t] of Object.entries(lines)) o[k] = entry(h, k, k === 'kill' ? [t, ...SHARED.kill] : k === 'death' ? [t, ...SHARED.death] : t);
  for (const k of ['taunt', 'respawn', 'max', 'boss', 'item']) o[k] = entry(h, k, SHARED[k]);
  for (const k of ['Q', 'W', 'E']) o[k + '-evo'] = entry(h, k + '-evo', lines[k]);
  for (const [k, t] of Object.entries(ERRS)) o[k] = entry(h, k, t);
  o.attack = entry(h, 'attack', ['Hah!', 'Hup!', 'Tsk!', 'Hyah!']);
}
// Legends of IT taunts (spec 3f10; original ElevenLabs library voices, -16 LUFS): heroes[<legend kind>].taunt
const LEGEND_TAUNTS = JSON.parse(fs.readFileSync(path.resolve('tools/legend-taunts.json'), 'utf8'));
for (const [k, lines] of Object.entries(LEGEND_TAUNTS)) out.heroes[k] = { taunt: entry(k, 'taunt', lines) };
for (const [k, t] of Object.entries(ANN)) out.announcer[k] = entry('announcer', slug(k), t);
for (const [n, pools] of Object.entries(NPC_LINES)) { const o = out.npcs['npc-' + n] = {}; for (const pool of Object.values(pools)) for (const l of pool) if (l.v) o[l.v] = entry('npc-' + n, l.v, l.t); }
fs.mkdirSync(ROOT, { recursive: true });
fs.writeFileSync(path.join(ROOT, 'manifest.json'), JSON.stringify(out, null, 1));
console.log('manifest written:', Object.keys(out.heroes).length, 'heroes,', Object.keys(out.announcer).length, 'announcer keys');
