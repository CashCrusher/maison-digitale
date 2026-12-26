// Générateur unique : le même HTML sert à la galerie, à l'éditeur, à l'aperçu et à l'export.
// Chaque modèle combine une disposition, un fond (CSS, design, produit ou photo traitée),
// un visuel, un menu, une preuve et parfois une barre d'annonce ou des compteurs.
import { backgroundById } from '../data/backgrounds.js';
import { DECOR_CSS } from '../data/decor.js';
import { fontPair, googleFontsHref } from '../data/fonts.js';
import { layoutLabel, VISUALS, MENUS, PREUVE_PLACES } from '../data/templates.js';
import { contrast, mixHex, normalizeHex, rgba } from './color.js';

export function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeColor(c, fallback) {
  return normalizeHex(c) || fallback;
}

function pick(list, id, fallback) {
  return list.some((x) => x.id === id) ? id : fallback;
}

export function safeState(state) {
  const s = state || {};
  const bg = backgroundById(s.bgId);
  const c = s.colors || {};
  const darkBase = bg.tone === 'sombre' ? '#0b0f1a' : '#14161a';
  const ch = s.chrome || {};
  const stats = Array.isArray(s.stats) && s.stats.length
    ? s.stats.slice(0, 3).map((x) => ({ v: String((x && x.v) || ''), l: String((x && x.l) || '') }))
    : [{ v: '10 000', l: 'équipes équipées' }, { v: '4,8/5', l: 'de satisfaction' }, { v: '99,9 %', l: 'de disponibilité' }];
  return {
    nom: s.nom || 'Mon hero',
    layout: ['center', 'split-left', 'split-right', 'image-bg', 'form', 'bento'].includes(s.layout) ? s.layout : 'center',
    bgId: bg.id,
    fontId: s.fontId,
    paletteId: s.paletteId || '',
    visual: pick(VISUALS, s.visual, 'capture'),
    chrome: {
      menu: pick(MENUS, ch.menu, 'simple'),
      annonce: String(ch.annonce || '').slice(0, 90),
      preuve: pick(PREUVE_PLACES, ch.preuve, 'inline'),
      compteur: Boolean(ch.compteur),
    },
    stats,
    titleSize: Math.min(110, Math.max(36, Number(s.titleSize) || 58)),
    contentWidth: Math.min(1360, Math.max(760, Number(s.contentWidth) || 1120)),
    colors: {
      bg: safeColor(c.bg, '#faf9f6'),
      surface: safeColor(c.surface, '#ffffff'),
      ink: safeColor(c.ink, darkBase),
      muted: safeColor(c.muted, '#555b66'),
      accent: safeColor(c.accent, '#1f4fff'),
      accentInk: safeColor(c.accentInk, '#ffffff'),
    },
    content: {
      brand: (s.content && s.content.brand) || 'Ta marque',
      badge: (s.content && s.content.badge) || '',
      title: (s.content && s.content.title) || 'Ton titre ici',
      subtitle: (s.content && s.content.subtitle) || '',
      cta: (s.content && s.content.cta) || 'Essayer gratuitement',
      secondary: (s.content && s.content.secondary) || '',
      risk: (s.content && s.content.risk) || '',
      inputPlaceholder: (s.content && s.content.inputPlaceholder) || 'ton@email.fr',
      proof: {
        type: (s.content && s.content.proof && s.content.proof.type) || 'chiffre',
        value: (s.content && s.content.proof && s.content.proof.value) || '',
        label: (s.content && s.content.proof && s.content.proof.label) || '',
        author: (s.content && s.content.proof && s.content.proof.author) || '',
        quote: (s.content && s.content.proof && s.content.proof.quote) || '',
        logos: (s.content && s.content.proof && s.content.proof.logos) || '',
      },
    },
  };
}

// Couleur de fond réellement perçue sous le texte (utile pour le contraste sur photo).
export function effectiveBg(state) {
  const s = safeState(state);
  const bg = backgroundById(s.bgId);
  if (bg.kind === 'photo') {
    const voile = (bg.traitement && bg.traitement.voile) || 0.72;
    return mixHex(s.colors.bg, bg.base || '#777777', voile);
  }
  return s.colors.bg;
}

export function contrastChecks(state) {
  const s = safeState(state);
  const c = s.colors;
  const eff = effectiveBg(s);
  const rows = [
    { id: 'title', label: 'Titre sur le fond', fg: c.ink, bg: eff, min: 3, hint: 'Grand texte (≥ 24 px) : 3:1' },
    { id: 'body', label: 'Sous-titre et réducteur de risque', fg: c.muted, bg: eff, min: 4.5, hint: 'Texte courant : 4,5:1' },
    { id: 'ink', label: 'Texte principal (preuve, pastille)', fg: c.ink, bg: eff, min: 4.5, hint: 'Texte courant : 4,5:1' },
    { id: 'btnText', label: 'Texte du bouton sur le bouton', fg: c.accentInk, bg: c.accent, min: 4.5, hint: 'Texte courant : 4,5:1' },
    { id: 'btnBg', label: 'Bouton sur le fond', fg: c.accent, bg: eff, min: 3, hint: 'Élément d’interface : 3:1' },
    { id: 'card', label: 'Texte sur les cartes', fg: c.ink, bg: c.surface, min: 4.5, hint: 'Texte courant : 4,5:1' },
  ];
  return rows.map((r) => {
    const ratio = contrast(r.fg, r.bg);
    return { ...r, ratio, ratioLabel: ratio.toFixed(2).replace('.', ',') + ' : 1', pass: ratio >= r.min };
  });
}

