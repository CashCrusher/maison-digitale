import { useMemo, useState } from 'react';
import {
  BACKGROUNDS,
  CSS_BACKGROUND_COUNT,
  DESIGN_COUNT,
  PRODUCT_COUNT,
  PHOTO_COUNT,
  bgFilters,
} from '../data/backgrounds.js';
import { LAYOUTS, layoutLabel } from '../data/templates.js';
import { applyBackground } from '../lib/apply.js';
import { copyText } from '../lib/storage.js';
import MiniHero, { miniStyleSheet, miniColors } from '../components/MiniHero.jsx';

function norm(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

const KIND_LABELS = { css: 'Fond CSS', design: 'Fond en design', produit: 'Image de produit', photo: 'Photo' };

export default function Backgrounds({ state, setState, toast }) {
  const [q, setQ] = useState('');
  const [kind, setKind] = useState('');
  const [tone, setTone] = useState('');
  const [type, setType] = useState('');
  const [ambiance, setAmbiance] = useState('');
  const [layout, setLayout] = useState('');
  const f = useMemo(() => bgFilters(), []);
  const sheet = useMemo(() => miniStyleSheet(BACKGROUNDS), []);

  const filtered = useMemo(() => {
    const nq = norm(q).trim();
    return BACKGROUNDS.filter((b) => {
      if (kind && b.kind !== kind) return false;
      if (tone && b.tone !== tone) return false;
      if (type && b.type !== type) return false;
      if (ambiance && b.ambiance !== ambiance) return false;
      if (layout && !(b.layouts || []).includes(layout)) return false;
      if (nq) {
        const hay = norm([b.nom, b.type, b.tone, b.ambiance, b.source, b.exemple, b.precaution || '', KIND_LABELS[b.kind]].join(' '));
        if (!hay.includes(nq)) return false;
      }
      return true;
    });
  }, [q, kind, tone, type, ambiance, layout]);

  const apply = (b) => {
    setState((s) => applyBackground(s, b));
    toast(`Fond appliqué à ton hero : ${b.nom}`);
  };

  const reset = () => {
    setQ('');
    setKind('');
    setTone('');
    setType('');
    setAmbiance('');
    setLayout('');
  };

  const cssSnippet = (b) => {
    if (b.kind === 'photo') {
      const m = miniColors(b);
      const t = b.traitement;
      return `/* Photo ${b.nom} · ${b.source} · licence ${b.licence} */\nbackground-color: ${m.bg};\n/* couche image : */\n.hero::before {\n  content: ""; position: absolute; inset: -12px; z-index: 0;\n  background-image: url("${b.url}");\n  background-size: cover; background-position: center;\n  filter: blur(${t.flou}px) saturate(${t.saturation});\n}\n/* voile de lisibilité (${t.sens}, ${Math.round(t.voile * 100)} %) : */\n.hero::after {\n  content: ""; position: absolute; inset: 0; z-index: 0; pointer-events: none;\n  background: linear-gradient(180deg, ${m.bg} 0%, ${m.bg} 100%); opacity: ${t.voile};\n}`;
    }
    if (b.kind === 'design' || b.kind === 'produit') {
      return `/* ${b.nom} · ${b.type} · ${b.source} */\nbackground-color: ${b.base};\n/* décor à poser dans le hero (position: relative), derrière le contenu : */\n<div class="bg-decor" data-tone="${b.tone}" aria-hidden="true">\n  ${b.decor}\n</div>`;
    }
    return `/* ${b.nom} · ${b.type} · ${b.source} */\nbackground-color: ${b.base};\n${b.css}${b.after ? `\n\n/* voile ::after */\n.hero::after {\n  content: ""; position: absolute; inset: 0; pointer-events: none;\n  ${b.after}\n}` : ''}`;
  };

  const copyCss = async (b) => {
    const ok = await copyText(cssSnippet(b));
    toast(ok ? `CSS copié : ${b.nom}` : 'Copie impossible.');
  };

  const hasFilter = q || kind || tone || type || ambiance || layout;
  const miniContent = {
    title: state.content.title,
    subtitle: state.content.subtitle,
    cta: state.content.cta,
  };

  return (
    <div className="page">
      <style>{sheet}</style>
      <div className="page-head">
        <div>
          <h2>Bibliothèque de fonds</h2>
          <p className="lead">
            {BACKGROUNDS.length} fonds de hero : {CSS_BACKGROUND_COUNT} fonds CSS ({DESIGN_COUNT} fonds en design, {' '}
            {PRODUCT_COUNT} images de produit) et {PHOTO_COUNT} photos libres vérifiées. Chaque fond est jugé sur une
            mini-hero réelle (titre + sous-titre + bouton) avec ton texte actuel.
          </p>
        </div>
      </div>

      <div className="filters">
        <label className="field">
          <span>Rechercher</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="aurora, grille, 21st.dev, Linear, clavier…" />
        </label>
        <label className="field">
          <span>Nature</span>
          <select value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="">Tous ({BACKGROUNDS.length})</option>
            <option value="css">Fonds CSS ({CSS_BACKGROUND_COUNT})</option>
            <option value="design">Fonds en design ({DESIGN_COUNT})</option>
            <option value="produit">Images de produit ({PRODUCT_COUNT})</option>
            <option value="photo">Photos ({PHOTO_COUNT})</option>
          </select>
        </label>
        <label className="field">
          <span>Clair / sombre</span>
          <select value={tone} onChange={(e) => setTone(e.target.value)}>
            <option value="">Clair et sombre</option>
            <option value="clair">Clair</option>
            <option value="sombre">Sombre</option>
          </select>
        </label>
        <label className="field">
          <span>Type de fond</span>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Tous les types</option>
            {f.types.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Ambiance</span>
          <select value={ambiance} onChange={(e) => setAmbiance(e.target.value)}>
            <option value="">Toutes les ambiances</option>
            {f.ambiances.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Va avec la disposition</span>
          <select value={layout} onChange={(e) => setLayout(e.target.value)}>
            <option value="">Toutes les dispositions</option>
            {LAYOUTS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="result-line">
        <span>
          <strong>{filtered.length}</strong> fond{filtered.length > 1 ? 's' : ''} affiché{filtered.length > 1 ? 's' : ''} sur{' '}
          {BACKGROUNDS.length}
        </span>
        {hasFilter ? (
          <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
            Effacer les filtres
          </button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="empty">Aucun fond ne correspond à ces filtres.</div>
      ) : (
        <div className="tiles">
          {filtered.map((b) => (
            <article key={b.id} className="card bg-card">
              <MiniHero bg={b} content={miniContent} />
              <div className="card-body">
                <h3>{b.nom}</h3>
                <div className="chips">
                  <span className="chip chip-strong">{b.type}</span>
                  <span className="chip">{b.tone === 'clair' ? 'Clair' : 'Sombre'}</span>
                  <span className="chip">{b.ambiance}</span>
                  {b.kind === 'photo' ? <span className="chip">{b.ambiance === 'Main sur clavier' ? 'Main sur clavier' : b.couleur}</span> : null}
                </div>
                <p className="card-note">
                  <b>Source :</b> {b.source}
                </p>
                {b.precaution ? (
                  <p className="card-note card-warn">
                    <b>Précaution :</b> {b.precaution}
                  </p>
                ) : null}
                {b.kind === 'photo' ? (
                  <>
                    <p className="card-note">
                      <b>Traitement hero :</b> voile {Math.round(b.traitement.voile * 100)} % ({b.traitement.sens}), flou{' '}
                      {b.traitement.flou} px, désaturation {Math.round((1 - b.traitement.saturation) * 100)} %. {b.credit} · {b.licence}.
                    </p>
                    <p className="card-note">
                      <b>Exemple de hero :</b> {b.exemple}
                    </p>
                  </>
                ) : (
                  <p className="card-note">
                    <b>Va avec :</b> {(b.layouts || []).map((l) => layoutLabel(l)).join(', ')}.
                  </p>
                )}
                <div className="chips chips-light" aria-label="Dispositions conseillées">
                  {(b.layouts || []).slice(0, 4).map((l) => (
                    <span key={l} className="tag on">
                      {layoutLabel(l)}
                    </span>
                  ))}
                </div>
                <div className="btn-row">
                  <button type="button" className="btn btn-sm" onClick={() => apply(b)}>
                    Appliquer à mon hero
                  </button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => copyCss(b)}>
                    Copier le CSS
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
