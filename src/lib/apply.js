import { backgroundById } from '../data/backgrounds.js';
import { fontPair } from '../data/fonts.js';
import { contrast, mixHex, pickInk, readableOn } from './color.js';

function effectiveFor(colors, bg) {
  if (bg.kind === 'photo') {
    const voile = (bg.traitement && bg.traitement.voile) || 0.72;
    return mixHex(colors.bg, bg.base || '#777777', voile);
  }
  return colors.bg;
}

function pickMuted(bgHex, ink) {
  const candidates = ['#b6bfce', '#4c5361', '#5a616d', '#a7b0c2', '#3f4652'];
  let best = null;
  for (const c of candidates) {
    const r = contrast(c, bgHex);
    if (r >= 4.5 && (!best || r > best.r)) best = { c, r };
  }
  return best ? best.c : mixHex(ink, bgHex, 0.72);
}

// Applique un fond et ajuste les encres si besoin pour garder un contraste lisible.
export function applyBackground(state, bg) {
  const colors = { ...state.colors };
  const dark = bg.tone === 'sombre';
  if (bg.kind === 'photo') colors.bg = dark ? '#0b0f1a' : '#f7f4ee';
  else colors.bg = bg.base;

  const eff = effectiveFor(colors, bg);
  if (contrast(colors.ink, eff) < 4.5) {
    colors.ink = pickInk(eff, dark ? ['#f5f7fb'] : ['#14161a']);
  }
  if (contrast(colors.muted, eff) < 4.5) {
    colors.muted = pickMuted(eff, colors.ink);
  }
  if (contrast(colors.surface, colors.ink) < 4.5) {
    colors.surface = dark ? '#141a26' : '#ffffff';
    if (contrast(colors.ink, colors.surface) < 4.5) colors.ink = dark ? '#f5f7fb' : '#14161a';
  }
  if (contrast(colors.accentInk, colors.accent) < 4.5) colors.accentInk = readableOn(colors.accent);
  if (contrast(colors.accent, eff) < 3) {
    colors.accent = dark ? '#8b93ff' : '#1f4fff';
    colors.accentInk = readableOn(colors.accent);
  }
  return { ...state, bgId: bg.id, colors };
}

// Applique une palette complète. Le fond garde sa nature, seule la couleur de base suit la palette.
export function applyPalette(state, palette) {
  const bg = backgroundById(state.bgId);
  const colors = { ...palette.colors };
  const eff = effectiveFor(colors, bg);
  if (bg.kind === 'photo') {
    if (contrast(colors.ink, eff) < 4.5) colors.ink = pickInk(eff);
    if (contrast(colors.muted, eff) < 4.5) colors.muted = pickMuted(eff, colors.ink);
    if (contrast(colors.accent, eff) < 3) {
      colors.accent = readableOn(colors.bg) === '#ffffff' ? '#8b93ff' : '#1f4fff';
      colors.accentInk = readableOn(colors.accent);
    }
  }
  return { ...state, paletteId: palette.id, colors };
}

export function applyFont(state, pair) {
  return { ...state, fontId: fontPair(pair.id).id };
}
