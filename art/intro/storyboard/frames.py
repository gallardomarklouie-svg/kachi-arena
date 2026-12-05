"""Astra storyboard frames for the intro (docs/INTRO-CINEMATIC.md).
usage: python frames.py <wave 1|2> ; frames already on disk are skipped.
wave 1 = frames with no in-sequence anchor; wave 2 = frames that use the shot's start frame (or anchor) as continuity ref."""
import os, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.abspath(__file__))
SPLASH = r"C:\KACHI SERVER\kachi-arena\client\public\brand\splash"
MON = r"D:\kachi-tmp\monsters2"
KF = r"C:\KACHI SERVER\kachi-arena\art\intro\keyframes"

STYLE = ("STYLE: one cinematic widescreen film frame, 16:9 landscape, 1920x1080, semi-realistic anime MOBA cinematic style, "
         "big-studio game-trailer lighting, dramatic rim light, volumetric glow, particles, depth of field. Setting: a futuristic "
         "navy cyber city and its glowing circuit arena at night (navy sky, cyan circuit lines). Every hero is the SAME red-haired "
         "girl 'Kachi' in the hero outfit from her reference image: keep her EXACT face, red eyes, very long bright-red high ponytail, "
         "outfit, weapon and colours on-model. Kachi ALWAYS has a gentle closed-mouth smile or calm determined look with MOUTH CLOSED - "
         "never open mouth, no teeth, no shouting, even mid-strike. Teen-rated modest outfits. Palette: navy, red, white, cyan, violet. "
         "NO yellow, NO gold, NO orange, NO amber. No text, letters, numbers, logos, UI or watermark. Original design - do not copy any "
         "existing game, film, anime or real person.")

def hero(n): return os.path.join(SPLASH, n + '.png')
def mon(n): return os.path.join(MON, n + '.png')
def kf(n): return os.path.join(KF, n + '.png')

