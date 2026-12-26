// Bibliothèque de fonds de hero v2 : 75 fonds CSS, 18 fonds « en design » (vecteurs dessinés),
// 8 fonds « image de produit » (maquettes) et 48 photos Unsplash vérifiées (HTTP 200 le 26 déc. 2026).
// Chaque fond CSS cite sa source : un composant réel de 21st.dev, ou le SaaS qui a inspiré le traitement.
// Un fond : { id, nom, kind, type, tone, ambiance, layouts, base, source, css?, after?, decor? }
import { NOISE } from './decor.js';

export const TYPE_LABELS = {
  degrade: 'Dégradé',
  halo: 'Halo lumineux unique',
  grille: 'Grille fine',
  points: 'Points',
  rayures: 'Rayures',
  arcs: 'Anneaux / arcs',
  aurore: 'Aurore douce',
  bruit: 'Bruit',
  papier: 'Papier / grain',
  halftone: 'Halftone',
  topo: 'Lignes topographiques',
  vagues: 'Vagues / blobs organiques',
  verre: 'Verre',
  photo: 'Photo',
  motif: 'Motif dessiné',
  produit: 'Image de produit',
  marque: 'Fond de marque',
  metal: 'Texture métallique',
  damier: 'Damier / échelle',
  mesh: 'Mesh / aurore doux',
  transition: 'Transition de sections',
};

const ALL = ['center', 'split-left', 'split-right', 'image-bg', 'form', 'bento'];
const CENTRE = ['center', 'image-bg', 'form'];
const SPLIT = ['split-left', 'split-right', 'bento'];
const HERO = ['center', 'split-left', 'split-right', 'image-bg'];
const EDGE = ['split-left', 'split-right', 'bento', 'image-bg'];

// Créateur d'entrée CSS : css = déclarations sur .hero, after = déclarations sur .hero::after.
const c = (id, nom, type, tone, ambiance, layouts, base, source, css, after) => ({
  id,
  nom,
  kind: 'css',
  type: TYPE_LABELS[type],
  tone,
  ambiance,
  layouts,
  base,
  source,
  css,
  ...(after ? { after } : {}),
});

