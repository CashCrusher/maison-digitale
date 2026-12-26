import { useMemo, useState } from 'react';
import HeroFrame from '../components/HeroFrame.jsx';
import { TEMPLATES, LAYOUTS, PROOF_TYPES, SECTEURS, REFERENCE_COUNT, SIGNATURE_COUNT, VERIF_DATE, layoutLabel, proofLabel, visualLabel } from '../data/templates.js';
import { buildHeroHtml } from '../lib/hero.js';

function norm(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

const FOND_TYPES = [...new Set(TEMPLATES.map((t) => t.fondLabel))];

export default function Gallery({ onOpenEditor }) {
  const [q, setQ] = useState('');
  const [layout, setLayout] = useState('');
  const [fond, setFond] = useState('');
  const [secteur, setSecteur] = useState('');
  const [proof, setProof] = useState('');
  const [frame, setFrame] = useState('390');

  const items = useMemo(() => TEMPLATES.map((t) => ({ ...t, html: buildHeroHtml(t.state) })), []);

  const filtered = useMemo(() => {
    const nq = norm(q).trim();
    return items.filter((t) => {
      if (layout && t.layout !== layout) return false;
      if (fond && t.fondLabel !== fond) return false;
      if (secteur && t.secteur !== secteur) return false;
      if (proof && t.preuve.type !== proof) return false;
      if (nq) {
        const hay = norm(
          [t.nom, t.brand, t.titre, t.sousTitre, t.secteur, layoutLabel(t.layout), t.fondLabel, t.fondSource, proofLabel(t.preuve.type), t.ref.nom, t.ref.repris, t.cta].join(' ')
        );
        if (!hay.includes(nq)) return false;
      }
      return true;
    });
  }, [items, q, layout, fond, secteur, proof]);

  const reset = () => {
    setQ('');
    setLayout('');
    setFond('');
    setSecteur('');
    setProof('');
  };

  const active = q || layout || fond || secteur || proof;

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2>Galerie de modèles</h2>
          <p className="lead">
            {TEMPLATES.length} modèles prêts à éditer, dont {SIGNATURE_COUNT} modèles signature, ancrés sur {REFERENCE_COUNT} SaaS réels
            vérifiés le 26 décembre 2026. Chaque fiche cite le SaaS, son lien et ce qui est repris.
          </p>
        </div>
        <div className="seg" role="group" aria-label="Largeur du cadre d'aperçu">
          <button type="button" className={frame === '390' ? 'seg-btn on' : 'seg-btn'} onClick={() => setFrame('390')} aria-pressed={frame === '390'}>
            Mobile 390
          </button>
          <button type="button" className={frame === '1440' ? 'seg-btn on' : 'seg-btn'} onClick={() => setFrame('1440')} aria-pressed={frame === '1440'}>
            Desktop 1440
          </button>
        </div>
      </div>

      <div className="filters">
        <label className="field">
          <span>Rechercher</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Linear, fintech, halo, bento, SaaS…" />
        </label>
        <label className="field">
          <span>Disposition</span>
          <select value={layout} onChange={(e) => setLayout(e.target.value)}>
            <option value="">Toutes les dispositions</option>
            {LAYOUTS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Type de fond</span>
          <select value={fond} onChange={(e) => setFond(e.target.value)}>
            <option value="">Tous les types de fond</option>
            {FOND_TYPES.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Secteur</span>
          <select value={secteur} onChange={(e) => setSecteur(e.target.value)}>
            <option value="">Tous les secteurs</option>
            {SECTEURS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Type de preuve</span>
          <select value={proof} onChange={(e) => setProof(e.target.value)}>
            <option value="">Toutes les preuves</option>
            {PROOF_TYPES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="result-line">
        <span>
          <strong>{filtered.length}</strong> modèle{filtered.length > 1 ? 's' : ''} affiché{filtered.length > 1 ? 's' : ''} sur {TEMPLATES.length}
        </span>
        {active ? (
          <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
            Effacer les filtres
          </button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="empty">Aucun modèle ne correspond à ces filtres. Efface-les pour revoir les {TEMPLATES.length} modèles.</div>
      ) : (
        <div className="cards">
          {filtered.map((t) => (
            <article key={t.id} className="card tpl-card">
              <div className="tpl-preview">
                <HeroFrame html={t.html} width={Number(frame)} height={frame === '390' ? 844 : 800} title={`Aperçu de ${t.nom}`} />
                <span className="frame-tag">{frame === '390' ? '390 px' : '1440 px'}</span>
              </div>
              <div className="card-body">
                <h3>
                  {t.nom}
                  {t.ref.signature ? <span className="chip chip-strong sig-chip">Signature</span> : null}
                </h3>
                <p className="tpl-title">« {t.titre} »</p>

                <div className="ref-box">
                  <div className="ref-line">
                    <span className="ref-name">Référence : {t.ref.nom}</span>
                    <a className="ref-link" href={t.ref.url} target="_blank" rel="noopener noreferrer">
                      {t.ref.url.replace(/^https?:\/\//, '').replace(/\/$/, '')} ↗
                    </a>
                  </div>
                  <p className="ref-note">
                    <b>Repris :</b> {t.ref.repris}
                  </p>
                  <p className="ref-date">URL vérifiée le {VERIF_DATE} (page en ligne, hero présent).</p>
                </div>

                <div className="chips">
                  <span className="chip chip-strong">{layoutLabel(t.layout)}</span>
                  <span className="chip">Fond : {t.fondLabel}</span>
                  <span className="chip">Preuve : {proofLabel(t.preuve.type)}</span>
                  <span className="chip">Secteur : {t.secteur}</span>
                  <span className="chip">Visuel : {visualLabel(t.visual)}</span>
                </div>
                <div className="chips chips-light" aria-label="Éléments présents">
                  {t.elements.annonce ? <span className="tag on">Barre d’annonce</span> : null}
                  {t.elements.compteur ? <span className="tag on">Compteurs</span> : null}
                  {t.elements.pastille ? <span className="tag on">Pastille</span> : null}
                  {t.elements.boutonSecondaire ? <span className="tag on">Bouton secondaire</span> : null}
                  {t.elements.reducteur ? <span className="tag on">Réducteur de risque</span> : null}
                  {t.elements.preuve ? <span className="tag on">Preuve : {t.chrome.preuve === 'bandeau' ? 'bandeau' : t.chrome.preuve === 'sous-visuel' ? 'sous le visuel' : 'sous le bouton'}</span> : null}
                </div>
                <p className="card-note ref-source">
                  <b>Fond :</b> {t.fondSource}
                </p>
                <button type="button" className="btn btn-block" onClick={() => onOpenEditor(t.state)}>
                  Ouvrir dans l’éditeur
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
