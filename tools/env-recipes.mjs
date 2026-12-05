// Writes client/public/models/props/parts/env-<prop>.json recipes (camps.js PROPS), "ready" from props/ready.json.
import fs from 'fs';
const D = 'C:/KACHI SERVER/kachi-arena/client/public/models/props/';
const ready = new Set(JSON.parse(fs.readFileSync(D + 'ready.json', 'utf8')));
const P = { fan: { frame: ['static'], blades: ['spin', { spin: 9 }], ledring: ['glow pulse', { blink: 1.2 }] }, heatsink: { base: [], fins: [] },
  ram: { board: [], heatspreader: [], ledbar: ['glow glitch blink', { blink: 2.5 }] }, cable: { coil: [], plug: ['sway', { sway: [0.35, 0.2] }] },
  pcb: { board: [], chip: ['hover, slow spin', { bob: [0.12, 0.27], spin: 0.6 }], chipglow: ['glow hover', { bob: [0.12, 0.27], blink: 1.6 }] },
  cap: { body: [], vent: ['glow pulse', { blink: 0.8 }] }, webcam: { body: [], lens: ['glow blink, looks around', { blink: 0.7 }] },
  rack: { frame: [], ledpanel: ['glow blink', { blink: 3.3 }] }, pump: { base: [], reservoir: [], coolant: ['glow pulse', { blink: 0.9 }], impeller: ['spin', { spin: 5 }] },
  wafer: { base: [], seams: ['glow pulse', { blink: 0.6 }], shard: ['float, spin', { bob: [0.2, 0.27], spin: 0.9 }] },
  pylon: { base: [], ring: ['float, spin, tilt', { bob: [0.1, 0.27], spin: 1.5 }], orb: ['float, pulse', { bob: [0.14, 0.27], blink: 1.4 }] } };
let n = 0;
for (const [k, parts] of Object.entries(P)) {
  const spec = { asset: `env-${k}`, note: 'Camp-border prop, assembled + animated per part by client/src/render/world/camps.js (instanced). ready mirrors props/ready.json.',
    parts: Object.entries(parts).map(([pn, [m, motion]]) => ({ name: pn, glb: `models/props/env-${k}-${pn}.glb`, ready: ready.has(`env-${k}-${pn}`), motion: motion || {}, ...(m ? { note: m } : {}) })) };
  fs.writeFileSync(D + `parts/env-${k}.json`, JSON.stringify(spec, null, 1)); n += spec.parts.filter((p) => p.ready).length;
}
console.log('ready parts', n, [...ready].filter((r) => r.startsWith('env-')).join(' '));