const CSS_BACKGROUNDS = [
  // ————————————— Dégradés (12) : deux teintes maximum, jamais de boules floues.
  c('deg-aube', 'Aube', 'degrade', 'clair', 'Lumineux', ALL, '#fff8f1', '21st.dev — Gradient Backgrounds (meghtrix)', 'background-image: linear-gradient(180deg, #fffaf4 0%, #ffe9d6 100%);'),
  c('deg-brume', 'Brume bleue', 'degrade', 'clair', 'Calme', ALL, '#f2f6fd', 'inspiré de Stripe', 'background-image: linear-gradient(168deg, #f7f9fe 0%, #e2ebfa 100%);'),
  c('deg-menthe', 'Menthe pâle', 'degrade', 'clair', 'Calme', ALL, '#f1faf6', 'inspiré de Mintlify', 'background-image: linear-gradient(172deg, #f6fcf9 0%, #dff3ea 100%);'),
  c('deg-sable', 'Sable', 'degrade', 'clair', 'Chaleureux', ALL, '#faf5ed', 'inspiré de Framer', 'background-image: linear-gradient(170deg, #fdf9f3 0%, #f0e6d7 100%);'),
  c('deg-encre', 'Encre', 'degrade', 'sombre', 'Nuit', ALL, '#0a0c10', 'inspiré de Vercel', 'background-image: linear-gradient(180deg, #07080a 0%, #141821 100%);'),
  c('deg-nuit', 'Nuit profonde', 'degrade', 'sombre', 'Nuit', ALL, '#0b1220', 'inspiré de Linear', 'background-image: linear-gradient(175deg, #080d18 0%, #0f1b2f 100%);'),
  c('deg-foret', 'Forêt', 'degrade', 'sombre', 'Nuit', ALL, '#0a1712', 'inspiré de Supabase', 'background-image: linear-gradient(175deg, #07110d 0%, #0e241b 100%);'),
  c('deg-prune', 'Prune', 'degrade', 'sombre', 'Nuit', ALL, '#120e1a', '21st.dev — Dark Gradient Background (Jatin Yadav)', 'background-image: linear-gradient(175deg, #0e0b15 0%, #1e1532 100%);'),
  c('deg-corail', 'Corail nuit', 'degrade', 'sombre', 'Nuit', ALL, '#150d0b', 'inspiré de Resend', 'background-image: linear-gradient(172deg, #0e0908 0%, #26130e 100%);'),
  c('deg-ardoise', 'Ardoise', 'degrade', 'sombre', 'Technique', ALL, '#11141a', '21st.dev — Elegant Dark Pattern (Jatin Yadav)', 'background-image: linear-gradient(180deg, #0d1015 0%, #1a1f29 100%);'),
  c('deg-creme', 'Crème papier', 'degrade', 'clair', 'Éditorial', ALL, '#fbfaf6', 'inspiré de Webflow', 'background-image: linear-gradient(170deg, #fdfcf9 0%, #f0ede4 100%);'),
  c('deg-rose', 'Rose poudré', 'degrade', 'clair', 'Lumineux', ALL, '#fff5f4', 'inspiré de PostHog', 'background-image: linear-gradient(170deg, #fff8f7 0%, #fde5e0 100%);'),

  // ————————————— Halo lumineux unique (8) : un seul halo, calme au centre.
  c('halo-blanc', 'Halo blanc', 'halo', 'clair', 'Lumineux', HERO, '#ffffff', 'inspiré de Stripe', 'background-image: radial-gradient(900px 480px at 50% -10%, rgba(31,78,255,.10), transparent 70%);'),
  c('halo-menthe', 'Halo menthe', 'halo', 'clair', 'Calme', CENTRE, '#fbfdfc', '21st.dev — Background Components — soft-green-glow (meghtrix)', 'background-image: radial-gradient(820px 440px at 50% -8%, rgba(62,207,142,.16), transparent 70%);'),
  c('halo-vert-nuit', 'Halo vert nuit', 'halo', 'sombre', 'Nuit', CENTRE, '#0a0f0d', 'inspiré de Supabase', 'background-image: radial-gradient(900px 520px at 50% -5%, rgba(62,207,142,.22), transparent 65%);'),
  c('halo-fin', 'Halo fin', 'halo', 'sombre', 'Nuit', CENTRE, '#050506', 'inspiré de Vercel', 'background-image: radial-gradient(720px 420px at 50% 0%, rgba(255,255,255,.10), transparent 65%);'),
  c('halo-citron', 'Halo citron', 'halo', 'clair', 'Lumineux', CENTRE, '#fbfcf2', '21st.dev — Gradient Backgrounds — amber-glow-background (meghtrix)', 'background-image: radial-gradient(760px 420px at 50% -6%, rgba(215,242,75,.22), transparent 68%);'),
  c('halo-ambre', 'Halo ambre', 'halo', 'sombre', 'Chaleureux', CENTRE, '#140f0a', '21st.dev — Honey Ember Background (bidyut10)', 'background-image: radial-gradient(800px 460px at 50% -8%, rgba(255,150,60,.20), transparent 68%);'),
  c('halo-bleu-nuit', 'Halo bleu nuit', 'halo', 'sombre', 'Nuit', CENTRE, '#070b14', 'inspiré de Linear', 'background-image: radial-gradient(860px 480px at 50% -8%, rgba(90,130,255,.28), transparent 68%);'),
  c('halo-rose', 'Halo rose', 'halo', 'clair', 'Lumineux', CENTRE, '#fdf7f9', '21st.dev — Rosewood Blush (Serafim)', 'background-image: radial-gradient(820px 460px at 50% -8%, rgba(255,120,170,.18), transparent 68%);'),

  // ————————————— Grille fine (6)
  c('grille-ardoise', 'Grille ardoise', 'grille', 'sombre', 'Technique', HERO, '#08090c', 'inspiré de Linear', 'background-image: linear-gradient(rgba(255,255,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.055) 1px, transparent 1px); background-size: 48px 48px;'),
  c('grille-papier', 'Grille papier', 'grille', 'clair', 'Éditorial', HERO, '#fbfbfa', '21st.dev — Background snippets — background-grid-fuchsia (Julien Thibeaut)', 'background-image: linear-gradient(rgba(17,24,39,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(17,24,39,.05) 1px, transparent 1px); background-size: 44px 44px;'),
  c('grille-verte', 'Grille verte', 'grille', 'sombre', 'Technique', HERO, '#0b1210', 'inspiré de Supabase', 'background-image: linear-gradient(rgba(62,207,142,.10) 1px, transparent 1px), linear-gradient(90deg, rgba(62,207,142,.10) 1px, transparent 1px); background-size: 40px 40px;'),
  c('grille-bleue', 'Grille bleue', 'grille', 'clair', 'Technique', HERO, '#f7f9fe', '21st.dev — Vignette Grid Background (Rushil Dhinoja)', 'background-image: linear-gradient(rgba(31,78,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(31,78,255,.07) 1px, transparent 1px); background-size: 36px 36px;'),
  c('grille-dense', 'Grille dense', 'grille', 'clair', 'Technique', HERO, '#fafaf8', '21st.dev — Gradient Blur Bg — gradient-small-grid-bg (meghtrix)', 'background-image: linear-gradient(rgba(17,24,39,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(17,24,39,.035) 1px, transparent 1px); background-size: 24px 24px;'),
  c('grille-imprimee', 'Grille imprimée', 'grille', 'sombre', 'Éditorial', HERO, '#0d0f11', '21st.dev — Background snippets — background-radial-dark-gray (Julien Thibeaut)', 'background-image: linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px); background-size: 60px 60px;'),

  // ————————————— Points (6)
  c('points-encre', 'Points encre', 'points', 'clair', 'Éditorial', ALL, '#fbfbfa', '21st.dev — Dot Pattern (Dillion Verma)', 'background-image: radial-gradient(rgba(17,24,39,.16) 1px, transparent 1.3px); background-size: 22px 22px;'),
  c('points-bleus', 'Points bleus', 'points', 'clair', 'Calme', ALL, '#f6f9ff', '21st.dev — Dot Pattern (Ali Imam)', 'background-image: radial-gradient(rgba(31,78,255,.20) 1px, transparent 1.3px); background-size: 24px 24px;'),
  c('points-nuit', 'Points nuit', 'points', 'sombre', 'Nuit', ALL, '#08090c', '21st.dev — Dot Matrix (bagherifarzad)', 'background-image: radial-gradient(rgba(255,255,255,.13) 1px, transparent 1.3px); background-size: 24px 24px;'),
  c('points-menthe', 'Points menthe', 'points', 'sombre', 'Technique', ALL, '#07100c', '21st.dev — Gradient Dots (Shaban)', 'background-image: radial-gradient(rgba(62,207,142,.20) 1.2px, transparent 1.4px); background-size: 26px 26px;'),
  c('points-denses', 'Points denses', 'points', 'sombre', 'Technique', ALL, '#0c0e13', '21st.dev — Dot Matrix (bagherifarzad)', 'background-image: radial-gradient(rgba(255,255,255,.08) .8px, transparent 1px); background-size: 14px 14px;'),
  c('points-ambre', 'Points ambre', 'points', 'clair', 'Chaleureux', ALL, '#fdf8f0', '21st.dev — Dot Pattern (Dillion Verma)', 'background-image: radial-gradient(rgba(190,110,30,.20) 1px, transparent 1.3px); background-size: 22px 22px;'),

  // ————————————— Rayures (4)
  c('rayures-papier', 'Rayures papier', 'rayures', 'clair', 'Éditorial', ALL, '#fbfbfa', '21st.dev — Background snippets (Julien Thibeaut)', 'background-image: repeating-linear-gradient(135deg, rgba(17,24,39,.045) 0 1px, transparent 1px 14px);'),
  c('rayures-baies', 'Rayures baies', 'rayures', 'clair', 'Technique', ALL, '#f7f9ff', '21st.dev — Gradient bars Background (waiz)', 'background-image: repeating-linear-gradient(90deg, rgba(31,78,255,.07) 0 1px, transparent 1px 28px);'),
  c('rayures-nuit', 'Rayures nuit', 'rayures', 'sombre', 'Technique', ALL, '#080a0f', '21st.dev — Elegant Dark Pattern (Jatin Yadav)', 'background-image: repeating-linear-gradient(135deg, rgba(255,255,255,.05) 0 1px, transparent 1px 16px);'),
  c('rayures-fines', 'Rayures diagonales', 'rayures', 'sombre', 'Technique', ALL, '#0d1016', '21st.dev — Gradient bars Background (waiz)', 'background-image: repeating-linear-gradient(45deg, rgba(255,255,255,.045) 0 1px, transparent 1px 10px);'),

  // ————————————— Anneaux / arcs CSS (4)
  c('arcs-papier', 'Arcs papier', 'arcs', 'clair', 'Calme', HERO, '#fbfbfa', '21st.dev — Radial Lines (Ali Imam)', 'background-image: repeating-radial-gradient(circle at 50% 118%, transparent 0 26px, rgba(17,24,39,.07) 26px 27px);'),
  c('arcs-nuit', 'Arcs nuit', 'arcs', 'sombre', 'Nuit', HERO, '#07090d', '21st.dev — Radial Lines (Ali Imam)', 'background-image: repeating-radial-gradient(circle at 50% 120%, transparent 0 30px, rgba(255,255,255,.06) 30px 31px);'),
  c('arcs-verts', 'Arcs verts', 'arcs', 'sombre', 'Technique', HERO, '#08110d', 'inspiré de Supabase', 'background-image: repeating-radial-gradient(circle at 50% 115%, transparent 0 34px, rgba(62,207,142,.11) 34px 35px);'),
  c('arcs-bleus', 'Arcs bleus', 'arcs', 'clair', 'Technique', HERO, '#f8faff', '21st.dev — Radial Lines (Ali Imam)', 'background-image: repeating-radial-gradient(circle at 50% -30%, transparent 0 60px, rgba(31,78,255,.08) 60px 61px);'),

  // ————————————— Aurores douces (5) : une seule teinte, deux nappes discrètes.
  c('aurore-verte', 'Aurore verte', 'aurore', 'sombre', 'Nuit', ALL, '#070c0a', 'inspiré de Supabase', 'background-image: linear-gradient(115deg, transparent 30%, rgba(62,207,142,.16) 46%, transparent 58%), linear-gradient(65deg, transparent 34%, rgba(62,207,142,.08) 52%, transparent 66%);'),
  c('aurore-bleue', 'Aurore bleue', 'aurore', 'sombre', 'Nuit', ALL, '#070a12', 'inspiré de Linear', 'background-image: linear-gradient(115deg, transparent 30%, rgba(106,140,255,.16) 46%, transparent 58%), linear-gradient(65deg, transparent 34%, rgba(106,140,255,.08) 52%, transparent 66%);'),
  c('aurore-corail', 'Aurore corail', 'aurore', 'sombre', 'Nuit', ALL, '#120c0b', 'inspiré de Resend', 'background-image: linear-gradient(115deg, transparent 30%, rgba(255,120,90,.14) 46%, transparent 58%), linear-gradient(65deg, transparent 34%, rgba(255,120,90,.07) 52%, transparent 66%);'),
  c('aurore-papier', 'Aurore papier', 'aurore', 'clair', 'Calme', ALL, '#fafaf8', 'inspiré de Stripe', 'background-image: linear-gradient(115deg, transparent 30%, rgba(31,78,255,.06) 46%, transparent 58%), linear-gradient(65deg, transparent 34%, rgba(31,78,255,.04) 52%, transparent 66%);'),
  c('aurore-menthe', 'Aurore menthe', 'aurore', 'clair', 'Calme', ALL, '#f6fbf8', 'inspiré de Mintlify', 'background-image: linear-gradient(115deg, transparent 30%, rgba(30,160,110,.10) 46%, transparent 58%), linear-gradient(65deg, transparent 34%, rgba(30,160,110,.05) 52%, transparent 66%);'),

  // ————————————— Bruit (3)
  c('bruit-charbon', 'Bruit charbon', 'bruit', 'sombre', 'Minéral', ALL, '#0d0e11', '21st.dev — Dither Background (Dmitry)', 'background-image: none;', `background-image: ${NOISE}; opacity: .22; mix-blend-mode: screen;`),
  c('bruit-papier', 'Bruit papier', 'bruit', 'clair', 'Minéral', ALL, '#f5f2ec', '21st.dev — Background snippets (Julien Thibeaut)', 'background-image: none;', `background-image: ${NOISE}; opacity: .18; mix-blend-mode: multiply;`),
  c('bruit-neige', 'Bruit neige', 'bruit', 'clair', 'Minéral', ALL, '#f9f9f8', '21st.dev — Background snippets (Julien Thibeaut)', 'background-image: none;', `background-image: ${NOISE}; opacity: .12; mix-blend-mode: multiply;`),

  // ————————————— Papier / grain (4)
  c('papier-lin', 'Papier lin', 'papier', 'clair', 'Éditorial', ALL, '#f7f4ee', '21st.dev — Background snippets (Julien Thibeaut)', 'background-image: repeating-linear-gradient(90deg, rgba(120,100,70,.035) 0 1px, transparent 1px 3px), repeating-linear-gradient(0deg, rgba(120,100,70,.025) 0 1px, transparent 1px 3px);'),
  c('papier-grain', 'Papier grain', 'papier', 'clair', 'Chaleureux', ALL, '#f6f1e8', '21st.dev — Grainy Light Leak Shader Background (Kedhareswer Naidu)', 'background-image: linear-gradient(170deg, #fbf8f2 0%, #efe8da 100%);', `background-image: ${NOISE}; opacity: .20; mix-blend-mode: multiply;`),
  c('papier-ardoise', 'Papier ardoise', 'papier', 'sombre', 'Minéral', ALL, '#101216', '21st.dev — Grainy Light Leak Shader Background (Kedhareswer Naidu)', 'background-image: linear-gradient(170deg, #0d0f12 0%, #181b21 100%);', `background-image: ${NOISE}; opacity: .16; mix-blend-mode: screen;`),
  c('papier-kraft', 'Papier kraft', 'papier', 'clair', 'Chaleureux', ALL, '#efe7d8', '21st.dev — Background snippets (Julien Thibeaut)', 'background-image: linear-gradient(165deg, #f5efe3 0%, #e8dcc7 100%);', `background-image: ${NOISE}; opacity: .24; mix-blend-mode: multiply;`),

  // ————————————— Halftone (3)
  c('halftone-papier', 'Halftone papier', 'halftone', 'clair', 'Éditorial', ALL, '#fbfbfa', '21st.dev — Dot Matrix (bagherifarzad)', 'background-image: radial-gradient(rgba(17,24,39,.14) 1.6px, transparent 1.8px); background-size: 10px 10px;'),
  c('halftone-nuit', 'Halftone nuit', 'halftone', 'sombre', 'Technique', ALL, '#08090c', '21st.dev — Dot Matrix (bagherifarzad)', 'background-image: radial-gradient(rgba(255,255,255,.12) 1.4px, transparent 1.6px); background-size: 9px 9px;'),
  c('halftone-vert', 'Halftone vert', 'halftone', 'sombre', 'Technique', ALL, '#08110d', '21st.dev — Stipple Tidal Moon (Moonshot)', 'background-image: radial-gradient(rgba(62,207,142,.17) 1.6px, transparent 1.8px); background-size: 10px 10px;', 'background-image: linear-gradient(180deg, var(--bg) 0%, transparent 38%, transparent 72%, var(--bg) 100%);'),

  // ————————————— Vagues / blobs organiques (4) : deux coins seulement, deux teintes max.
  c('vagues-sable', 'Vagues sable', 'vagues', 'clair', 'Chaleureux', ALL, '#fbf8f2', '21st.dev — Wavy (Bundui.io)', 'background-image: radial-gradient(60% 46% at 8% 102%, rgba(214,180,130,.30), transparent 70%), radial-gradient(52% 40% at 94% 104%, rgba(196,170,130,.22), transparent 70%);'),
  c('vagues-menthe', 'Vagues menthe', 'vagues', 'clair', 'Organique', ALL, '#f5fbf8', '21st.dev — Wavy (Bundui.io)', 'background-image: radial-gradient(60% 46% at 8% 102%, rgba(90,200,160,.24), transparent 70%), radial-gradient(52% 40% at 94% 104%, rgba(120,210,190,.18), transparent 70%);'),
  c('vagues-nuit', 'Vagues nuit', 'vagues', 'sombre', 'Nuit', ALL, '#070b12', '21st.dev — Floating paths (Bundui.io)', 'background-image: radial-gradient(60% 46% at 8% 102%, rgba(90,130,255,.22), transparent 70%), radial-gradient(52% 40% at 94% 104%, rgba(90,130,255,.12), transparent 70%);'),
  c('vagues-rouille', 'Vagues rouille', 'vagues', 'sombre', 'Chaleureux', ALL, '#140e0a', '21st.dev — Gradient Wave (Ali Imam)', 'background-image: radial-gradient(60% 46% at 8% 102%, rgba(255,140,80,.16), transparent 70%), radial-gradient(52% 40% at 94% 104%, rgba(255,140,80,.08), transparent 70%);'),

  // ————————————— Verre (4)
  c('verre-givre', 'Verre givré', 'verre', 'clair', 'Calme', ALL, '#eef2f9', '21st.dev — Glass Fold (Meer bahadin)', 'background-image: linear-gradient(135deg, rgba(255,255,255,.90), rgba(255,255,255,.25) 45%, rgba(190,210,255,.35));'),
  c('verre-menthe', 'Verre menthe', 'verre', 'clair', 'Calme', ALL, '#e9f5ef', '21st.dev — Glass Fold (Meer bahadin)', 'background-image: linear-gradient(135deg, rgba(255,255,255,.88), rgba(210,245,225,.30) 50%, rgba(170,225,220,.35));'),
  c('verre-fume', 'Verre fumé', 'verre', 'sombre', 'Technique', ALL, '#101319', '21st.dev — Glass Fold (Meer bahadin)', 'background-image: linear-gradient(135deg, rgba(255,255,255,.10), transparent 42%, rgba(120,150,255,.14));'),
  c('verre-cuivre', 'Verre cuivre', 'verre', 'sombre', 'Chaleureux', ALL, '#17110d', '21st.dev — Glass Fold (Meer bahadin)', 'background-image: linear-gradient(135deg, rgba(255,190,130,.13), transparent 45%, rgba(255,120,80,.12));'),

  // ————————————— Fonds de marque : aplat + une forme (5)
  c('marque-bande', 'Bande franche', 'marque', 'clair', 'Éditorial', CENTRE, '#f4f5f9', 'inspiré de Stripe', 'background-image: linear-gradient(180deg, #eef2fb 0%, #f9fafd 100%);', 'background-image: radial-gradient(60% 70% at 100% 0%, rgba(31,78,255,.14), transparent 70%);'),
  c('marque-disque', 'Disque corail', 'marque', 'clair', 'Lumineux', HERO, '#faf7f2', 'inspiré de PostHog', 'background-image: none;', 'background-image: radial-gradient(circle at 90% 8%, rgba(255,106,61,.22) 0 180px, transparent 181px);'),
  c('marque-arche', 'Arche blanche', 'marque', 'sombre', 'Nuit', CENTRE, '#0a0b0d', 'inspiré de Vercel', 'background-image: none;', 'background-image: radial-gradient(circle at 50% -40%, rgba(255,255,255,.12) 0 380px, transparent 381px);'),
  c('marque-vert', 'Coin vert', 'marque', 'sombre', 'Technique', CENTRE, '#0b1210', 'inspiré de Supabase', 'background-image: none;', 'background-image: conic-gradient(from 180deg at 86% 12%, rgba(62,207,142,.24), transparent 30%);'),
  c('marque-safran', 'Disque safran', 'marque', 'clair', 'Chaleureux', CENTRE, '#fdf6e8', '21st.dev — Honey Ember Background (bidyut10)', 'background-image: none;', 'background-image: radial-gradient(circle at 10% 92%, rgba(240,170,40,.28) 0 220px, transparent 221px);'),

  // ————————————— Texture métallique (3)
  c('metal-acier', 'Acier brossé', 'metal', 'clair', 'Minéral', ALL, '#d9dde3', '21st.dev — Oceanic Shimmer (Serafim)', 'background-image: linear-gradient(115deg, #eef1f4 0%, #cfd5dd 22%, #eceff2 44%, #c8ced7 66%, #e9edf1 100%);'),
  c('metal-nuit', 'Métal nuit', 'metal', 'sombre', 'Minéral', ALL, '#14171c', '21st.dev — Oceanic Shimmer (Serafim)', 'background-image: linear-gradient(115deg, #181c22 0%, #222833 28%, #12151a 52%, #1e242e 76%, #12151a 100%);'),
  c('metal-or', 'Métal doré', 'metal', 'sombre', 'Chaleureux', ALL, '#1a150c', '21st.dev — Oceanic Shimmer (Serafim)', 'background-image: linear-gradient(115deg, #1a150c 0%, #2b2213 26%, #15110a 50%, #2a2112 74%, #14100a 100%);'),

  // ————————————— Damier / échelle (4)
  c('damier-clair', 'Damier clair', 'damier', 'clair', 'Éditorial', ALL, '#fbfbfa', '21st.dev — Tiles (lukacho)', 'background-image: conic-gradient(rgba(17,24,39,.05) 25%, transparent 0 50%, rgba(17,24,39,.05) 0 75%, transparent 0); background-size: 32px 32px;'),
  c('damier-nuit', 'Damier nuit', 'damier', 'sombre', 'Technique', ALL, '#090b0f', '21st.dev — Tiles (lukacho)', 'background-image: conic-gradient(rgba(255,255,255,.05) 25%, transparent 0 50%, rgba(255,255,255,.05) 0 75%, transparent 0); background-size: 36px 36px;'),
  c('damier-vert', 'Damier vert', 'damier', 'sombre', 'Technique', ALL, '#08110d', '21st.dev — Tiles (lukacho)', 'background-image: conic-gradient(rgba(62,207,142,.07) 25%, transparent 0 50%, rgba(62,207,142,.07) 0 75%, transparent 0); background-size: 30px 30px;'),
  c('echelle-papier', 'Papier réglé', 'damier', 'clair', 'Éditorial', ALL, '#f8f9fa', '21st.dev — Background snippets (Julien Thibeaut)', 'background-image: repeating-linear-gradient(90deg, rgba(17,24,39,.05) 0 1px, transparent 1px 12px), repeating-linear-gradient(0deg, rgba(17,24,39,.06) 0 1px, transparent 1px 48px);'),
];

