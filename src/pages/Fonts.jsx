import { useEffect, useMemo, useState } from 'react';
import { FONT_PAIRS, fontPair, googleFontsHref } from '../data/fonts.js';
import { applyFont } from '../lib/apply.js';

export default function Fonts({ state, setState, toast }) {
  const [q, setQ] = useState('');
  const current = fontPair(state.fontId);
  const qn = q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // Charge les polices Google Fonts de la bibliothèque (lien CSS, sans clé API).
  useEffect(() => {
    const links = FONT_PAIRS.map((p) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = googleFontsHref(p);
      link.dataset.fontPair = p.id;
      document.head.appendChild(link);
      return link;
    });
    return () => links.forEach((l) => l.remove());
  }, []);

  const filtered = useMemo(
    () =>
      FONT_PAIRS.filter((p) => {
        if (!qn) return true;
        const hay = [p.nom, p.genre, p.pour, p.titre, p.corps].join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        return hay.includes(qn);
      }),
    [qn]
  );

  const apply = (p) => {
    setState((s) => applyFont(s, p));
    toast(`Police appliquée à ton hero : ${p.nom}`);
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2>Bibliothèque de polices</h2>
          <p className="lead">
            {FONT_PAIRS.length} paires Google Fonts (titre + texte), chargées sans clé API. Chaque paire s’applique en un clic à ton hero.
          </p>
        </div>
      </div>

      <section className="rule-panel" aria-label="Repère de tailles">
        <h3>Repère de tailles pour un hero lisible</h3>
        <div className="rule-grid rule-grid-4">
          <div className="rule-item">
            <span className="rule-pct">16–18 px</span>
            <strong>Texte courant</strong>
            <p>Jamais moins de 16 px sur mobile pour le sous-titre et les boutons.</p>
          </div>
          <div className="rule-item">
            <span className="rule-pct">≈ 1,5</span>
            <strong>Interlignage</strong>
            <p>Un interlignage d’environ 1,5 pour les paragraphes, 1,05 à 1,1 pour un grand titre.</p>
          </div>
          <div className="rule-item">
            <span className="rule-pct">36 px / 56–80 px</span>
            <strong>Titre</strong>
            <p>Environ 36 px sur mobile, 56 à 80 px sur bureau. Au-delà, réserve-le à une disposition typographique.</p>
          </div>
          <div className="rule-item">
            <span className="rule-pct">45–75</span>
            <strong>Caractères par ligne</strong>
            <p>Garde des lignes de 45 à 75 caractères : au-delà, l’œil se perd.</p>
          </div>
        </div>
        <p className="hint">L’éditeur applique ces repères : le sous-titre est borné à 58 caractères par ligne et la taille du titre se règle entre 38 et 110 px sur bureau, avec une réduction automatique sur mobile.</p>
      </section>

      <div className="filters">
        <label className="field">
          <span>Rechercher</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="dev, fintech, santé, serif, chaleureux…" />
        </label>
      </div>

      <div className="result-line">
        <span>
          <strong>{filtered.length}</strong> paire{filtered.length > 1 ? 's' : ''} affichée{filtered.length > 1 ? 's' : ''} sur {FONT_PAIRS.length} · Paire actuelle : <b>{current.nom}</b>
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">Aucune paire ne correspond à cette recherche.</div>
      ) : (
        <div className="cards cards-2">
          {filtered.map((p) => {
            const isCurrent = p.id === state.fontId;
            return (
              <article key={p.id} className="card font-card">
                <div
                  className="font-sample"
                  style={{
                    fontFamily: `'${p.titre}', Georgia, serif`,
                  }}
                >
                  <span className="font-genre" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
                    {p.genre}
                  </span>
                  <h3 style={{ fontFamily: `'${p.titre}', Georgia, serif`, fontWeight: p.hWeight }}>{p.sample.h1}</h3>
                  <p style={{ fontFamily: `'${p.corps}', system-ui, sans-serif` }}>{p.sample.sub}</p>
                  <span className="font-btn" style={{ fontFamily: `'${p.corps}', system-ui, sans-serif` }}>
                    {p.sample.cta}
                  </span>
                </div>
                <div className="card-body">
                  <h4>{p.nom}</h4>
                  <p className="card-note">{p.pour}</p>
                  <div className="chips">
                    <span className="chip chip-strong">Titre : {p.titre}</span>
                    <span className="chip">Texte : {p.corps}</span>
                  </div>
                  <button type="button" className={isCurrent ? 'btn btn-ghost btn-block' : 'btn btn-block'} onClick={() => apply(p)}>
                    {isCurrent ? 'Déjà appliquée à ton hero' : 'Appliquer à mon hero'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