// ————————————————————————— Couches de fond
export function photoVeil(state, bg) {
  const b = state.colors.bg;
  const t = bg.traitement || { voile: 0.72, sens: 'bas' };
  const a = t.voile;
  const c1 = rgba(b, Math.min(1, Math.round(a * 100) / 100));
  const c2 = rgba(b, Math.min(1, Math.round((a + 0.14) * 100) / 100));
  const c0 = rgba(b, Math.max(0, Math.round((a - 0.16) * 100) / 100));
  if (t.sens === 'gauche') return `linear-gradient(90deg, ${c1} 0%, ${c1} 42%, ${c0} 100%)`;
  if (t.sens === 'haut') return `linear-gradient(0deg, ${c2} 0%, ${c1} 55%, ${c0} 100%)`;
  if (t.sens === 'plein') return `linear-gradient(${c1}, ${c1})`;
  return `linear-gradient(180deg, ${c1} 0%, ${c2} 100%)`;
}

export function bgLayers(state, bg) {
  if (bg.kind === 'photo') {
    const t = bg.traitement || { flou: 2, saturation: 0.85 };
    return {
      base: 'background-image: none;',
      before: `content: ""; position: absolute; inset: -12px; z-index: 0; background-image: url("${bg.url}"); background-size: cover; background-position: center; filter: blur(${t.flou}px) saturate(${t.saturation});`,
      after: `content: ""; position: absolute; inset: 0; z-index: 0; pointer-events: none; background-image: ${photoVeil(state, bg)};`,
    };
  }
  return {
    base: bg.css || 'background-image: none;',
    before: '',
    after: bg.after ? `content: ""; position: absolute; inset: 0; z-index: 0; pointer-events: none; ${bg.after}` : '',
  };
}

// ————————————————————————— Briques de contenu
function proofHtml(s, variant = '') {
  const p = s.content.proof;
  const label = esc(p.label);
  const cls = 'proof proof-' + p.type + (variant ? ' ' + variant : '');
  if (p.type === 'citation') {
    if (!p.quote && !p.author) return '';
    return `<figure class="${cls}">
            <blockquote>« ${esc(p.quote)} »</blockquote>
            ${p.author ? `<figcaption>${esc(p.author)}</figcaption>` : ''}
          </figure>`;
  }
  if (p.type === 'logos') {
    const brands = String(p.logos || '').split(',').map((x) => x.trim()).filter(Boolean);
    if (!brands.length) return '';
    return `<div class="${cls}">
            ${p.label ? `<span class="proof-label">${label}</span>` : ''}
            <div class="logos">${brands.map((b) => `<span>${esc(b)}</span>`).join('')}</div>
          </div>`;
  }
  if (p.type === 'note') {
    if (!p.value && !p.label) return '';
    return `<div class="${cls}">
            <span class="stars" aria-hidden="true">★★★★★</span>
            <span class="proof-line"><strong>${esc(p.value)}</strong> <span>${label}</span></span>
          </div>`;
  }
  if (!p.value && !p.label) return '';
  return `<div class="${cls}">
            <strong>${esc(p.value)}</strong>
            <span>${label}</span>
          </div>`;
}

function bandHtml(s) {
  if (s.chrome.preuve !== 'bandeau') return '';
  const p = s.content.proof;
  if (p.type === 'logos') {
    const brands = String(p.logos || '').split(',').map((x) => x.trim()).filter(Boolean);
    if (!brands.length) return '';
    return `<div class="proof-band">
        <span class="proof-label">${esc(p.label || 'Ils nous font confiance')}</span>
        <div class="logos">${brands.map((b) => `<span>${esc(b)}</span>`).join('')}</div>
      </div>`;
  }
  const ph = proofHtml(s, 'proof-bandline');
  return ph ? `<div class="proof-band">${ph}</div>` : '';
}

function statsHtml(s) {
  if (!s.chrome.compteur) return '';
  const items = s.stats.filter((x) => x.v || x.l);
  if (!items.length) return '';
  return `<div class="stats">${items.map((x) => `<div class="stat"><strong>${esc(x.v)}</strong><span>${esc(x.l)}</span></div>`).join('')}</div>`;
}

function captureHtml(s) {
  const bars = [38, 52, 46, 64, 58, 78, 70, 94];
  return `<div class="shot" aria-hidden="true">
            <div class="shot-bar"><i></i><i></i><i></i><em>${esc(s.content.brand)} · Tableau de bord</em></div>
            <div class="shot-body">
              <div class="shot-side">
                <span class="on">Vue d’ensemble</span>
                <span>Clients</span>
                <span>Factures</span>
                <span>Rapports</span>
              </div>
              <div class="shot-main">
                <div class="shot-top">
                  <div><small>Ce mois</small><strong>48 320 €</strong></div>
                  <span class="shot-pill">+12 % ce mois</span>
                </div>
                <div class="shot-chart">${bars.map((h, i) => `<i${i === 6 || i === 7 ? ' class="hi"' : ''} style="height:${h}%"></i>`).join('')}</div>
                <div class="shot-rows">
                  <div class="shot-row"><b>Devis n° 104</b><i style="--w:82%"></i></div>
                  <div class="shot-row"><b>Devis n° 103</b><i style="--w:64%"></i></div>
                  <div class="shot-row"><b>Devis n° 102</b><i style="--w:47%"></i></div>
                </div>
              </div>
            </div>
          </div>`;
}

function cadreHtml(s) {
  const bars = [40, 58, 48, 70, 62, 86, 94];
  return `<div class="cadre" aria-hidden="true">
            <div class="cadre-bar"><i></i><i></i><i></i><em>app.exemple.fr/${esc(s.content.brand).toLowerCase().replace(/[^a-z0-9]+/g, '-')}</em></div>
            <div class="cadre-body">
              <div class="cadre-copy">
                <span class="cadre-pill">${esc(s.content.badge || 'Nouveau')}</span>
                <b>Ta semaine, en un coup d’œil</b>
                <i></i><i></i>
                <span class="cadre-btn">Ouvrir</span>
              </div>
              <div class="cadre-side">
                <div class="cadre-stat"><small>Ce mois</small><strong>48 320 €</strong><em>+12 %</em></div>
                <div class="cadre-chart">${bars.map((h, i) => `<i${i > 4 ? ' class="hi"' : ''} style="height:${h}%"></i>`).join('')}</div>
                <div class="cadre-rows"><i style="width:86%"></i><i style="width:62%"></i><i style="width:74%"></i></div>
              </div>
            </div>
          </div>`;
}