// ————————————————————————————— Fonds « en design » : vecteurs dessinés (18)
const d = (id, nom, type, tone, ambiance, layouts, base, source, decor) => ({
  id,
  nom,
  kind: 'design',
  type,
  tone,
  ambiance,
  layouts,
  base,
  source,
  decor,
});

const DESIGN_BACKGROUNDS = [
  // Anneaux / arcs de lignes (3)
  d('design-arcs-clair', 'Arcs de lignes', 'Anneaux / arcs', 'clair', 'Éditorial', HERO, '#fbfaf7', '21st.dev — Radial Lines (Ali Imam)', `<svg class="d-br" viewBox="0 0 600 400" aria-hidden="true" style="color:var(--accent);opacity:.42"><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="600" cy="400" r="110"/><circle cx="600" cy="400" r="160"/><circle cx="600" cy="400" r="210"/><circle cx="600" cy="400" r="260"/><circle cx="600" cy="400" r="310"/><circle cx="600" cy="400" r="360"/></g></svg>`),
  d('design-arcs-nuit', 'Arcs nuit', 'Anneaux / arcs', 'sombre', 'Nuit', HERO, '#07090d', '21st.dev — Radial Lines (Ali Imam)', `<svg class="d-bl" viewBox="0 0 600 400" aria-hidden="true" style="color:var(--accent);opacity:.40"><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="0" cy="400" r="110"/><circle cx="0" cy="400" r="160"/><circle cx="0" cy="400" r="210"/><circle cx="0" cy="400" r="260"/><circle cx="0" cy="400" r="310"/><circle cx="0" cy="400" r="360"/></g></svg>`),
  d('design-arcs-verts', 'Arcs verts', 'Anneaux / arcs', 'sombre', 'Technique', HERO, '#08110d', 'inspiré de Supabase', `<svg class="d-br" viewBox="0 0 600 400" aria-hidden="true" style="color:var(--accent);opacity:.38"><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="600" cy="400" r="90"/><circle cx="600" cy="400" r="140"/><circle cx="600" cy="400" r="190"/><circle cx="600" cy="400" r="240"/><circle cx="600" cy="400" r="290"/></g></svg>`),
  // Soleils (2)
  d('design-soleil-clair', 'Soleil clair', 'Motif dessiné', 'clair', 'Chaleureux', ALL, '#fdf7ec', '21st.dev — Gradient Backgrounds — sunrise-glow (meghtrix)', `<svg class="d-br" viewBox="0 0 400 400" aria-hidden="true" style="color:var(--accent);opacity:.42"><circle cx="320" cy="320" r="110" fill="currentColor"/><circle cx="320" cy="320" r="158" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".6"/><circle cx="320" cy="320" r="206" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".35"/></svg>`),
  d('design-soleil-nuit', 'Soleil de nuit', 'Motif dessiné', 'sombre', 'Chaleureux', CENTRE, '#140e0a', '21st.dev — Honey Ember Background (bidyut10)', `<svg class="d-br" viewBox="0 0 400 400" aria-hidden="true" style="color:var(--accent);opacity:.45"><circle cx="320" cy="320" r="120" fill="currentColor" opacity=".7"/><circle cx="320" cy="320" r="170" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".6"/><circle cx="320" cy="320" r="220" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".3"/></svg>`),
  // Grilles en perspective (2)
  d('design-perspective-clair', 'Grille en perspective', 'Motif dessiné', 'clair', 'Technique', ALL, '#f8f9fc', '21st.dev — Grid Beam (cult/ui)', `<svg class="d-b" viewBox="0 0 900 380" preserveAspectRatio="none" aria-hidden="true" style="color:var(--accent);opacity:.30"><g stroke="currentColor" stroke-width="1.2" fill="none"><path d="M450 0 L-120 380 M450 0 L60 380 M450 0 L250 380 M450 0 L400 380 M450 0 L500 380 M450 0 L650 380 M450 0 L840 380 M450 0 L1020 380"/><path d="M0 70 H900 M0 120 H900 M0 170 H900 M0 230 H900 M0 300 H900 M0 360 H900" opacity=".7"/></g></svg>`),
  d('design-perspective-nuit', 'Perspective nuit', 'Motif dessiné', 'sombre', 'Technique', ALL, '#080a0f', '21st.dev — Grid Beam (cult/ui)', `<svg class="d-b" viewBox="0 0 900 380" preserveAspectRatio="none" aria-hidden="true" style="color:var(--accent);opacity:.30"><g stroke="currentColor" stroke-width="1.2" fill="none"><path d="M450 0 L-120 380 M450 0 L60 380 M450 0 L250 380 M450 0 L400 380 M450 0 L500 380 M450 0 L650 380 M450 0 L840 380 M450 0 L1020 380"/><path d="M0 70 H900 M0 120 H900 M0 170 H900 M0 230 H900 M0 300 H900 M0 360 H900" opacity=".7"/></g></svg>`),
  // Échiquier incliné (2)
  d('design-echiquier-nuit', 'Échiquier incliné', 'Damier / échelle', 'sombre', 'Technique', EDGE, '#090b0f', '21st.dev — Tiles (lukacho)', `<svg class="d-br" viewBox="0 0 420 300" aria-hidden="true" style="color:var(--ink);opacity:.10"><defs><pattern id="chk-n" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="currentColor"/><rect x="18" y="18" width="18" height="18" fill="currentColor"/></pattern></defs><rect x="40" y="-50" width="420" height="380" fill="url(#chk-n)" transform="rotate(-12 250 140)"/></svg>`),
  d('design-echiquier-clair', 'Échiquier clair', 'Damier / échelle', 'clair', 'Éditorial', EDGE, '#fbfaf7', '21st.dev — Tiles (lukacho)', `<svg class="d-br" viewBox="0 0 420 300" aria-hidden="true" style="color:var(--ink);opacity:.09"><defs><pattern id="chk-l" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="currentColor"/><rect x="18" y="18" width="18" height="18" fill="currentColor"/></pattern></defs><rect x="40" y="-50" width="420" height="380" fill="url(#chk-l)" transform="rotate(-12 250 140)"/></svg>`),
  // Lignes d'ondes (2)
  d('design-ondes-clair', 'Lignes d’ondes claires', 'Motif dessiné', 'clair', 'Calme', ALL, '#f8fafc', '21st.dev — Wavy (Bundui.io)', `<svg class="d-b" viewBox="0 0 900 220" preserveAspectRatio="none" aria-hidden="true" style="color:var(--accent);opacity:.34"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M0 60 Q112 0 225 60 T450 60 T675 60 T900 60"/><path d="M0 100 Q112 40 225 100 T450 100 T675 100 T900 100" opacity=".7"/><path d="M0 140 Q112 80 225 140 T450 140 T675 140 T900 140" opacity=".45"/><path d="M0 180 Q112 120 225 180 T450 180 T675 180 T900 180" opacity=".25"/></g></svg>`),
  d('design-ondes-nuit', 'Lignes d’ondes nuit', 'Motif dessiné', 'sombre', 'Calme', ALL, '#080a10', '21st.dev — Wavy (Bundui.io)', `<svg class="d-b" viewBox="0 0 900 220" preserveAspectRatio="none" aria-hidden="true" style="color:var(--accent);opacity:.34"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M0 60 Q112 0 225 60 T450 60 T675 60 T900 60"/><path d="M0 100 Q112 40 225 100 T450 100 T675 100 T900 100" opacity=".7"/><path d="M0 140 Q112 80 225 140 T450 140 T675 140 T900 140" opacity=".45"/><path d="M0 180 Q112 120 225 180 T450 180 T675 180 T900 180" opacity=".25"/></g></svg>`),
  // Papier découpé (2)
  d('design-papier-clair', 'Papier découpé clair', 'Motif dessiné', 'clair', 'Organique', ALL, '#fbf7f0', '21st.dev — Floating paths (Bundui.io)', `<svg class="d-b" viewBox="0 0 900 260" preserveAspectRatio="none" aria-hidden="true" style="color:var(--accent);opacity:.20"><path d="M0 140 C160 60 280 200 450 130 C620 60 760 160 900 100 V260 H0 Z" fill="currentColor"/><path d="M0 190 C180 120 320 240 500 180 C680 120 800 200 900 160 V260 H0 Z" fill="currentColor" opacity=".6"/></svg>`),
  d('design-papier-nuit', 'Papier découpé nuit', 'Motif dessiné', 'sombre', 'Organique', ALL, '#07100d', '21st.dev — Floating paths (Bundui.io)', `<svg class="d-b" viewBox="0 0 900 260" preserveAspectRatio="none" aria-hidden="true" style="color:var(--accent);opacity:.22"><path d="M0 140 C160 60 280 200 450 130 C620 60 760 160 900 100 V260 H0 Z" fill="currentColor"/><path d="M0 190 C180 120 320 240 500 180 C680 120 800 200 900 160 V260 H0 Z" fill="currentColor" opacity=".6"/></svg>`),
  // Lignes topographiques (3)
  d('design-topo-clair', 'Lignes topographiques claires', 'Lignes topographiques', 'clair', 'Organique', ALL, '#faf9f5', '21st.dev — Topography Background (Elliot Sutton)', `<svg class="d-tr" viewBox="0 0 500 500" aria-hidden="true" style="color:var(--accent);opacity:.34"><g fill="none" stroke="currentColor" stroke-width="1.3"><path d="M60 250 C60 130 160 50 270 58 C390 66 450 150 442 260 C434 370 340 440 230 432 C120 424 60 360 60 250 Z"/><path d="M110 250 C110 155 185 95 270 101 C355 107 400 170 394 258 C388 346 315 392 235 386 C155 380 110 330 110 250 Z" opacity=".85"/><path d="M160 250 C160 180 212 140 272 144 C332 148 352 192 348 256 C344 320 290 344 240 340 C190 336 160 305 160 250 Z" opacity=".7"/><path d="M210 250 C210 212 236 190 272 192 C308 194 310 222 308 254 C306 286 280 296 252 294 C224 292 210 276 210 250 Z" opacity=".55"/></g></svg>`),
  d('design-topo-nuit', 'Lignes topographiques nuit', 'Lignes topographiques', 'sombre', 'Organique', ALL, '#090c10', '21st.dev — Topography Background (Elliot Sutton)', `<svg class="d-tr" viewBox="0 0 500 500" aria-hidden="true" style="color:var(--accent);opacity:.34"><g fill="none" stroke="currentColor" stroke-width="1.3"><path d="M60 250 C60 130 160 50 270 58 C390 66 450 150 442 260 C434 370 340 440 230 432 C120 424 60 360 60 250 Z"/><path d="M110 250 C110 155 185 95 270 101 C355 107 400 170 394 258 C388 346 315 392 235 386 C155 380 110 330 110 250 Z" opacity=".85"/><path d="M160 250 C160 180 212 140 272 144 C332 148 352 192 348 256 C344 320 290 344 240 340 C190 336 160 305 160 250 Z" opacity=".7"/><path d="M210 250 C210 212 236 190 272 192 C308 194 310 222 308 254 C306 286 280 296 252 294 C224 292 210 276 210 250 Z" opacity=".55"/></g></svg>`),
  d('design-topo-vert', 'Topographie verte', 'Lignes topographiques', 'sombre', 'Organique', ALL, '#07110c', '21st.dev — Topography Background (Elliot Sutton)', `<svg class="d-bl" viewBox="0 0 500 500" aria-hidden="true" style="color:var(--accent);opacity:.30"><g fill="none" stroke="currentColor" stroke-width="1.3"><path d="M60 250 C60 130 160 50 270 58 C390 66 450 150 442 260 C434 370 340 440 230 432 C120 424 60 360 60 250 Z"/><path d="M110 250 C110 155 185 95 270 101 C355 107 400 170 394 258 C388 346 315 392 235 386 C155 380 110 330 110 250 Z" opacity=".85"/><path d="M160 250 C160 180 212 140 272 144 C332 148 352 192 348 256 C344 320 290 344 240 340 C190 336 160 305 160 250 Z" opacity=".7"/><path d="M210 250 C210 212 236 190 272 192 C308 194 310 222 308 254 C306 286 280 296 252 294 C224 292 210 276 210 250 Z" opacity=".55"/></g></svg>`),
  // Constellations (2)
  d('design-constellation-clair', 'Constellation claire', 'Motif dessiné', 'clair', 'Technique', ALL, '#f8fafc', '21st.dev — Floating paths (Bundui.io)', `<svg class="d-tr" viewBox="0 0 420 320" aria-hidden="true" style="color:var(--accent);opacity:.5"><g stroke="currentColor" stroke-width="1" fill="none" opacity=".55"><path d="M60 80 L180 40 L300 110 L240 230 L110 210 Z M180 40 L240 230 M60 80 L300 110 M110 210 L300 110"/></g><g fill="currentColor"><circle cx="60" cy="80" r="5"/><circle cx="180" cy="40" r="6"/><circle cx="300" cy="110" r="4"/><circle cx="240" cy="230" r="5"/><circle cx="110" cy="210" r="4"/></g></svg>`),
  d('design-constellation-nuit', 'Constellation nuit', 'Motif dessiné', 'sombre', 'Technique', ALL, '#080a10', '21st.dev — Floating paths (Bundui.io)', `<svg class="d-tr" viewBox="0 0 420 320" aria-hidden="true" style="color:var(--accent);opacity:.5"><g stroke="currentColor" stroke-width="1" fill="none" opacity=".55"><path d="M60 80 L180 40 L300 110 L240 230 L110 210 Z M180 40 L240 230 M60 80 L300 110 M110 210 L300 110"/></g><g fill="currentColor"><circle cx="60" cy="80" r="5"/><circle cx="180" cy="40" r="6"/><circle cx="300" cy="110" r="4"/><circle cx="240" cy="230" r="5"/><circle cx="110" cy="210" r="4"/></g></svg>`),
];

