// Headless check of the announcer queue: fake AudioContext, real announcer durations from the .ogg files.
import fs from 'node:fs'; import { execSync } from 'node:child_process';
const dir = 'client/public/audio/voice/';
const dur = f => +execSync(`ffprobe -v quiet -show_entries format=duration -of csv=p=0 "${dir + f}"`).toString();
const node = () => ({ connect: n => n, gain: { value: 1, setTargetAtTime() {}, cancelScheduledValues() {} }, pan: { value: 0 } });
class AC { constructor() { this.currentTime = 0; this.sampleRate = 8000; this.destination = node(); }
  createGain() { return node(); } createStereoPanner() { return node(); } createBuffer() { return { getChannelData: () => new Float32Array(8000) }; }
  createBufferSource() { const s = { ...node(), start() { setTimeout(() => s.onended?.(), s.buffer.duration * 1000); } }; return s; }
  decodeAudioData(b) { return Promise.resolve({ duration: b.duration }); } }
globalThis.window = { AudioContext: AC }; globalThis.localStorage = { getItem: () => null, setItem() {} };
globalThis.document = { getElementById: () => null };
globalThis.fetch = async u => u.endsWith('manifest.json') ? { json: async () => JSON.parse(fs.readFileSync(dir + 'manifest.json')) }
  : { arrayBuffer: async () => ({ duration: dur(u.replace('/audio/voice/', '')) }) };
const audio = await import('../client/src/audio/audio.js');
const t0 = performance.now(), log = [];
const { A } = audio._annTest; A.log = (ev, txt) => log.push(`${((performance.now() - t0) / 1000).toFixed(2)}s ${ev.padEnd(5)} ${txt}`);
audio.onSnap({ fx: [] }, 'p'); // no-op before init
const AC0 = window.AudioContext; // init via attach-less path
await import('../client/src/audio/audio.js').then(m => m._annTest);
// init: call the module's internal init through onSnap guard -> emulate by creating ctx
const { S } = audio._annTest; S.ctx = new AC0(); S.master = S.ctx.createGain(); S.voice = S.ctx.createGain(); S.music = S.ctx.createGain();
audio._annTest.V.man = JSON.parse(fs.readFileSync(dir + 'manifest.json'));
for (const [i, t] of ['FIRST BLOOD', 'DOUBLE KILL', 'KILLING SPREE', 'TRIPLE KILL', 'DOMINATING'].entries()) setTimeout(() => { log.push(`${((performance.now() - t0) / 1000).toFixed(2)}s fire  ${t}`); audio.announce(t); }, i * 200);
await new Promise(r => { const iv = setInterval(() => { if (!A.playing && !A.q.length && performance.now() - t0 > 1500) { clearInterval(iv); r(); } }, 100); });
console.log(log.join('\n'));