function mobileHtml(s) {
  return `<div class="phone" aria-hidden="true">
            <div class="phone-notch"></div>
            <div class="phone-screen">
              <small>Aujourd’hui</small>
              <strong>3 rendez-vous</strong>
              <div class="phone-tile hi"></div>
              <div class="phone-tile"></div>
              <div class="phone-tile short"></div>
              <div class="phone-tile short"></div>
            </div>
          </div>`;
}

function collageHtml(s) {
  return `<div class="collage-v" aria-hidden="true">
            <div class="cv cv-a"><small>Devis</small><strong>4 800 €</strong><span class="cv-bar"><i style="width:82%"></i></span><span class="cv-bar"><i style="width:54%"></i></span><span class="cv-bar"><i style="width:68%"></i></span></div>
            <div class="cv cv-b"><small>Clients</small><strong>128</strong><span class="cv-bar"><i style="width:64%"></i></span><span class="cv-bar"><i style="width:42%"></i></span></div>
            <div class="cv cv-c"><small>Cette semaine</small><strong>+24 %</strong></div>
          </div>`;
}

function cartesHtml(s) {
  const bars = [34, 50, 42, 66, 58, 86];
  return `<div class="float-cards" aria-hidden="true">
            <div class="fc fc-main">
              <small>Revenu mensuel</small>
              <strong>48 320 €</strong>
              <span class="fc-pill">+12 % ce mois</span>
              <div class="fc-chart">${bars.map((h, i) => `<i${i > 3 ? ' class="hi"' : ''} style="height:${h}%"></i>`).join('')}</div>
            </div>
            <div class="fc fc-note">
              <span class="fc-stars">★★★★★</span>
              <b>« Installé en vingt minutes »</b>
              <small>Claire, gérante d’atelier</small>
            </div>
            <div class="fc fc-mini"><small>Temps gagné</small><strong>3 h / sem.</strong></div>
          </div>`;
}

function illustrationHtml(s) {
  return `<svg class="illus" viewBox="0 0 560 420" role="img" aria-label="Illustration abstraite pour ${esc(s.content.brand)}">
            <rect x="18" y="22" width="524" height="376" rx="30" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>
            <circle cx="428" cy="120" r="76" fill="var(--accent)"/>
            <circle cx="428" cy="120" r="116" fill="none" stroke="var(--line)" stroke-width="2"/>
            <circle cx="370" cy="168" r="20" fill="var(--bg)" opacity=".9"/>
            <rect x="64" y="80" width="196" height="20" rx="10" fill="var(--ink)" opacity=".88"/>
            <rect x="64" y="116" width="138" height="12" rx="6" fill="var(--ink)" opacity=".28"/>
            <rect x="64" y="140" width="166" height="12" rx="6" fill="var(--ink)" opacity=".28"/>
            <rect x="64" y="190" width="170" height="164" rx="22" fill="var(--bg)" stroke="var(--line)" stroke-width="2"/>
            <path d="M88 322 L130 272 L172 296 L206 234" fill="none" stroke="var(--accent)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="206" cy="234" r="9" fill="var(--accent)"/>
            <rect x="252" y="190" width="244" height="164" rx="22" fill="var(--bg)" stroke="var(--line)" stroke-width="2"/>
            <rect x="278" y="306" width="28" height="28" rx="6" fill="var(--accent)" opacity=".55"/>
            <rect x="316" y="278" width="28" height="56" rx="6" fill="var(--accent)" opacity=".7"/>
            <rect x="354" y="256" width="28" height="78" rx="6" fill="var(--accent)" opacity=".85"/>
            <rect x="392" y="232" width="28" height="102" rx="6" fill="var(--accent)"/>
            <rect x="278" y="226" width="120" height="12" rx="6" fill="var(--ink)" opacity=".25"/>
          </svg>`;
}

function visualHtml(s) {
  if (s.visual === 'aucune') return '';
  let inner = '';
  if (s.visual === 'illustration') inner = illustrationHtml(s);
  else if (s.visual === 'cadre') inner = cadreHtml(s);
  else if (s.visual === 'mobile') inner = mobileHtml(s);
  else if (s.visual === 'collage') inner = collageHtml(s);
  else if (s.visual === 'cartes') inner = cartesHtml(s);
  else inner = captureHtml(s);
  return `<div class="visual visual-${s.visual}">${inner}</div>`;
}

function actionsHtml(s, withForm) {
  const c = s.content;
  if (withForm) {
    return `<div class="field">
            <input type="email" placeholder="${esc(c.inputPlaceholder)}" aria-label="${esc(c.inputPlaceholder)}" autocomplete="email">
            <button type="button" class="btn">${esc(c.cta)}</button>
          </div>`;
  }
  return `<div class="actions">
            <a class="btn" href="#">${esc(c.cta)}</a>
            ${c.secondary ? `<a class="btn-ghost" href="#">${esc(c.secondary)}</a>` : ''}
          </div>`;
}

function annonceHtml(s) {
  if (!s.chrome.annonce) return '';
  return `<div class="annonce">
        <span class="annonce-dot" aria-hidden="true"></span>
        <span>${esc(s.chrome.annonce)}</span>
        <a href="#">En savoir plus <span aria-hidden="true">→</span></a>
      </div>`;
}

function navHtml(s) {
  const menu = s.chrome.menu;
  if (menu === 'aucun') return `<header class="nav"><span class="brand"><span class="brand-dot"></span>${esc(s.content.brand)}</span></header>`;
  const links = `<a href="#produit">Produit</a><a href="#tarifs">Tarifs</a><a href="#contact">Contact</a>`;
  if (menu === 'capsules') {
    return `<header class="nav nav-caps">
        <span class="brand"><span class="brand-dot"></span>${esc(s.content.brand)}</span>
        <nav class="nav-links" aria-label="Navigation principale">${links}</nav>
        <a class="nav-cta" href="#">Essayer</a>
      </header>`;
  }
  if (menu === 'centre') {
    return `<header class="nav nav-centre">
        <span class="brand"><span class="brand-dot"></span>${esc(s.content.brand)}</span>
        <nav class="nav-links" aria-label="Navigation principale">${links}</nav>
        <a class="nav-cta" href="#">Essayer</a>
      </header>`;
  }
  return `<header class="nav">
        <span class="brand"><span class="brand-dot"></span>${esc(s.content.brand)}</span>
        <nav class="nav-links" aria-label="Navigation principale">${links}</nav>
      </header>`;
}