// ————————————————————————————— Fonds « image de produit » : maquettes dessinées (8)
const p = (id, nom, tone, ambiance, layouts, base, source, decor) => ({
  id,
  nom,
  kind: 'produit',
  type: 'Image de produit',
  tone,
  ambiance,
  layouts,
  base,
  source,
  decor,
});

const PRODUCT_BACKGROUNDS = [
  p('prod-cadre', 'Cadre navigateur', 'clair', 'Technique', ['split-left', 'split-right', 'center'], '#f7f8fb', 'inspiré de Stripe', `<div class="p p-frame p-br" aria-hidden="true"><div class="p-bar"><i></i><i></i><i></i><em>app.exemple.fr · Tableau de bord</em></div><div class="p-body"><div class="p-side"><i></i><i></i><i></i><i></i></div><div class="p-main"><div class="p-kpi"><b>48 320 €</b><span>ce mois</span></div><div class="p-bars"><i style="height:34%"></i><i style="height:52%"></i><i style="height:44%"></i><i style="height:68%"></i><i style="height:58%"></i><i class="hi" style="height:84%"></i><i class="hi" style="height:96%"></i></div><div class="p-rows"><i></i><i></i><i></i></div></div></div></div>`),
  p('prod-carte', 'Carte flottante', 'clair', 'Calme', ['split-left', 'split-right', 'center'], '#faf7f2', 'inspiré de Framer', `<div class="p p-card p-tr" aria-hidden="true"><small>Revenu mensuel</small><b>+18 %</b><div class="p-spark"><i style="height:30%"></i><i style="height:46%"></i><i style="height:40%"></i><i style="height:62%"></i><i style="height:58%"></i><i class="hi" style="height:88%"></i></div><span class="p-tag">84 équipes actives</span></div>`),
  p('prod-carte-nuit', 'Carte flottante nuit', 'sombre', 'Nuit', ['split-left', 'split-right', 'center'], '#0a0c11', 'inspiré de Linear', `<div class="p p-card p-tr" aria-hidden="true"><small>Temps gagné</small><b>3 h / sem.</b><div class="p-spark"><i style="height:26%"></i><i style="height:42%"></i><i style="height:36%"></i><i style="height:60%"></i><i style="height:54%"></i><i class="hi" style="height:90%"></i></div><span class="p-tag">12 000 tâches traitées</span></div>`),
  p('prod-verre', 'Panneau de verre', 'sombre', 'Technique', ['split-left', 'split-right', 'image-bg'], '#0a1016', 'inspiré de Supabase', `<div class="p p-glass p-tr" aria-hidden="true"><div class="p-dots"><i></i><i></i><i></i></div><b>Nouveau projet</b><i class="p-line"></i><i class="p-line"></i><i class="p-line"></i><span class="p-cta">Lancer</span></div>`),
  p('prod-verre-clair', 'Panneau de verre clair', 'clair', 'Calme', ['split-left', 'split-right', 'image-bg'], '#eef3fb', 'inspiré de Mintlify', `<div class="p p-glass p-tr" aria-hidden="true"><div class="p-dots"><i></i><i></i><i></i></div><b>Documentation</b><i class="p-line"></i><i class="p-line"></i><i class="p-line"></i><span class="p-cta">Lire</span></div>`),
  p('prod-mobile', 'Capture mobile', 'sombre', 'Technique', ['split-left', 'split-right', 'center'], '#090b10', 'inspiré de Cal.com', `<div class="p p-phone p-br" aria-hidden="true"><div class="p-notch"></div><div class="p-screen"><small>Aujourd’hui</small><b>3 rendez-vous</b><div class="p-tile hi"></div><div class="p-tile"></div><div class="p-tile short"></div><div class="p-tile short"></div></div></div>`),
  p('prod-collage', 'Collage de cartes', 'clair', 'Éditorial', ['split-left', 'split-right', 'center'], '#f8f7f3', 'inspiré de Attio', `<div class="p p-collage p-br" aria-hidden="true"><div class="p-c p-c1"><small>Devis</small><b>4 800 €</b><i></i><i class="short"></i></div><div class="p-c p-c2"><small>Clients</small><b>128</b><i></i><i class="short"></i></div><div class="p-c p-c3"><small>Cette semaine</small><b>+24 %</b></div></div>`),
  p('prod-code', 'Fenêtre de code', 'sombre', 'Technique', ['split-left', 'split-right', 'image-bg'], '#0a0d12', 'inspiré de Resend', `<div class="p p-code p-br" aria-hidden="true"><div class="p-bar"><i></i><i></i><i></i><em>envoyer.ts</em></div><div class="p-lines"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`),
];

