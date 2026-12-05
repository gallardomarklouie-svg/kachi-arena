# Post-process ElevenLabs takes into game files. Usage:
#   python tools/voice-post.py <in_dir> <out_dir_under_client/public/audio/voice> [--reverb] [--lufs=-16]
# in_dir holds takes named <key>-<n>.mp3 (e.g. D-1.mp3 D-2.mp3 D-3.mp3). Per take: trim silence, gentle compression,
# per-tier LUFS (attack -24, Q/W/E etc -20, errors -19, evolved -18, R/kill -16, D/F/taunt/announcer -14), optional light reverb (D/F/announcer), -> .ogg. Takes are ranked by loudness range + length (a real
# shout is loud and long); best becomes <key>.ogg, others <key>-2.ogg, <key>-3.ogg (random alternates in-game).
# Prints a FLAT warning when a D/F take is not clearly louder/longer than a calm read. Then run node tools/voice-manifest.mjs.
import sys, os, re, glob, json, subprocess
src, dst = sys.argv[1], sys.argv[2]; reverb_all = '--reverb' in sys.argv
lufs_force = next((float(a.split('=', 1)[1]) for a in sys.argv if a.startswith('--lufs=')), None)  # e.g. --lufs=-16 (Legends of IT taunts)
os.makedirs(dst, exist_ok=True)
def stats(f):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    lra = float(re.findall(r'LRA:\s+([\d.]+)', r)[-1]); I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
    dur = float(subprocess.run(['ffprobe', '-v', 'quiet', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
    return I, lra, dur
groups = {}
for f in glob.glob(os.path.join(src, '*.mp3')):
    key = re.sub(r'-\d+$', '', os.path.splitext(os.path.basename(f))[0]); groups.setdefault(key, []).append(f)
for key, fs in sorted(groups.items()):
    shout = key in ('D', 'F') or reverb_all
    lufs = -14 if (key in ('D', 'F', 'taunt', 'max') or reverb_all) else -16 if key in ('R', 'kill') else -18 if key.endswith('-evo') else -24 if key == 'attack' else -19 if key.startswith('err') else -20
    if lufs_force is not None: lufs = lufs_force
    ranked = sorted(fs, key=lambda f: (lambda I, lra, d: -(I + (d if shout else 0)))(*stats(f)))
    for i, f in enumerate(ranked):
        I, lra, d = stats(f)
        if shout and I < -22: print(f'FLAT? {f} I={I} dur={d:.1f}')
        chain = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,' \
                'acompressor=threshold=-18dB:ratio=2.5:attack=5:release=120'
        if shout: chain += ',aecho=0.8:0.6:60|120:0.25|0.15'
        chain += f',loudnorm=I={lufs}:TP=-1:LRA=11'
        out = os.path.join(dst, f'{key}.ogg' if i == 0 else f'{key}-{i + 1}.ogg')
        subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-i', f, '-af', chain, '-ar', '44100', '-c:a', 'libvorbis', '-q:a', '5', out], check=True)
        print(out, f'I={I} dur={d:.1f}')