function copyBody(s, opts = {}) {
  const c = s.content;
  const proofInline = opts.proofInline !== false && s.chrome.preuve === 'inline';
  return `<div class="copy">
          ${c.badge ? `<span class="badge">${esc(c.badge)}</span>` : ''}
          <h1>${esc(c.title)}</h1>
          ${c.subtitle ? `<p class="sub">${esc(c.subtitle)}</p>` : ''}
          ${actionsHtml(s, opts.form)}
          ${c.risk ? `<p class="risk">${esc(c.risk)}</p>` : ''}
          ${opts.stats ? statsHtml(s) : ''}
          ${proofInline ? proofHtml(s, 'proof-inline') : ''}
        </div>`;
}

function heroBody(s) {
  const L = s.layout;
  const deco = `<div class="bg-decor" data-tone="${backgroundById(s.bgId).tone}" aria-hidden="true">${backgroundById(s.bgId).decor || ''}</div>`;
  const band = bandHtml(s);

  if (L === 'split-left' || L === 'split-right') {
    const visualProof = s.chrome.preuve === 'sous-visuel' ? proofHtml(s, 'proof-sous') : '';
    return `<section class="hero layout-${L}" aria-label="Hero ${esc(s.content.brand)}">
      ${deco}
      <div class="wrap">
      ${annonceHtml(s)}
      ${navHtml(s)}
      <div class="grid">
        <div class="col">
          ${copyBody(s, { proofInline: s.chrome.preuve === 'inline', stats: true })}
        </div>
        <div class="col visual-col">
          ${visualHtml(s)}
          ${visualProof}
        </div>
      </div>
      ${band}
      </div>
    </section>`;
  }
  if (L === 'image-bg') {
    return `<section class="hero layout-image-bg" aria-label="Hero ${esc(s.content.brand)}">
      ${deco}
      <div class="wrap">
      ${annonceHtml(s)}
      ${navHtml(s)}
      <div class="bg-copy">
        ${copyBody(s, { stats: true })}
      </div>
      ${band}
      </div>
    </section>`;
  }
  if (L === 'form') {
    return `<section class="hero layout-form" aria-label="Hero ${esc(s.content.brand)}">
      ${deco}
      <div class="wrap">
      ${annonceHtml(s)}
      ${navHtml(s)}
      <div class="center">
        ${copyBody(s, { form: true, stats: true })}
        ${visualHtml(s)}
      </div>
      ${band}
      </div>
    </section>`;
  }
  if (L === 'bento') {
    const c = s.content;
    const proof = proofHtml(s, 'proof-bento');
    return `<section class="hero layout-bento" aria-label="Hero ${esc(c.brand)}">
      ${deco}
      <div class="wrap">
      ${annonceHtml(s)}
      ${navHtml(s)}
      <div class="bento-head">
        <div class="copy">
          ${c.badge ? `<span class="badge">${esc(c.badge)}</span>` : ''}
          <h1>${esc(c.title)}</h1>
          ${c.subtitle ? `<p class="sub">${esc(c.subtitle)}</p>` : ''}
        </div>
        <div class="bento-aside">
          ${actionsHtml(s, false)}
          ${c.risk ? `<p class="risk">${esc(c.risk)}</p>` : ''}
        </div>
      </div>
      <div class="bento">
        <div class="tile tile-visual">${visualHtml(s)}</div>
        <div class="tile tile-proof">${proof || `<span class="proof-label">${esc(c.brand)}</span>`}</div>
        <div class="tile tile-info">
          ${statsHtml(s)}
          ${c.secondary ? `<a class="tile-link" href="#">${esc(c.secondary)} <span aria-hidden="true">→</span></a>` : ''}
          <p class="tile-note">${esc(c.risk || c.subtitle || c.cta)}</p>
        </div>
      </div>
      ${band}
      </div>
    </section>`;
  }
  // center (par défaut)
  return `<section class="hero layout-center" aria-label="Hero ${esc(s.content.brand)}">
      ${deco}
      <div class="wrap">
      ${annonceHtml(s)}
      ${navHtml(s)}
      <div class="center">
        ${copyBody(s, { stats: true })}
        ${visualHtml(s)}
      </div>
      ${band}
      </div>
    </section>`;
}