// ————————————————————————————— Photos (Unsplash, URLs vérifiées HTTP 200 le 26 déc. 2026)
const PHOTO_OVERLAY_DEFAULT = { sombre: 0.72, clair: 0.82 };

const PHOTO_DEFS = [
  // [nom, id Unsplash, tone, base, ambiance, couleur, secteur, exemple, traitement?]
  ['Bureaux ouverts', '1497366216548-37526070297c', 'clair', '#b8b2a8', 'Bureaux clairs', 'Neutre', 'PME', 'Hero « image pleine largeur » pour un SaaS de gestion de bureau ou de réservation de salles.'],
  ['Salle de réunion', '1497366811353-6870744d04b2', 'clair', '#a9a39a', 'Bureaux clairs', 'Neutre', 'PME', 'Hero divisé avec un visuel à droite pour un outil de réunion ou de visioconférence.'],
  ['Équipe autour d’un écran', '1522071820081-009f0129c71c', 'clair', '#8f7d6c', 'Bureaux clairs', 'Chaud', 'Créatif', 'Hero « texte gauche / visuel droite » pour une agence ou un outil collaboratif.'],
  ['Atelier d’équipe', '1521737604893-d14cc237f11d', 'clair', '#9c9488', 'Bureaux clairs', 'Neutre', 'PME', 'Fond de hero pour un outil de gestion de projet, avec un voile clair pour le titre.'],
  ['Session de travail', '1519389950473-47ba0277781c', 'sombre', '#3a3128', 'Lumière douce', 'Chaud', 'Tech', 'Hero « image pleine largeur » pour un outil de productivité ou de télétravail.'],
  ['Open space', '1504384308090-c894fdcc538d', 'clair', '#b5b0a6', 'Bureaux clairs', 'Neutre', 'PME', 'Hero bento pour un SaaS RH ou une solution de management.'],
  ['Tour de verre', '1486406146926-c627a92ad1ab', 'clair', '#6f8fb5', 'Architecture', 'Bleu', 'Immobilier', 'Hero immobilier ou fintech avec un voile sombre et un titre blanc.'],
  ['Ville en mouvement', '1449824913935-59a10b8d2000', 'sombre', '#3c4658', 'Ville de nuit', 'Bleu', 'Logistique', 'Hero « image pleine largeur » pour un service de mobilité ou de livraison urbaine.'],
  ['Skyline au crépuscule', '1477959858617-67f85cf4f1df', 'sombre', '#1e2c42', 'Ville de nuit', 'Bleu', 'Immobilier', 'Hero d’annonce ou de lancement produit avec un titre sur une ville la nuit.'],
  ['Réseau planétaire', '1451187580459-43490279c0fa', 'sombre', '#071a2e', 'Ville de nuit', 'Bleu', 'Tech', 'Hero « image pleine largeur » pour une infrastructure cloud ou un réseau.'],
  ['Circuit imprimé', '1518770660439-4636190af475', 'sombre', '#0b2a4a', 'Matières', 'Bleu', 'Tech', 'Hero sombre pour du matériel, de l’électronique ou un produit embarqué.'],
  ['Écran de code', '1498050108023-c5249f4df085', 'sombre', '#1a1a1c', 'Texture de bureau', 'Neutre', 'Tech', 'Hero « texte gauche / visuel droite » pour un outil de développeurs.'],
  ['Lignes de code', '1461749280684-dccba630e2f6', 'sombre', '#0e2233', 'Texture de bureau', 'Bleu', 'Tech', 'Fond de hero pour une API ou un outil d’observabilité.'],
  ['Éditeur sombre', '1555066931-4365d14bab8c', 'sombre', '#15171b', 'Texture de bureau', 'Neutre', 'Tech', 'Hero dev-first avec un titre monospace.'],
  ['Coworking végétalisé', '1497215728101-856f4ea42174', 'clair', '#9ca591', 'Bureaux clairs', 'Vert', 'PME', 'Hero pour un espace de travail partagé ou un SaaS éco.'],
  ['Équipe en réunion', '1556761175-b413da4baf72', 'clair', '#a59180', 'Bureaux clairs', 'Chaud', 'PME', 'Hero « visuel gauche / texte droite » pour un service aux entreprises.'],
  ['Intérieur en bois', '1524758631624-e2822e304c36', 'clair', '#b09a80', 'Matières', 'Chaud', 'Immobilier', 'Hero immobilier ou décoration avec un titre à empattements.'],
  ['Portable posé', '1517336714731-489689fd1ca8', 'clair', '#b3b0ab', 'Texture de bureau', 'Neutre', 'Tech', 'Hero bento pour un logiciel ou une application de bureau.'],
  ['Bureau du matin', '1496181133206-80ce9b88a853', 'clair', '#b9aa98', 'Bureaux clairs', 'Chaud', 'PME', 'Hero « texte gauche / visuel droite » pour un outil de freelance ou de facturation.'],
  ['Travail nomade', '1486312338219-ce68d2c6f44d', 'clair', '#9c968c', 'Bureaux clairs', 'Neutre', 'PME', 'Hero de SaaS pour indépendants, avec un voile clair et un titre court.'],
  ['Carnet et notes', '1434030216411-0b793f4b4173', 'clair', '#b8ab98', 'Texture de bureau', 'Chaud', 'Éducation', 'Hero éducation ou formation, titre à gauche et formulaire d’inscription.'],
  ['Portrait au bureau', '1573496359142-b8d87734a5a2', 'clair', '#a39284', 'Bureaux clairs', 'Chaud', 'PME', 'Hero « visuel gauche / texte droite » pour du conseil ou de la formation.'],
  ['Ingénieure à l’atelier', '1581091226825-a6a2a5aee158', 'sombre', '#343a40', 'Matières', 'Neutre', 'Tech', 'Hero pour un produit industriel, technique ou de maintenance.'],
  ['Atelier d’ingénierie', '1581092160562-40aa08e78837', 'sombre', '#3b3f44', 'Matières', 'Neutre', 'Tech', 'Hero « image pleine largeur » pour une solution d’ingénierie ou de fabrication.'],
  ['Mains du soignant', '1576091160399-112ba8d25d1d', 'clair', '#a9b6bf', 'Lumière douce', 'Bleu', 'Santé', 'Hero santé avec un voile clair et un titre rassurant.'],
  ['Couloir d’hôpital', '1538108149393-fbbd81895907', 'clair', '#a7b4bb', 'Architecture', 'Bleu', 'Santé', 'Hero « image pleine largeur » pour un logiciel hospitalier ou une clinique.'],
  ['Calculs et budget', '1554224155-6726b3ff858f', 'clair', '#b09a84', 'Texture de bureau', 'Chaud', 'Fintech', 'Hero fintech ou comptabilité avec un titre à gauche et un chiffre de preuve.'],
  ['Courbe de croissance', '1460925895917-afdab827c52f', 'sombre', '#23262b', 'Texture de bureau', 'Neutre', 'Fintech', 'Hero bento pour un outil d’analytics ou de pilotage financier.'],
  ['Tableau de bord', '1551288049-bebda4e38f71', 'sombre', '#1d2733', 'Texture de bureau', 'Bleu', 'Tech', 'Hero « image pleine largeur » pour un SaaS de data ou de reporting.'],
  ['Atelier d’artisan', '1516387938699-a93567ec168e', 'clair', '#9a7f63', 'Matières', 'Chaud', 'Artisans', 'Hero pour un outil d’artisans, de chantier ou de fabrication.'],
  ['Maintenance industrielle', '1581094794329-c8112a89af12', 'sombre', '#33383e', 'Matières', 'Neutre', 'Logistique', 'Hero « texte gauche / visuel droite » pour un outil de maintenance ou de logistique.'],
  ['Rendez-vous client', '1553877522-43269d4ea984', 'clair', '#a89684', 'Bureaux clairs', 'Chaud', 'Services', 'Hero pour un service de conseil ou de relation client.'],
  ['Tableau blanc', '1552664730-d307ca884978', 'clair', '#a79582', 'Bureaux clairs', 'Chaud', 'PME', 'Hero pour un outil de collaboration ou une agence.'],
  ['Étudiants connectés', '1522202176988-66273c2fd55f', 'clair', '#a5927c', 'Bureaux clairs', 'Chaud', 'Éducation', 'Hero « image pleine largeur » pour une plateforme éducative.'],
  ['Rayonnages de livres', '1456513080510-7bf3a84b82f8', 'sombre', '#3b2f24', 'Matières', 'Chaud', 'Éducation', 'Hero éducation ou bibliothèque avec un titre à empattements clair.'],
  ['Montagnes de grès', '1500530855697-b586d89ba3ee', 'sombre', '#3b2a24', 'Paysage brumeux', 'Chaud', 'Éco', 'Hero « image pleine largeur » pour une marque de voyage, de randonnée ou de spiritueux.'],
  ['Forêt brumeuse', '1470071459604-3b5ec3a7fe05', 'clair', '#8ea09a', 'Paysage brumeux', 'Vert', 'Éco', 'Hero éco ou bien-être avec un voile clair pour garder le texte lisible.'],
  ['Salon chaleureux', '1513694203232-719a280e022f', 'sombre', '#4a3a2c', 'Lumière douce', 'Chaud', 'Restauration', 'Hero restauration ou hôtellerie avec un titre clair et un bouton de réservation.'],
  ['Architecture blanche', '1487958449943-2429e8be8625', 'clair', '#c3c2bf', 'Architecture', 'Neutre', 'Immobilier', 'Hero immobilier minimal avec un voile sombre léger et un titre noir profond.'],
  ['Entrepôt logistique', '1586528116311-ad8dd3c8310d', 'clair', '#b3a794', 'Matières', 'Chaud', 'Logistique', 'Hero « visuel gauche / texte droite » pour un logiciel d’entrepôt.'],
  ['Stock organisé', '1553413077-190dd305871c', 'sombre', '#7f95a8', 'Matières', 'Bleu', 'Logistique', 'Hero logistique ou e-commerce avec un titre court et un champ de suivi.'],
  ['Lac et montagnes', '1506744038136-46273834b3fb', 'clair', '#7d97ad', 'Paysage brumeux', 'Bleu', 'Éco', 'Hero « image pleine largeur » pour une application de voyage ou de randonnée.'],
  ['Sous-bois', '1441974231531-c6227db76b6e', 'sombre', '#2c3a26', 'Paysage brumeux', 'Vert', 'Éco', 'Hero éco ou cosmétique naturelle avec un titre clair.'],
  ['Clavier au bureau', '1517430816045-df4b7de11d1d', 'sombre', '#2a2c30', 'Main sur clavier', 'Neutre', 'Tech', 'Hero dev-first avec un voile sombre et un titre court au-dessus d’un clavier.'],
  ['Main sur le clavier', '1484417894907-623942c8ee29', 'sombre', '#2d2f33', 'Main sur clavier', 'Neutre', 'PME', 'Hero pour un outil de saisie, de facturation ou de support.', { voile: 0.76, sens: 'gauche', flou: 2.5, saturation: 0.8 }],
  ['Bureau clavier et écran', '1511467687858-23d96c32e4ae', 'clair', '#8b8e92', 'Main sur clavier', 'Neutre', 'Tech', 'Hero « texte gauche / visuel droite » pour un outil de bureau ou de productivité.', { voile: 0.86, sens: 'gauche', flou: 2, saturation: 0.75 }],
  ['Portable entrouvert', '1488590528505-98d2b5aba04b', 'sombre', '#1b1d21', 'Main sur clavier', 'Neutre', 'Tech', 'Hero sombre pour un outil développeur ou une application de bureau.'],
  ['MacBook et code', '1516321318423-f06f85e504b3', 'clair', '#9a9da1', 'Main sur clavier', 'Neutre', 'Tech', 'Hero clair pour un produit technique, avec un voile papier et un titre foncé.', { voile: 0.88, sens: 'bas', flou: 2, saturation: 0.72 }],
];