# (shot, frame, wave, refs, description). Continuity ref (start frame or anchor) is listed first where used.
F = [
 ('sh01', 'a-start', 0, [], 'EXISTS n1-calm'),
 ('sh01', 'b-mid', 2, ['sh01/a-start', hero('mage')], "Same scene and camera as the first reference, 1.5 s later, camera has drifted closer: Kachi Mage on the rooftop edge turns her head over her shoulder toward the city centre, a single cyan glitch pulse ripples through the city lights, half the windows flicker off, her ponytail lifts in a sudden gust."),
 ('sh01', 'c-end', 2, ['sh01/a-start', hero('mage')], "Same location as the first reference, tighter medium close-up on Kachi Mage's face in profile, calm and alert, mouth closed; in the sky behind her a jagged cyan-violet glitch crack tears open the clouds like a broken screen, light from it washing over her face."),
 ('sh02', 'a-start', 1, [mon('blue-screen-titan')], "Street-level ultra-wide low angle in the navy cyber city: the ground and towers shake, a road splits open with cyan light pouring out, and the very top of a giant cracked CRT monitor head (the Blue Screen Titan from the reference, angry cyan face just starting to glow) is rising up behind the skyline between two towers. Dust, falling glass shards, drones scattering."),
 ('sh02', 'b-mid', 0, [], 'EXISTS n2-titan-rise'),
 ('sh02', 'c-end', 2, ['sh02/b-mid', mon('blue-screen-titan')], "Extreme close-up push-in on the Blue Screen Titan's cracked monitor face from the first reference: the angry cyan face flares blinding bright, cracks spreading across the glass, sparks and cables whipping, violet lightning behind. It fills the frame and stares straight into the lens."),
 ('sh03', 'a-start', 1, [hero('feudal'), hero('brawler'), hero('ranger'), hero('mage')], "Arena plaza at night, low angle: four Kachi heroes drop from the sky and land at the same moment in dramatic superhero landings, one knee and one fist on the ground, cyan shockwave rings and cracked circuit tiles under each: Kachi Feudal (katana sheathed at hip), Kachi Brawler (gauntlets), Kachi Ranger (bow on back), Kachi Mage (staff). Debris kicked up, the Titan's huge dark silhouette far in the background."),
 ('sh03', 'b-end', 0, [], 'EXISTS s1-titan'),
 ('sh04', 'a-start', 1, [hero('brawler'), mon('blue-screen-titan')], "Wind-up: Kachi Brawler at the left third, side view, spins a braided red-white power cable overhead like a lasso (Cable Hook skill), the cable crackling with cyan electricity; the Blue Screen Titan towers in the right background raising its fist. Low angle, dust swirling around her feet."),
 ('sh04', 'b-mid', 2, ['sh04/a-start', hero('brawler'), mon('blue-screen-titan')], "Same scene as the first reference, impact moment: the braided power cable has wrapped around the Titan's giant wrist and Kachi Brawler yanks back hard with both gauntlets, heels digging trenches into the tiles, electric sparks exploding along the taut cable, the Titan pulled off-balance and stumbling forward."),
 ('sh04', 'c-end', 2, ['sh04/a-start', hero('brawler'), mon('blue-screen-titan')], "Same scene as the first reference: Kachi Brawler leaps and smashes both hydraulic gauntlets into the ground (PSU Slam): a huge circular cyan-white shockwave and a crater of flying circuit tiles explode outward, the Titan's knee buckling at the edge of the blast. Impact frame: bright flash, radial speed lines, debris frozen mid-air."),
 ('sh05', 'a-start', 1, [hero('ranger'), mon('blue-screen-titan')], "Over-the-shoulder close shot behind Kachi Ranger kneeling on a ruined ledge, drawing her long bow to full draw, a long beam arrow of pure cyan light charging on the string (Gigabit Lance), energy rings forming along the arrow, her ponytail lifting from the charge. Far ahead, the Blue Screen Titan's monitor face, small and in focus."),
 ('sh05', 'b-mid', 2, ['sh05/a-start', hero('ranger'), hero('mage')], "Wide side view of the same battlefield: Kachi Ranger on the left ledge has released a map-crossing cyan beam arrow, and Kachi Mage on the right floats in the air firing a circuit bolt from a spinning rune circle (Circuit Bolt); the two cyan beams converge toward the Titan off-screen right. Air distortion, light streaks."),
 ('sh05', 'c-end', 2, ['sh05/a-start', mon('blue-screen-titan')], "Impact close-up: the converged cyan beam smashes into the Blue Screen Titan's monitor face; the glass shatters in a starburst of cyan light and glass shards, the angry face glitches into static, the Titan's head snapping back. Bright impact flash frame."),
 ('sh06', 'a-start', 1, [hero('feudal'), mon('blue-screen-titan')], "Kachi Feudal mid-air at the centre of frame throws a long glowing crimson silk ribbon (Crimson Ribbon skill) that snakes forward and coils around the Titan's giant forearm; the ribbon glows red with circuit patterns. Dynamic Dutch angle, wind, embers."),
 ('sh06', 'b-mid', 2, ['sh06/a-start', hero('feudal')], "Same scene as the first reference: Kachi Feudal dashes along the ribbon line at blinding speed (Dash Slash) - a red-white streak with three ghost afterimages of her behind, katana drawn low at her side, sparks trailing, motion-blurred background."),
 ('sh06', 'c-end', 2, ['sh06/a-start', hero('feudal'), mon('blue-screen-titan')], "Same scene as the first reference, impact: a huge red-white crescent slash arc cuts across the Titan's forearm armour, a burst of crimson energy petals and sparks explodes from the cut, Kachi Feudal frozen just past the cut in a follow-through pose, blade extended, closed-mouth confident smile."),
 ('sh07', 'a-start', 1, [hero('firewall'), hero('engineer'), hero('kitsune')], "The rival team arrives: on the far side of the arena, three Kachi heroes with a navy-blue aura and navy banners land: Kachi Firewall in front planting her hex shield, a glowing cyan hex dome forming over them (Lockdown Protocol); Kachi Engineer behind dropping a humming server rack from the sky (Server Rack Drop); Kachi Kitsune with nine foxfire tails beginning to orbit. Wide shot, they face the camera, calm closed-mouth smiles."),
 ('sh07', 'b-mid', 2, ['sh07/a-start', hero('kitsune'), hero('firewall')], "Same arena: Kachi Kitsune (red team, red aura) leaps from the left unleashing nine glowing foxfire tails (Nine-Tail Cache) that whip toward Kachi Firewall (navy team, navy aura) on the right, who braces behind her hex shield; foxfire tails hit the hex barrier in a shower of red and cyan sparks."),
 ('sh07', 'c-end', 0, [], 'EXISTS s5-clash'),
 ('sh08', 'a-start', 1, [hero('shadow'), hero('engineer')], "Blackout: the arena lights cut out, almost total darkness, only cyan circuit lines on the floor and violet light; Kachi Engineer (navy team) looks around alert beside her fan turret; behind her, barely visible, the violet glowing eyes and outline of Kachi Shadow emerging from the darkness, twin blades low."),
 ('sh08', 'b-mid', 2, ['sh08/a-start', hero('shadow')], "Same dark scene: Kachi Shadow blinks in a burst of violet pixel glitch (Backstab Blink) and throws a spinning glowing violet pixel shuriken (Glitch Shuriken) straight past the camera; her afterimage dissolving in pixels behind her."),
 ('sh08', 'c-end', 2, ['sh08/a-start', hero('shadow'), hero('engineer')], "Same dark scene, impact: a single violet X-shaped slash flash lights the whole frame for an instant, Kachi Shadow crouched in a follow-through pose behind Kachi Engineer, whose surge-protector barrier shatters into cyan hexagon shards. High contrast, violet and cyan."),
 ('sh09', 'a-start', 2, ['sh09/b-mid', hero('brawler'), hero('firewall')], "Same arena as the first reference, one second earlier: both teams crouch and launch into the air toward each other from opposite sides, Team RED (Brawler, Kitsune) on the left, Team NAVY (Engineer, Firewall) on the right, while high above the Titan raises its giant fist, lightning gathering around it. Ground cracking under their launch."),
 ('sh09', 'b-mid', 0, [], 'EXISTS n3-cliffhanger'),
 ('sh09', 'c-end', 2, ['sh09/b-mid'], "Same moment as the first reference, extreme slow-motion close-up from directly below: the Titan's giant fist fills the top of the frame inches above the heroes, both teams' weapons a hand's width from contact in the centre, debris and droplets frozen in the air, cyan lightning arcing. Absolute tension, nobody has hit yet."),
 ('sh10', 'a-start', 2, ['sh10/b-mid', hero('feudal')], "Same character and lighting as the first reference, half a second earlier: medium shot, Kachi Feudal crouched low on the arena floor gripping the katana at her hip, beginning to draw it, the blade edge starting to glow red-white, eyes locked on the camera, closed-mouth smile; embers and violet lightning behind."),
 ('sh10', 'b-mid', 0, [], 'EXISTS n4-slash'),
 ('sh10', 'c-end', 2, ['sh10/b-mid', hero('feudal')], "Same character as the first reference, final frame: the glowing red-white katana edge sweeps diagonally from top-left to bottom-right right across the camera lens, so close it fills the frame as a blazing diagonal streak of red-white light with sparks; Kachi only visible as a blurred red silhouette behind the blade."),
]

