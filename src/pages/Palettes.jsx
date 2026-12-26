import { useMemo, useState } from 'react';
import { PALETTES, paletteById } from '../data/palettes.js';
import { applyPalette } from '../lib/apply.js';
import { contrast } from '../lib/color.js';
import { copyText } from '../lib/storage.js';

const SWATCHES = [
  { key: 'bg', label: 'Fond' },
  { key: 'surface', label: 'Surface' },
  { key: 'ink', label: 'Encre' },
  { key: 'muted', label: 'Texte secondaire' },
  { key: 'accent', label: 'Bouton' },
  { key: 'accentInk', label: 'Texte du bouton' },
];

export function paletteChecks(colors) {
  const rows = [
    { label: 'Encre / fond', a: colors.ink, b: colors.bg, min: 4.5 },
    { label: 'Texte secondaire / fond', a: colors.muted, b: colors.bg, min: 4.5 },
    { label: 'Texte du bouton / bouton', a: colors.accentInk, b: colors.accent, min: 4.5 },
    { label: 'Bouton / fond', a: colors.accent, b: colors.bg, min: 3 },
    { label: 'Encre / surface', a: colors.ink, b: colors.surface, min: 4.5 },
  ];
  return rows.map((r) => {
    const ratio = contrast(r.a, r.b);
    return { ...r, ratio, label2: ratio.toFixed(2).replace('.', ',') + ' : 1', pass: ratio >= r.min };
  });
}

// Palettes inspirées des codes des grandes marques SaaS (renommées, sans noms ni logos).
const BRAND_INSPIRED = new Set([
  'encre-profonde', 'vert-terminal', 'blanc-papier', 'corail-nuit', 'nuit-ardoise', 'brume-citron',
  'sarcelle-soir', 'mandarine-vive', 'encre-lin', 'capsule-noire', 'menthe-doc', 'lettre-du-matin', 'etincelle-ia',
]);