const PHOTOS = PHOTO_DEFS.map((row, i) => {
  const [nom, id, tone, base, ambiance, couleur, secteur, exemple, tr] = row;
  const voile = (tr && tr.voile) || PHOTO_OVERLAY_DEFAULT[tone];
  const n = String(i + 1).padStart(2, '0');
  return {
    id: 'photo-' + n,
    nom,
    kind: 'photo',
    type: 'Photo',
    tone,
    ambiance,
    couleur,
    secteur,
    base,
    exemple,
    layouts: HERO,
    traitement: { voile, sens: (tr && tr.sens) || 'bas', flou: (tr && tr.flou) || 2, saturation: (tr && tr.saturation) || (tone === 'sombre' ? 0.85 : 0.8) },
    source: 'Unsplash',
    url: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=70`,
    thumb: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=640&q=60`,
    credit: 'Unsplash',
    licence: 'Licence Unsplash (attribution appréciée, non obligatoire)',
    verifie: '2026-12-26',
  };
});

// ————————————————————————————— Ajouts v3 (rapport « Landing pages », 26 déc. 2026).
// Les 149 fonds existants ne sont pas modifiés : on ajoute 9 fonds (7 CSS + 2 en design).
const ALL_LAYOUTS = [
  'center', 'split-left', 'split-right', 'image-bg', 'form', 'bento',
  'horizontal', 'titre-images', 'centre-visuel', 'centre-images', 'typo', 'split-screen', 'video', 'interactif', 'image-hauteur',
];