// ————————————————————————— Feuille de style du hero
function heroCss(s) {
  const pair = fontPair(s.fontId);
  const bg = backgroundById(s.bgId);
  const c = s.colors;
  const layers = bgLayers(s, bg);
  const h1Mobile = Math.min(52, Math.max(30, Math.round(s.titleSize * 0.58)));
  const line = mixHex(c.ink, c.bg, 0.16);
  const soft = mixHex(c.ink, c.bg, 0.055);
  const darkTone = bg.tone === 'sombre';
  const shadow = darkTone ? 'rgba(0,0,0,.55)' : 'rgba(15,20,35,.22)';
  const hasDecor = (bg.kind === 'design' || bg.kind === 'produit') && bg.decor;

  return `:root {
    --bg: ${c.bg};
    --surface: ${c.surface};
    --ink: ${c.ink};
    --muted: ${c.muted};
    --accent: ${c.accent};
    --accent-ink: ${c.accentInk};
    --line: ${line};
    --soft: ${soft};
    --h1: ${s.titleSize}px;
    --h1-m: ${h1Mobile}px;
    --maxw: ${s.contentWidth}px;
    --heading: '${pair.titre}', Georgia, serif;
    --body: '${pair.corps}', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --h-weight: ${pair.hWeight};
  }

  *, *::before, *::after { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: var(--body);
    color: var(--ink);
    background: var(--bg);
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }
  a { color: inherit; }

  .hero {
    position: relative;
    overflow: hidden;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    font-family: var(--body);
    color: var(--ink);
    background-color: var(--bg);
    ${layers.base}
  }
  ${layers.before ? `.hero::before {\n    ${layers.before}\n  }` : ''}
  ${layers.after ? `.hero::after {\n    ${layers.after}\n  }` : ''}
  .hero > * { position: relative; z-index: 1; }
  .hero > .bg-decor { z-index: 0; }
  ${hasDecor ? DECOR_CSS : ''}

  .wrap {
    width: 100%;
    max-width: var(--maxw);
    margin: 0 auto;
    padding: 0 28px 72px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .annonce {
    display: flex; align-items: center; justify-content: center; gap: 10px; flex-wrap: wrap;
    margin: 18px auto 0; padding: 8px 16px;
    max-width: 100%; border-radius: 999px; border: 1px solid var(--line); background: var(--soft);
    font-size: 13px; font-weight: 500; line-height: 1.3; color: var(--ink); text-align: center;
  }
  .annonce-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); flex: none; }
  .annonce a { font-weight: 600; color: var(--ink); text-decoration: underline; text-decoration-color: var(--accent); text-underline-offset: 3px; white-space: nowrap; }

  .nav { display: flex; align-items: center; justify-content: space-between; gap: 16px; height: 78px; }
  .brand { display: inline-flex; align-items: center; gap: 10px; font-family: var(--heading); font-weight: 700; font-size: 19px; letter-spacing: -0.01em; white-space: nowrap; }
  .brand-dot { width: 12px; height: 12px; border-radius: 4px; background: var(--accent); flex: none; }
  .nav-links { display: flex; align-items: center; gap: 26px; font-size: 14px; font-weight: 500; }
  .nav-links a { color: var(--muted); text-decoration: none; }
  .nav-links a:hover { color: var(--ink); }
  .nav-cta {
    display: inline-flex; align-items: center; justify-content: center;
    min-height: 40px; padding: 0 18px; border-radius: 10px;
    border: 1px solid var(--line); background: var(--soft);
    font-size: 14px; font-weight: 600; color: var(--ink); text-decoration: none; white-space: nowrap;
  }
  .nav-centre .nav-links { position: absolute; left: 50%; transform: translateX(-50%); }
  .nav-centre { position: relative; }
  .nav-caps .nav-links { gap: 8px; }
  .nav-caps .nav-links a { padding: 8px 14px; border-radius: 999px; border: 1px solid var(--line); background: var(--soft); color: var(--ink); font-size: 13px; }

  .copy { display: flex; flex-direction: column; align-items: flex-start; gap: 18px; }
  .center { display: flex; flex-direction: column; align-items: center; padding-top: 34px; flex: 1; }
  .center .copy { align-items: center; text-align: center; max-width: 840px; margin: 0 auto; }
  .layout-image-bg .bg-copy { display: flex; flex: 1; align-items: center; justify-content: center; padding: 56px 0 96px; }
  .layout-image-bg .copy { align-items: center; text-align: center; max-width: 820px; margin: 0 auto; }

  h1 {
    margin: 0;
    font-family: var(--heading);
    font-weight: var(--h-weight);
    font-size: var(--h1);
    line-height: 1.05;
    letter-spacing: -0.03em;
    text-wrap: balance;
  }
  .sub { margin: 0; font-size: clamp(17px, 1.4vw, 20px); line-height: 1.55; color: var(--muted); max-width: 58ch; }
  .center .sub, .layout-image-bg .sub { max-width: 54ch; }

  .badge {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 6px 13px 6px 11px; border-radius: 999px;
    border: 1px solid var(--line); background: var(--soft);
    font-size: 13px; font-weight: 600; line-height: 1.3;
  }
  .badge::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--accent); flex: none; }

  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 4px; }
  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    min-height: 52px; padding: 0 26px; border: 0; border-radius: 12px;
    background: var(--accent); color: var(--accent-ink);
    font-family: var(--body); font-size: 16px; font-weight: 600; line-height: 1.2;
    text-decoration: none; cursor: pointer; white-space: nowrap;
    box-shadow: 0 14px 28px -16px var(--accent);
    transition: transform 0.15s ease;
  }
  .btn:hover { transform: translateY(-1px); }
  .btn-ghost {
    display: inline-flex; align-items: center; justify-content: center;
    min-height: 52px; padding: 0 22px; border-radius: 12px;
    border: 1px solid var(--line); background: var(--soft); color: var(--ink);
    font-size: 16px; font-weight: 600; text-decoration: none; white-space: nowrap;
  }

  .field {
    display: flex; gap: 6px; width: 100%; max-width: 520px;
    padding: 6px; border-radius: 16px; border: 1px solid var(--line);
    background: var(--surface);
  }
  .field input {
    flex: 1; min-width: 0; height: 48px; padding: 0 14px;
    border: 0; outline: 0; background: transparent;
    color: var(--ink); font-family: var(--body); font-size: 16px;
  }
  .field input::placeholder { color: var(--muted); opacity: 1; }
  .field .btn { min-height: 48px; padding: 0 22px; border-radius: 12px; box-shadow: none; }

  .risk { display: flex; align-items: flex-start; gap: 8px; margin: 0; font-size: 14px; line-height: 1.45; color: var(--muted); text-align: left; }
  .risk::before { content: "✓"; color: var(--accent); font-weight: 700; flex: none; }

  .stats { display: flex; flex-wrap: wrap; gap: 14px 32px; margin-top: 6px; }
  .stat { display: flex; flex-direction: column; gap: 2px; text-align: left; }
  .stat strong { font-family: var(--heading); font-weight: var(--h-weight); font-size: 28px; line-height: 1.05; letter-spacing: -0.025em; }
  .stat span { font-size: 13px; line-height: 1.35; color: var(--muted); max-width: 22ch; }
  .center .stats { justify-content: center; }
  .center .stat { align-items: center; text-align: center; }
  .layout-image-bg .stats { justify-content: center; }
  .layout-image-bg .stat { align-items: center; text-align: center; }

  .proof { margin-top: 10px; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .proof strong { font-family: var(--heading); font-weight: var(--h-weight); font-size: 30px; line-height: 1; letter-spacing: -0.02em; }
  .proof > span:not(.stars):not(.proof-label) { font-size: 14px; line-height: 1.4; color: var(--muted); }
  .proof-logos { flex-direction: column; align-items: flex-start; gap: 6px; }
  .center .proof-logos, .layout-image-bg .proof-logos { align-items: center; }
  .proof-label { font-size: 12px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); }
  .logos { display: flex; flex-wrap: wrap; gap: 8px 18px; font-family: var(--heading); font-weight: 700; font-size: 15px; letter-spacing: 0.01em; }
  .proof-note .stars { color: var(--accent); font-size: 16px; letter-spacing: 2px; line-height: 1; }
  .proof-note .proof-line strong { font-size: 22px; }
  .proof-citation { margin: 0; display: flex; flex-direction: column; gap: 6px; align-items: flex-start; max-width: 520px; }
  .center .proof-citation, .layout-image-bg .proof-citation { align-items: center; }
  .proof-citation blockquote { margin: 0; font-size: 16px; line-height: 1.5; color: var(--ink); }
  .proof-citation figcaption { font-size: 14px; color: var(--muted); }
  .proof-inline { margin-top: 14px; }
  .proof-sous { margin-top: 22px; justify-content: center; }
  .proof-band {
    display: flex; flex-direction: column; align-items: center; gap: 10px;
    margin-top: auto; padding-top: 34px; text-align: center;
  }
  .proof-band .logos { justify-content: center; font-size: 16px; }
  .proof-band .proof { margin: 0; justify-content: center; }

  .visual { width: 100%; max-width: 980px; margin-top: 46px; }
  .grid .visual { margin-top: 0; max-width: none; }
  .illus { width: 100%; height: auto; display: block; }

  /* ————— Faux cadre de produit */
  .cadre {
    width: 100%; display: flex; flex-direction: column; overflow: hidden;
    background: var(--surface); border: 1px solid var(--line); border-radius: 18px;
    box-shadow: 0 44px 80px -44px ${shadow}; text-align: left;
  }
  .cadre-bar { display: flex; align-items: center; gap: 6px; padding: 12px 16px; border-bottom: 1px solid var(--line); background: var(--soft); }
  .cadre-bar i { width: 9px; height: 9px; border-radius: 50%; background: var(--line); display: block; }
  .cadre-bar em { margin-left: 10px; font-style: normal; font-size: 12px; font-weight: 500; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cadre-body { display: grid; grid-template-columns: 1fr 1.05fr; gap: 22px; padding: 26px 26px 24px; align-items: center; }
  .cadre-copy { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
  .cadre-pill { padding: 4px 10px; border-radius: 999px; background: var(--soft); border: 1px solid var(--line); font-size: 11px; font-weight: 600; color: var(--muted); }
  .cadre-copy b { font-family: var(--heading); font-weight: var(--h-weight); font-size: 26px; line-height: 1.1; letter-spacing: -0.02em; }
  .cadre-copy i { display: block; height: 8px; border-radius: 99px; background: var(--line); width: 92%; }
  .cadre-copy i + i { width: 64%; }
  .cadre-btn { display: inline-flex; align-items: center; height: 34px; padding: 0 16px; margin-top: 6px; border-radius: 9px; background: var(--accent); color: var(--accent-ink); font-size: 13px; font-weight: 600; }
  .cadre-side { display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 14px; background: var(--bg); border: 1px solid var(--line); }
  .cadre-stat { display: flex; align-items: baseline; gap: 8px; }
  .cadre-stat small { font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
  .cadre-stat strong { font-family: var(--heading); font-weight: var(--h-weight); font-size: 24px; letter-spacing: -0.02em; margin-left: auto; }
  .cadre-stat em { font-style: normal; font-size: 11px; font-weight: 600; color: var(--accent); }
  .cadre-chart { display: flex; align-items: flex-end; gap: 7px; height: 84px; }
  .cadre-chart i { flex: 1; display: block; border-radius: 5px 5px 2px 2px; background: var(--line); }
  .cadre-chart i.hi { background: var(--accent); }
  .cadre-rows { display: flex; flex-direction: column; gap: 8px; }
  .cadre-rows i { display: block; height: 7px; border-radius: 99px; background: var(--line); }

  /* ————— Tableau de bord */
  .shot {
    width: 100%; display: flex; flex-direction: column; overflow: hidden;
    background: var(--surface); border: 1px solid var(--line); border-radius: 18px;
    box-shadow: 0 44px 80px -44px ${shadow}; text-align: left;
  }
  .shot-bar { display: flex; align-items: center; gap: 6px; padding: 12px 16px; border-bottom: 1px solid var(--line); background: var(--soft); }
  .shot-bar i { width: 9px; height: 9px; border-radius: 50%; background: var(--line); display: block; }
  .shot-bar em { margin-left: 10px; font-style: normal; font-size: 12px; font-weight: 500; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .shot-body { display: flex; flex: 1; min-height: 0; }
  .shot-side { width: 150px; flex: none; display: flex; flex-direction: column; gap: 4px; padding: 16px 12px; border-right: 1px solid var(--line); background: var(--bg); font-size: 12px; color: var(--muted); }
  .shot-side span { display: flex; align-items: center; gap: 8px; padding: 7px 10px; border-radius: 8px; white-space: nowrap; }
  .shot-side span::before { content: ""; width: 8px; height: 8px; border-radius: 3px; background: var(--line); flex: none; }
  .shot-side span.on { background: var(--accent); color: var(--accent-ink); font-weight: 600; }
  .shot-side span.on::before { background: var(--accent-ink); opacity: 0.8; }
  .shot-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 14px; padding: 18px 20px 20px; }
  .shot-top { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; }
  .shot-top small { display: block; margin-bottom: 5px; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
  .shot-top strong { font-family: var(--heading); font-weight: var(--h-weight); font-size: 26px; line-height: 1; letter-spacing: -0.02em; }
  .shot-pill { padding: 5px 10px; border-radius: 999px; border: 1px solid var(--line); background: var(--soft); font-size: 12px; font-weight: 600; white-space: nowrap; }
  .shot-chart { display: flex; align-items: flex-end; gap: 8px; height: 104px; padding: 10px 12px; border: 1px solid var(--line); border-radius: 12px; background: var(--bg); }
  .shot-chart i { flex: 1; display: block; border-radius: 5px 5px 2px 2px; background: var(--line); }
  .shot-chart i.hi { background: var(--accent); }
  .shot-rows { display: flex; flex-direction: column; gap: 9px; }
  .shot-row { display: flex; align-items: center; gap: 10px; font-size: 12px; color: var(--muted); }
  .shot-row b { flex: none; width: 80px; font-weight: 600; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .shot-row i { position: relative; flex: 1; height: 7px; border-radius: 99px; background: var(--line); overflow: hidden; display: block; }
  .shot-row i::after { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: var(--w, 60%); border-radius: 99px; background: var(--accent); }

  /* ————— Capture mobile */
  .visual-mobile { display: flex; justify-content: center; }
  .phone { width: 250px; max-width: 76%; padding: 12px 10px 14px; border-radius: 36px; background: #12151b; border: 1px solid rgba(255,255,255,.12); box-shadow: 0 44px 80px -40px ${shadow}; }
  .phone-notch { width: 72px; height: 16px; margin: 0 auto 12px; border-radius: 99px; background: #05070a; }
  .phone-screen { border-radius: 26px; background: var(--bg); padding: 16px 14px 18px; text-align: left; }
  .phone-screen small { display: block; font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); }
  .phone-screen strong { display: block; margin: 4px 0 14px; font-family: var(--heading); font-weight: var(--h-weight); font-size: 22px; letter-spacing: -0.02em; }
  .phone-tile { height: 46px; margin-bottom: 9px; border-radius: 12px; background: var(--surface); border: 1px solid var(--line); }
  .phone-tile.hi { height: 74px; background: var(--accent); border-color: transparent; }
  .phone-tile.short { width: 62%; }

  /* ————— Collage de cartes */
  .collage-v { position: relative; width: 100%; max-width: 480px; height: 380px; margin: 0 auto; text-align: left; }
  .cv { position: absolute; width: 220px; padding: 18px 20px; border-radius: 18px; background: var(--surface); border: 1px solid var(--line); box-shadow: 0 34px 60px -34px ${shadow}; }
  .cv small { display: block; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
  .cv strong { display: block; margin: 6px 0 12px; font-family: var(--heading); font-weight: var(--h-weight); font-size: 30px; line-height: 1; letter-spacing: -0.025em; }
  .cv-bar { display: block; height: 7px; margin-top: 7px; border-radius: 99px; background: var(--line); overflow: hidden; }
  .cv-bar i { display: block; height: 100%; border-radius: 99px; background: var(--accent); }
  .cv-a { left: 0; top: 34px; transform: rotate(-4deg); }
  .cv-b { right: 0; top: 0; transform: rotate(3deg); }
  .cv-c { left: 50%; bottom: 0; transform: translateX(-50%) rotate(-1deg); background: var(--accent); color: var(--accent-ink); border-color: transparent; width: 200px; }
  .cv-c small { color: var(--accent-ink); opacity: 0.8; }
  .cv-c strong { margin-bottom: 0; color: var(--accent-ink); }

  /* ————— Cartes flottantes */
  .float-cards { position: relative; width: 100%; max-width: 500px; height: 400px; margin: 0 auto; text-align: left; }
  .fc { position: absolute; border-radius: 18px; background: var(--surface); border: 1px solid var(--line); box-shadow: 0 34px 60px -34px ${shadow}; }
  .fc-main { left: 0; top: 20px; width: 72%; padding: 20px 22px; }
  .fc-main small { display: block; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
  .fc-main strong { display: block; margin-top: 6px; font-family: var(--heading); font-weight: var(--h-weight); font-size: 36px; line-height: 1; letter-spacing: -0.03em; }
  .fc-pill { display: inline-block; margin-top: 10px; padding: 5px 10px; border-radius: 999px; border: 1px solid var(--line); background: var(--soft); font-size: 12px; font-weight: 600; }
  .fc-chart { display: flex; align-items: flex-end; gap: 7px; height: 84px; margin-top: 16px; }
  .fc-chart i { flex: 1; display: block; border-radius: 5px 5px 2px 2px; background: var(--line); }
  .fc-chart i.hi { background: var(--accent); }
  .fc-note { right: 0; top: 190px; width: 60%; padding: 16px 18px; transform: rotate(2deg); display: flex; flex-direction: column; gap: 6px; }
  .fc-stars { color: var(--accent); font-size: 14px; letter-spacing: 2px; }
  .fc-note b { font-size: 14px; line-height: 1.4; font-weight: 600; }
  .fc-note small { font-size: 12px; color: var(--muted); }
  .fc-mini { left: 4%; top: 280px; padding: 14px 18px; transform: rotate(-3deg); }
  .fc-mini small { display: block; font-size: 10px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
  .fc-mini strong { display: block; margin-top: 3px; font-family: var(--heading); font-weight: var(--h-weight); font-size: 22px; letter-spacing: -0.02em; }

  .grid { display: grid; grid-template-columns: minmax(0, 1.02fr) minmax(0, 1fr); gap: 52px; align-items: center; padding-top: 36px; flex: 1; }
  .layout-split-left .grid { padding-bottom: 40px; }
  .layout-split-right .grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1.02fr); }
  .layout-split-right .visual-col { order: -1; }
  .grid .copy { gap: 20px; }
  .grid .visual { max-width: none; }

  .bento-head { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.9fr); gap: 36px; align-items: end; padding-top: 30px; }
  .bento-head .copy { gap: 16px; }
  .bento-aside { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; padding-bottom: 6px; }
  .bento { display: grid; grid-template-columns: 1.15fr 1fr 1fr; grid-template-rows: auto auto; gap: 18px; margin-top: 44px; flex: 1; }
  .tile { border: 1px solid var(--line); border-radius: 22px; background: var(--surface); padding: 22px; overflow: hidden; }
  .tile-visual { grid-column: 1 / 3; grid-row: 1 / 3; padding: 0; border: 0; background: transparent; display: flex; align-items: center; }
  .tile-visual .visual { margin: 0; width: 100%; max-width: none; }
  .tile-visual .shot, .tile-visual .cadre { min-height: 100%; }
  .tile-visual .illus { min-height: 100%; object-fit: cover; }
  .tile-visual .float-cards, .tile-visual .collage-v { height: 380px; }
  .tile-proof { grid-column: 3; grid-row: 1; display: flex; flex-direction: column; justify-content: center; gap: 6px; }
  .tile-proof .proof { margin: 0; flex-direction: column; align-items: flex-start; gap: 8px; }
  .tile-proof .proof strong { font-size: 38px; }
  .tile-proof .proof-citation { align-items: flex-start; }
  .tile-proof .proof-logos { align-items: flex-start; }
  .tile-info { grid-column: 3; grid-row: 2; display: flex; flex-direction: column; justify-content: center; gap: 12px; }
  .tile-info .stats { flex-direction: column; gap: 10px; margin: 0; }
  .tile-info .stat strong { font-size: 22px; }
  .tile-link { font-size: 15px; font-weight: 600; color: var(--ink); text-decoration: underline; text-decoration-color: var(--accent); text-underline-offset: 4px; }
  .tile-note { margin: 0; font-size: 14px; line-height: 1.5; color: var(--muted); }

  @media (max-width: 860px) {
    .wrap { padding: 0 18px 56px; }
    .annonce { margin-top: 12px; padding: 7px 12px; font-size: 12px; gap: 7px; }
    .nav { height: 64px; }
    .nav-links { gap: 18px; font-size: 13px; }
    .nav-centre .nav-links { display: none; }
    .nav-links a:nth-child(n+3) { display: none; }
    .nav-cta { min-height: 44px; padding: 0 14px; }
    h1 { font-size: var(--h1-m); line-height: 1.1; letter-spacing: -0.02em; }
    .sub { font-size: 16px; }
    .copy { gap: 15px; }
    .center { padding-top: 22px; }
    .grid { grid-template-columns: 1fr; gap: 32px; padding-top: 22px; padding-bottom: 20px; }
    .layout-split-right .grid { grid-template-columns: 1fr; }
    .layout-split-right .visual-col { order: 0; }
    .actions { width: 100%; }
    .actions .btn, .actions .btn-ghost { width: 100%; }
    .field { flex-direction: column; max-width: 100%; padding: 0; border: 0; background: transparent; gap: 10px; }
    .field input { height: 52px; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
    .field .btn { width: 100%; min-height: 52px; }
    .visual { margin-top: 32px; }
    .cadre, .shot { border-radius: 14px; }
    .cadre-body { grid-template-columns: 1fr; gap: 16px; padding: 18px 16px; }
    .cadre-copy b { font-size: 21px; }
    .shot-side { display: none; }
    .shot-main { padding: 14px 14px 16px; gap: 11px; }
    .shot-top strong { font-size: 21px; }
    .shot-chart { height: 76px; }
    .shot-row:nth-child(n+3) { display: none; }
    .collage-v { height: 320px; max-width: 340px; }
    .cv { width: 180px; padding: 14px 16px; }
    .cv strong { font-size: 24px; }
    .cv-c { width: 170px; }
    .float-cards { height: 340px; max-width: 340px; }
    .fc-main { width: 78%; padding: 16px 18px; }
    .fc-main strong { font-size: 28px; }
    .fc-note { width: 66%; top: 164px; }
    .fc-mini { top: 262px; }
    .stats { gap: 12px 22px; }
    .stat strong { font-size: 23px; }
    .proof strong { font-size: 26px; }
    .proof-logos .logos span:nth-child(n+4) { display: none; }
    .layout-image-bg .bg-copy { padding: 40px 0 72px; }
    .proof-band { padding-top: 26px; }
    .bento-head { grid-template-columns: 1fr; gap: 20px; align-items: start; padding-top: 18px; }
    .bento-aside { align-items: flex-start; }
    .bento { grid-template-columns: 1fr; grid-template-rows: none; gap: 14px; margin-top: 28px; }
    .tile-visual, .tile-proof, .tile-info { grid-column: auto; grid-row: auto; }
    .tile { padding: 18px; border-radius: 18px; }
    .tile-visual { padding: 0; }
    .tile-proof .proof strong { font-size: 32px; }
    .tile-visual .float-cards, .tile-visual .collage-v { height: 320px; }
  }`;
}

export function buildHeroHtml(inputState) {
  const s = safeState(inputState);
  const pair = fontPair(s.fontId);
  const bg = backgroundById(s.bgId);
  const title = (s.content.title || 'Hero').replace(/\s+/g, ' ').slice(0, 70);
  const fontHref = googleFontsHref(pair);
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(s.content.brand)} · ${esc(title)}</title>
  <meta name="description" content="${esc(s.content.subtitle || s.content.title)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${fontHref}">
  <style>
  ${heroCss(s)}
  </style>
</head>
<body>
  <!-- Hero « ${esc(layoutLabel(s.layout))} » · fond : ${esc(bg.nom)} (${esc(bg.type)}) · source : ${esc(bg.source)} · polices : ${esc(pair.nom)} -->
  ${heroBody(s)}
</body>
</html>
`;
}

export function heroFileName(state) {
  const s = safeState(state);
  const slug = (s.content.brand + '-' + layoutLabel(s.layout))
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `hero-${slug || 'maison-digitale'}.html`;
}
