import { DECOR_CSS } from '../data/decor.js';
import { contrast, mixHex, readableOn } from '../lib/color.js';

// Mini-hero réelle (titre + sous-titre + bouton) utilisée dans la bibliothèque de fonds.
// Le fond est jugé sur ce qu'il donne derrière un vrai texte, pas sur un carré abstrait.
export const MINI_CSS = `
  .mh {
    position: relative; overflow: hidden; isolation: isolate;
    min-height: 212px; padding: 22px 20px 20px; border-radius: 14px;
    display: flex; flex-direction: column; justify-content: center; gap: 8px;
    border: 1px solid rgba(20,24,40,.10);
  }
  .mh > * { position: relative; z-index: 1; }
  .mh > .bg-decor { position: absolute; z-index: 0; }
  .mh-badge { align-self: flex-start; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--line); background: var(--soft); font-size: 10.5px; font-weight: 600; letter-spacing: .02em; }
  .mh h4 { margin: 0; font-family: var(--heading); font-weight: var(--h-weight); font-size: 21px; line-height: 1.12; letter-spacing: -.02em; max-width: 22ch; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  .mh p { margin: 0; font-size: 12px; line-height: 1.45; color: var(--muted); max-width: 36ch; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .mh-btn { align-self: flex-start; display: inline-flex; align-items: center; min-height: 34px; padding: 0 16px; border-radius: 9px; background: var(--accent); color: var(--accent-ink); font-size: 12.5px; font-weight: 600; }
  .mh-photo { position: absolute; inset: -10px; width: calc(100% + 20px); height: calc(100% + 20px); object-fit: cover; z-index: 0; }
  .mh-veil { position: absolute; inset: 0; z-index: 0; pointer-events: none; }
  .mh-notice { position: absolute; right: 10px; bottom: 10px; z-index: 2; padding: 3px 8px; border-radius: 999px; background: rgba(10,12,16,.62); color: #fff; font-size: 10px; font-weight: 600; letter-spacing: .02em; }
`;

export function miniColors(bg) {
  const dark = bg.tone === 'sombre';
  const base = bg.kind === 'photo' ? (dark ? '#0b0f1a' : '#f7f4ee') : bg.base || '#faf9f6';
  const ink = dark ? '#f5f6f8' : '#14161a';
  const muted = dark ? '#a9b0bb' : '#565b65';
  const accent = dark ? '#8b93ff' : '#1f4fff';
  const accentInk = readableOn(accent);
  // On vérifie les ratios de la mini-hero : encre/fond, texte secondaire/fond, bouton/fond, texte du bouton/bouton.
  const okMuted = contrast(muted, base) >= 4.5;
  return {
    bg: base,
    surface: dark ? mixHex(base, '#ffffff', 0.08) : '#ffffff',
    ink,
    muted: okMuted ? muted : mixHex(ink, base, 0.78),
    accent,
    accentInk,
  };
}

export function miniStyleSheet(bgs) {
  return (
    MINI_CSS +
    DECOR_CSS +
    '\n' +
    bgs
      .filter((b) => b.kind === 'css' || b.kind === 'design' || b.kind === 'produit')
      .map((b) => {
        let css = `.mh-bg-${b.id}{background-color:${b.base};${b.css || 'background-image:none;'}}`;
        if (b.after) css += `\n.mh-bg-${b.id}::after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;${b.after}}`;
        return css;
      })
      .join('\n')
  );
}

function photoVeilMini(bg) {
  const dark = bg.tone === 'sombre';
  const veil = dark ? '#0b0f1a' : '#f7f4ee';
  const t = bg.traitement || { voile: 0.72, sens: 'bas' };
  const a = t.voile;
  const c1 = `rgba(${hexRgb(veil)}, ${a})`;
  const c2 = `rgba(${hexRgb(veil)}, ${Math.min(1, a + 0.14)})`;
  const c0 = `rgba(${hexRgb(veil)}, ${Math.max(0, a - 0.16)})`;
  if (t.sens === 'gauche') return `linear-gradient(90deg, ${c1} 0%, ${c1} 42%, ${c0} 100%)`;
  if (t.sens === 'haut') return `linear-gradient(0deg, ${c2} 0%, ${c1} 55%, ${c0} 100%)`;
  if (t.sens === 'plein') return `linear-gradient(${c1}, ${c1})`;
  return `linear-gradient(180deg, ${c1} 0%, ${c2} 100%)`;
}

function hexRgb(hex) {
  const h = String(hex).replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(', ');
}

export default function MiniHero({ bg, content }) {
  const c = miniColors(bg);
  const title = (content && content.title) || 'Ton titre ici';
  const sub = (content && content.subtitle) || 'Le fond doit laisser le texte respirer.';
  const cta = (content && content.cta) || 'Essayer';
  const tokens = {
    '--bg': c.bg,
    '--surface': c.surface,
    '--ink': c.ink,
    '--muted': c.muted,
    '--accent': c.accent,
    '--accent-ink': c.accentInk,
    '--line': mixHex(c.ink, c.bg, 0.16),
    '--soft': mixHex(c.ink, c.bg, 0.055),
    '--heading': "'Manrope', system-ui, sans-serif",
    '--body': "'Inter', system-ui, sans-serif",
    '--h-weight': 700,
  };
  const isPhoto = bg.kind === 'photo';
  const cls = 'mh' + (isPhoto ? '' : ' mh-bg-' + bg.id);
  return (
    <div
      className={cls}
      style={{ ...tokens, fontFamily: 'var(--body)', color: 'var(--ink)', ...(isPhoto ? { backgroundColor: c.bg } : {}) }}
    >
      {isPhoto ? (
        <>
          <img className="mh-photo" src={bg.thumb} alt="" loading="lazy" style={{ filter: `blur(${(bg.traitement && bg.traitement.flou) || 2}px) saturate(${(bg.traitement && bg.traitement.saturation) || 0.85})` }} />
          <span className="mh-veil" style={{ background: photoVeilMini(bg) }} />
        </>
      ) : null}
      {bg.decor ? <div className="bg-decor" data-tone={bg.tone} dangerouslySetInnerHTML={{ __html: bg.decor }} /> : null}
      <span className="mh-badge">{bg.nom}</span>
      <h4>{title}</h4>
      <p>{sub}</p>
      <span className="mh-btn">{cta}</span>
    </div>
  );
}