const V3_CSS = [
  {
    id: 'deg-luminous-clair', nom: 'Luminous Blue clair', kind: 'css', type: 'Dégradé', tone: 'clair', ambiance: 'Lumineux', layouts: ALL_LAYOUTS, base: '#eef3ff',
    source: 'inspiré de Luminous Blue, couleur de l’année 2027 (WGSN × Coloro, code 125-28-38)',
    css: 'background-image: linear-gradient(160deg, #f5f8ff 0%, #dbe6ff 58%, #c6d7ff 100%);',
    precaution: 'Bleu électrique adouci en version claire : garde une encre foncée (marine ou noire) sur ce fond.',
  },
  {
    id: 'deg-luminous-nuit', nom: 'Luminous Blue nuit', kind: 'css', type: 'Dégradé', tone: 'sombre', ambiance: 'Nuit', layouts: ALL_LAYOUTS, base: '#0b1836',
    source: 'inspiré de Luminous Blue, couleur de l’année 2027 (WGSN × Coloro, code 125-28-38)',
    css: 'background-image: linear-gradient(165deg, #09152f 0%, #132c63 55%, #1b3f8d 100%);',
    precaution: 'Sur le bas du dégradé, le bleu s’éclaircit : un texte blanc reste lisible, un texte gris pâle peut perdre du contraste.',
  },
  {
    id: 'deg-violet-135', nom: 'Violet 135° (recette du rapport)', kind: 'css', type: 'Dégradé', tone: 'sombre', ambiance: 'Nuit', layouts: ALL_LAYOUTS, base: '#1e1b4b',
    source: 'Rapport Landing pages (26 déc. 2026) — recette CSS exacte : linear-gradient(135deg, #1e1b4b, #6d28d9)',
    css: 'background-image: linear-gradient(135deg, #1e1b4b 0%, #6d28d9 100%);',
    precaution: 'Dégradé très soutenu : texte blanc obligatoire, et évite d’y poser un bouton violet (il se fondirait dans le fond).',
  },
  {
    id: 'mesh-aurora-recette', nom: 'Aurora radial (recette du rapport)', kind: 'css', type: 'Mesh / aurore doux', tone: 'clair', ambiance: 'Lumineux', layouts: ALL_LAYOUTS, base: '#ffffff',
    source: 'Rapport Landing pages (26 déc. 2026) — recette CSS exacte : aurora radial #c7d2fe / #fbcfe8 sur blanc',
    css: 'background-image: radial-gradient(60% 65% at 18% 20%, rgba(199,210,254,.90), transparent 62%), radial-gradient(55% 60% at 84% 24%, rgba(251,207,232,.85), transparent 62%), radial-gradient(70% 60% at 50% 102%, rgba(199,210,254,.55), transparent 70%);',
    precaution: 'Contraste inégal : le lavande et le rose sont pâles. À utiliser avec un voile clair ou un texte très contrasté (encre foncée). Version deux teintes maximum, sans boules violettes.',
  },
  {
    id: 'mesh-aurora-nuit', nom: 'Aurora nuit douce', kind: 'css', type: 'Mesh / aurore doux', tone: 'sombre', ambiance: 'Nuit', layouts: ALL_LAYOUTS, base: '#0a0c18',
    source: '21st.dev — Aurora Background (Manu Arora)',
    css: 'background-image: radial-gradient(60% 65% at 20% 18%, rgba(109,40,217,.55), transparent 62%), radial-gradient(55% 60% at 84% 26%, rgba(59,130,246,.38), transparent 62%);',
    precaution: 'Contraste inégal : les deux nappes se chevauchent. À utiliser avec un voile sombre ou un texte très contrasté ; vérifie le contraste dans l’éditeur.',
  },
  {
    id: 'transition-clair', nom: 'Transition clair → section bleu pâle', kind: 'css', type: 'Transition de sections', tone: 'clair', ambiance: 'Calme', layouts: ALL_LAYOUTS, base: '#ffffff',
    source: 'inspiré de la recette « sections alternées » du rapport Landing pages (26 déc. 2026)',
    css: 'background-image: linear-gradient(180deg, #ffffff 0%, #f5f8ff 62%, #dbe7ff 100%);',
    precaution: 'Prévois la section suivante dans la couleur d’arrivée (#dbe7ff) pour un raccord net, sinon le dégradé se coupe.',
  },
  {
    id: 'transition-nuit', nom: 'Transition nuit → section ardoise', kind: 'css', type: 'Transition de sections', tone: 'sombre', ambiance: 'Nuit', layouts: ALL_LAYOUTS, base: '#0a0c12',
    source: 'inspiré de la recette « sections alternées » du rapport Landing pages (26 déc. 2026)',
    css: 'background-image: linear-gradient(180deg, #0a0c12 0%, #101827 68%, #1b2a44 100%);',
    precaution: 'Prévois la section suivante dans la couleur d’arrivée (#1b2a44) pour un raccord net.',
  },
];

