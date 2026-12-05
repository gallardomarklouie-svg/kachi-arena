import os, sys
from concurrent.futures import ThreadPoolExecutor
import frames as fr
H=fr.hero
X=[
 ('sh03','a0-aerial',[ 'sh03/a-start', H('feudal'),H('brawler'),H('ranger'),H('mage')], "Same arena plaza as the first reference but seen from a HIGH AERIAL DRONE top-down god's-eye view: the circular glowing cyan circuit arena far below, four red-haired Kachi heroes falling feet-first toward it from near the camera (we see them from above, ponytails streaming up toward the lens), parallax smoke and debris in the foreground, the Titan's giant shadow stretching across the arena."),
 ('sh07','a0-aerial',[ 'sh07/a-start', H('kitsune'),H('firewall')], "Same arena as the first reference seen from a HIGH AERIAL DRONE angle about to dive: steep top-down-ish view over drifting smoke and floating debris chunks in the foreground (parallax layers), far below the navy team's cyan hex dome on the right and a red foxfire glow from Kachi Kitsune on the left converging toward the centre."),
 ('sh09','d-orbit-end',[ 'sh09/b-mid'], "The exact same frozen bullet-time moment as the first reference, but the camera has ORBITED 180 degrees around the clash: now seen from the opposite side, so Team NAVY (Engineer, Firewall) is on the LEFT and Team RED (Brawler, Kitsune) on the RIGHT, the Titan's fist still descending from above, debris frozen in the air at identical positions, lightning frozen."),
]
for h in ['feudal','mage','brawler','ranger','kitsune','engineer','firewall','shadow']:
  X.append(('../characters/'+h, 'sheet', [H(h)], f"CHARACTER REFERENCE SHEET for this hero (Kachi {h.title()}), for animation consistency: one 16:9 1920x1080 sheet on a plain dark navy (#0b1430) background, flat even light. TOP ROW: full-body turnaround, same scale, neutral pose: FRONT, 3/4 FRONT, SIDE profile, BACK. BOTTOM ROW: three dynamic action poses using her weapon/skills. Keep face, red eyes, long bright-red high ponytail, outfit and weapon EXACTLY as the reference. Closed-mouth gentle smile in every view. No text or labels."))
def run(x):
  s,f,refs,d=x; return fr.job((s,f,9,refs,d))
with ThreadPoolExecutor(11) as ex:
  for r in ex.map(run,X): print(r,flush=True)
print('ALLDONE')
