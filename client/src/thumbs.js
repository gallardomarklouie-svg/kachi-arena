// Small hero images everywhere (lobby strip, team lists, resume, HUD, scoreboard, kill feed): dedicated Astra bust thumbs.
export const heroThumb = (heroId) => `/brand/thumbs/${String(heroId || '').replace(/^kachi-/, '')}.webp`;