EXIST = {'EXISTS n1-calm': 'n1-calm', 'EXISTS n2-titan-rise': 'n2-titan-rise', 'EXISTS s1-titan': 's1-titan',
         'EXISTS s5-clash': 's5-clash', 'EXISTS n3-cliffhanger': 'n3-cliffhanger', 'EXISTS n4-slash': 'n4-slash'}

def path(shot, fr): return os.path.join(ROOT, shot, fr + '.png')

def job(item):
    shot, fr, wave, refs, desc = item
    d = os.path.join(ROOT, shot); os.makedirs(d, exist_ok=True)
    out = path(shot, fr)
    if os.path.exists(out): return f'{shot}/{fr} skip'
    names, args = [], []
    for r in refs:
        src = path(*r.split('/')) if '/' in r and not os.path.isabs(r) else r
        n = ('ref-' + r.replace('/', '-') + '.png') if src != r else os.path.basename(r)
        shutil.copy(src, os.path.join(d, n)); names.append(n); args += ['-i', n]
    cont = ' The FIRST reference image is the previous frame of this same shot: keep its exact location, lighting, colour grade and character designs for continuity.' if refs and '/' in refs[0] and not os.path.isabs(refs[0]) else ''
    prompt = (f"Use your image generation tool. Reference images attached: {', '.join(names)}.{cont}\nSHOT FRAME: {desc}\n{STYLE}\n"
              f"Save the result as {fr}.png (1920x1080, 16:9) in the current folder.\n")
    open(os.path.join(d, fr + '.txt'), 'w', encoding='utf8').write(prompt)
    with open(os.path.join(d, fr + '.log'), 'w', encoding='utf8') as log:
        subprocess.run([shutil.which('codex'), 'exec', '-m', 'gpt-6.2-astra', '--skip-git-repo-check', '-s', 'workspace-write', '-C', d, *args, '-'],
                       input=prompt.encode('utf8'), stdout=log, stderr=subprocess.STDOUT, shell=False)
    return f'{shot}/{fr} ' + ('OK' if os.path.exists(out) else 'FAILED')

if __name__ == '__main__':
    wave = int(sys.argv[1])
    for shot, fr, w, refs, desc in F:  # copy existing anchors in
        if w == 0:
            os.makedirs(os.path.join(ROOT, shot), exist_ok=True)
            if not os.path.exists(path(shot, fr)): shutil.copy(kf(EXIST[desc]), path(shot, fr))
    todo = [x for x in F if x[2] == wave]
    with ThreadPoolExecutor(8) as ex:
        for r in ex.map(job, todo): print(r, flush=True)
    print('ALLDONE', flush=True)
