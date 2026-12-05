#!/bin/bash
P="/c/KACHI SERVER/kachi-arena"; R="$P/art/astra-src/splash-redo"
for h in "$@"; do
 d="$R/$h"; mkdir -p "$d"; cp "$P/client/public/brand/splash/$h.png" "$d/ref-splash.png"
 imgs="-i ref-splash.png"; [ -f "$P/art/intro/characters/$h/sheet.png" ] && { cp "$P/art/intro/characters/$h/sheet.png" "$d/ref-sheet.png"; imgs="$imgs -i ref-sheet.png"; }
 sheetnote=""; [ -f "$d/ref-sheet.png" ] && sheetnote=" The second attached image (ref-sheet.png) is the official character sheet for this hero: match her outfit, colours, weapon and face to it."
 cat > "$d/prompt.txt" <<P2
Use your image generation tool to create ONE image and save it in the current folder as splash.png.

This is the hero splash art for the hero "$h" in "PC WORTH: KACHI ARENA" (original anime-style hero arena game, PC-hardware / IT theme). The first attached image (ref-splash.png) is the CURRENT splash for this hero: redraw the SAME character in the SAME pose, outfit, weapon/props, colours and framing so she stays exactly on-model.$sheetnote The current file has a dirty cut-out edge (white halo / leftover white background pixels along the hair and outline) - that is the defect being fixed; do not reproduce it.

Hard requirements:
- Output a 1024x1536 portrait PNG with a REAL TRANSPARENT BACKGROUND generated natively as RGBA (background alpha = 0). Not white, not black, not a checkerboard, no backdrop, no floor, no frame.
- Clean, soft anti-aliased edges where edge pixels take the character's own colours (red hair edges stay red, dark clothes stay dark). Absolutely NO white outline, NO white halo, NO glow rim of white, NO sticker border, NO leftover background specks between hair strands.
- Full body, centred, nothing cut off by the image border except where the original is cropped; keep a small transparent margin.
- Kachi character face: gentle CLOSED-MOUTH smile only, never open mouth. No yellow or gold anywhere (use red, navy, white, silver, cyan accents). Original character, no likeness of any real person. No text, logos or watermarks.

Do NOT post-process with scripts: never remove or cut the background yourself, no flood fill, no chroma key, no masking, no defringe, no recolouring. Only save the generated image. After saving, reopen splash.png and check it is RGBA with alpha 0 at all four corners and no white fringe on the outline; if it fails, generate it again (never fix it with code). Do not edit any other files.
P2
 (cd "$d" && codex exec -m gpt-6.2-astra --skip-git-repo-check -s workspace-write $imgs - < prompt.txt > astra.log 2>&1; echo "$h done $?" >> "$R/status.log") &
done
wait