export default function Palettes({ state, setState, toast }) {
  const [q, setQ] = useState('');
  const [secteur, setSecteur] = useState('');
  const [tone, setTone] = useState('');
  const current = paletteById(state.paletteId);
  const secteurs = useMemo(() => [...new Set(PALETTES.map((p) => p.categorie))], []);
  const qn = q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const filtered = useMemo(
    () =>
      PALETTES.filter((p) => {
        if (secteur && p.categorie !== secteur) return false;
        if (tone && p.tone !== tone) return false;
        if (qn) {
          const hay = [p.nom, p.usage, p.categorie, p.secteur, p.tone].join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
          if (!hay.includes(qn)) return false;
        }
        return true;
      }),
    [qn, secteur, tone]
  );

  const copyHex = async (hex) => {
    const ok = await copyText(hex);
    toast(ok ? `Code copié : ${hex}` : 'Copie impossible.');
  };

  const apply = (p) => {
    setState((s) => applyPalette(s, p));
    toast(`Palette appliquée à ton hero : ${p.nom}`);
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2>Bibliothèque de palettes</h2>
          <p className="lead">
            {PALETTES.length} palettes contrôlées. Chaque code hexadécimal se copie d’un clic, chaque contraste est vérifié.
          </p>
        </div>
      </div>

      <section className="rule-panel" aria-label="Règle 60-30-10">
        <h3>La règle 60-30-10</h3>
        <div className="rule-grid">
          <div className="rule-item">
            <span className="rule-pct p60">60 %</span>
            <strong>Fond</strong>
            <p>Couleur dominante : le fond de la page et du hero. C’est elle qui installe l’ambiance et porte le texte.</p>
          </div>
          <div className="rule-item">
            <span className="rule-pct p30">30 %</span>
            <strong>Secondaire</strong>
            <p>Surfaces, cartes, titres secondaires, séparateurs et texte courant : la structure qui donne du rythme.</p>
          </div>
          <div className="rule-item">
            <span className="rule-pct p10">10 %</span>
            <strong>Accent</strong>
            <p>Réservé aux actions et aux points clés : bouton principal, lien actif, chiffre qui compte. Trop d’accent tue l’accent.</p>
          </div>
        </div>
        <div className="rule-bar" aria-hidden="true">
          <i className="p60" />
          <i className="p30" />
          <i className="p10" />
        </div>
        <p className="hint">Dans chaque palette ci-dessous : le fond occupe la surface, la surface et l’encre structurent, le bouton reste le seul accent fort. Chaque contraste est vérifié (WCAG 2.2 AA : 4,5:1 pour le texte, 3:1 pour un bouton sur le fond).</p>
      </section>

      <div className="filters">
        <label className="field">
          <span>Rechercher</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="fintech, santé, sombre, artisan…" />
        </label>
        <label className="field">
          <span>Usage</span>
          <select value={secteur} onChange={(e) => setSecteur(e.target.value)}>
            <option value="">Tous les usages</option>
            {secteurs.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Ton</span>
          <select value={tone} onChange={(e) => setTone(e.target.value)}>
            <option value="">Clair et sombre</option>
            <option value="clair">Clair</option>
            <option value="sombre">Sombre</option>
          </select>
        </label>
      </div>

      <div className="result-line">
        <span>
          <strong>{filtered.length}</strong> palette{filtered.length > 1 ? 's' : ''} affichée{filtered.length > 1 ? 's' : ''} sur {PALETTES.length} · Palette actuelle : <b>{state.paletteId ? current.nom : 'personnalisée'}</b>
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">Aucune palette ne correspond à ces filtres.</div>
      ) : (
        <div className="cards cards-2">
          {filtered.map((p) => {
            const checks = paletteChecks(p.colors);
            const allPass = checks.every((x) => x.pass);
            const isCurrent = p.id === state.paletteId;
            return (
              <article key={p.id} className="card pal-card">
                <div className="pal-head" style={{ background: p.colors.bg, color: p.colors.ink }}>
                  <div>
                    <span className="pal-name" style={{ color: p.colors.ink }}>
                      {p.nom}
                    </span>
                    <p style={{ color: p.colors.muted }}>{p.usage}</p>
                  </div>
                  <span className="pal-btn" style={{ background: p.colors.accent, color: p.colors.accentInk }}>
                    Essayer
                  </span>
                </div>
                <div className="card-body">
                  <div className="chips">
                    <span className="chip chip-strong">{p.categorie}</span>
                    {BRAND_INSPIRED.has(p.id) ? <span className="chip">Codes SaaS</span> : null}
                    <span className="chip">{p.tone === 'clair' ? 'Clair' : 'Sombre'}</span>
                    <span className={allPass ? 'chip ok' : 'chip ko'}>{allPass ? 'Contraste AA validé' : 'Contraste à revoir'}</span>
                  </div>
                  <div className="swatches">
                    {SWATCHES.map((s) => (
                      <button key={s.key} type="button" className="swatch" onClick={() => copyHex(p.colors[s.key])} title="Copier le code">
                        <i style={{ background: p.colors[s.key] }} />
                        <span>{s.label}</span>
                        <code>{p.colors[s.key]}</code>
                      </button>
                    ))}
                  </div>
                  {p.note ? (
                    <p className="card-note card-warn">
                      <b>Correction :</b> {p.note}
                    </p>
                  ) : null}
                  <ul className="pal-checks">
                    {checks.map((r) => (
                      <li key={r.label} className={r.pass ? 'ok' : 'ko'}>
                        <span>{r.label}</span>
                        <b>{r.label2}</b>
                        <em>{r.pass ? '✓' : '✗'}</em>
                      </li>
                    ))}
                  </ul>
                  <button type="button" className={isCurrent ? 'btn btn-ghost btn-block' : 'btn btn-block'} onClick={() => apply(p)}>
                    {isCurrent ? 'Palette appliquée à ton hero' : 'Appliquer à mon hero'}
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
