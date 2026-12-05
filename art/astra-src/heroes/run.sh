#!/bin/bash
A="/c/KACHI SERVER/kachi-arena/art"
run() { (cd "$1" && codex exec -m gpt-6.2-astra --skip-git-repo-check -s workspace-write $2 - < prompt.txt > astra.log 2>&1; echo "$1 done $?" >> "$A/astra-src/heroes/status.log") & }
for h in firewall defrag cloud kitsune overclocker rewind rgb sysadmin clipboard dronemaster; do
  run "$A/astra-src/heroes/$h" "-i $A/../client/public/brand/splash/$h.png"
done
run "$A/astra-src/heroes/statuses" ""
run "$A/tripo-src/vfx-new" ""
wait