const V3_DESIGN = [
  {
    id: 'verre-depoli-clair', nom: 'Verre dépoli clair', kind: 'design', type: 'Verre', tone: 'clair', ambiance: 'Calme', layouts: ALL_LAYOUTS, base: '#e9eef8',
    source: '21st.dev — Glass Fold (Meer bahadin)',
    decor: `<div class="p p-glass p-tr" aria-hidden="true"><div class="p-dots"><i></i><i></i><i></i></div><b>Nouveau projet</b><i class="p-line"></i><i class="p-line"></i><i class="p-line"></i><span class="p-cta">Lancer</span></div>`,
    precaution: 'Glassmorphism : contraste fragile pour du texte posé sur la carte en verre. Garde le titre sur le fond, pas sur le verre. Performance : backdrop-filter est coûteux sur les téléphones anciens ; limite-le à une carte ou à la barre de nav.',
  },
  {
    id: 'verre-depoli-nuit', nom: 'Verre dépoli nuit', kind: 'design', type: 'Verre', tone: 'sombre', ambiance: 'Technique', layouts: ALL_LAYOUTS, base: '#0a1016',
    source: '21st.dev — Glass Fold (Meer bahadin)',
    decor: `<div class="p p-glass p-tr" aria-hidden="true"><div class="p-dots"><i></i><i></i><i></i></div><b>Nouveau projet</b><i class="p-line"></i><i class="p-line"></i><i class="p-line"></i><span class="p-cta">Lancer</span></div>`,
    precaution: 'Glassmorphism : contraste fragile sur le verre, garde le titre sur le fond. Performance : backdrop-filter coûteux sur mobile ancien ; réserve-le à une carte ou à la barre de nav.',
  },
];

export const BACKGROUNDS = [...CSS_BACKGROUNDS, ...DESIGN_BACKGROUNDS, ...PRODUCT_BACKGROUNDS, ...V3_CSS, ...V3_DESIGN, ...PHOTOS];
export const CSS_BACKGROUND_COUNT = CSS_BACKGROUNDS.length + V3_CSS.length;
export const DESIGN_COUNT = DESIGN_BACKGROUNDS.length + V3_DESIGN.length;
export const PRODUCT_COUNT = PRODUCT_BACKGROUNDS.length;
export const PHOTO_COUNT = PHOTOS.length;

export function backgroundById(id) {
  return BACKGROUNDS.find((b) => b.id === id) || BACKGROUNDS[0];
}

export function bgTypeCounts() {
  const out = {};
  for (const b of BACKGROUNDS) out[b.type] = (out[b.type] || 0) + 1;
  return out;
}

export function bgFilters() {
  return {
    tones: [...new Set(BACKGROUNDS.map((b) => b.tone))],
    types: [...new Set(BACKGROUNDS.map((b) => b.type))],
    ambiances: [...new Set(BACKGROUNDS.map((b) => b.ambiance))],
    kinds: ['css', 'design', 'produit', 'photo'],
  };
}
