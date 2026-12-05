#!/bin/bash
# Trim each clip to its slot (doc timings), upscale to 1080p, join with hard cuts, encode mp4 + webm.
set -e
cd "$(dirname "$0")"; mkdir -p cut
seg(){ ffmpeg -loglevel error -y -ss $2 -t $3 -i $1.mp4 -vf "scale=1920:1080:flags=lanczos,fps=30,setsar=1" -an -c:v libx264 -crf 14 -preset fast cut/$4.mp4; echo "file '$4.mp4'" >> cut/list.txt; }
: > cut/list.txt
seg S01 1.5 3.0 01
seg S02 0.5 4.0 02
seg S03 0.5 4.0 03
seg S04 0.5 3.0 04
seg S05 0.5 4.0 05
seg S06 0.5 4.0 06
seg S07 0.3 4.5 07
seg S08 0.0 5.0 08
seg S09 0.0 2.3 09a
seg S09 4.55 0.45 09b
seg S10 0.5 4.5 10
seg S11 0.5 4.0 11
seg S12 2.0 2.0 12
seg S13 1.5 3.5 13
ffmpeg -loglevel error -y -f concat -safe 0 -i cut/list.txt -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart -an ../../../client/public/intro/intro.mp4
ffmpeg -loglevel error -y -i ../../../client/public/intro/intro.mp4 -c:v libvpx-vp9 -b:v 0 -crf 40 -row-mt 1 -deadline good -cpu-used 4 -an ../../../client/public/intro/intro.webm
ls -la ../../../client/public/intro/
