import { useEffect, useMemo, useState } from 'react';
import HeroFrame from '../components/HeroFrame.jsx';
import { BACKGROUNDS, backgroundById } from '../data/backgrounds.js';
import { FONT_PAIRS, fontPair } from '../data/fonts.js';
import { PALETTES, paletteById } from '../data/palettes.js';
import { LAYOUTS, PROOF_TYPES, VISUALS, MENUS, PREUVE_PLACES, NAV_TYPES, layoutLabel, proofLabel, visualLabel, menuLabel, preuveLabel, navTypeInfo } from '../data/templates.js';
import { applyBackground, applyFont, applyPalette } from '../lib/apply.js';
import { buildHeroHtml, contrastChecks, heroFileName } from '../lib/hero.js';
import { buildPrompt } from '../lib/prompt.js';
import { copyText, downloadText, formatDateFR, todayISO, uid } from '../lib/storage.js';

const DEVICES = [
  { id: '390', label: 'Mobile 390', width: 390, height: 844 },
  { id: '768', label: 'Tablette 768', width: 768, height: 900 },
  { id: '1440', label: 'Desktop 1440', width: 1440, height: 800 },
];

const COLOR_FIELDS = [
  { key: 'bg', label: 'Fond' },
  { key: 'surface', label: 'Surface (cartes)' },
  { key: 'ink', label: 'Encre (texte)' },
  { key: 'muted', label: 'Texte secondaire' },
  { key: 'accent', label: 'Bouton (accent)' },
  { key: 'accentInk', label: 'Texte du bouton' },
];

export default function Editor({ state, setState, saved, setSaved, toast }) {
  const [device, setDevice] = useState('390');
  const [fullOpen, setFullOpen] = useState(false);
  const [saveName, setSaveName] = useState('');
  const [showCode, setShowCode] = useState(false);

  const html = useMemo(() => buildHeroHtml(state), [state]);
  const checks = useMemo(() => contrastChecks(state), [state]);
  const prompt = useMemo(() => buildPrompt(state), [state]);
  const allPass = checks.every((c) => c.pass);
  const dev = DEVICES.find((d) => d.id === device) || DEVICES[0];
  const bg = backgroundById(state.bgId);
  const pair = fontPair(state.fontId);
  const pal = paletteById(state.paletteId);

  useEffect(() => {
    if (!fullOpen) return;
    const onKey = (e) => e.key === 'Escape' && setFullOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullOpen]);

  const setContent = (patch) => setState((s) => ({ ...s, content: { ...s.content, ...patch } }));
  const setProof = (patch) => setState((s) => ({ ...s, content: { ...s.content, proof: { ...s.content.proof, ...patch } } }));
  const setColors = (patch) => setState((s) => ({ ...s, colors: { ...s.colors, ...patch }, paletteId: '' }));
  const set = (patch) => setState((s) => ({ ...s, ...patch }));
  const c = state.content;
  const p = c.proof;
  const ch = state.chrome || { menu: 'simple', annonce: '', preuve: 'inline', compteur: false };
  const stats = Array.isArray(state.stats) && state.stats.length ? state.stats : [{ v: '10 000', l: 'équipes équipées' }, { v: '4,8/5', l: 'de satisfaction' }, { v: '99,9 %', l: 'de disponibilité' }];
  const chFull = { menu: 'simple', navType: 'auto', annonce: '', preuve: 'inline', compteur: false, inlineAt: null, sideImages: null, videoPoster: null, videoUrl: '', image: null, ...ch };
  const navType = chFull.navType;
  const navInfo = navTypeInfo(navType);
  const calc = { label: 'Montant', min: 0, max: 100, step: 1, value: 50, resultLabel: 'Résultat', resultPrefix: '', resultSuffix: '', factor: 1, note: '', ...(state.calc || {}) };
  const split = { badge: '', title: 'Un second public, un second bouton', subtitle: '', cta: 'Découvrir', risk: '', ...(state.split || {}) };
  const titleWords = String(c.title || '').trim().split(/\s+/).filter(Boolean);
  const inlineAt = Array.isArray(chFull.inlineAt) ? chFull.inlineAt : [1, Math.max(2, titleWords.length - 2)];
  const setChrome = (patch) => setState((s) => ({ ...s, chrome: { menu: 'simple', navType: 'auto', annonce: '', preuve: 'inline', compteur: false, ...(s.chrome || {}), ...patch } }));
  const setCalc = (patch) => setState((s) => ({ ...s, calc: { ...(s.calc || {}), ...patch } }));
  const setSplit = (patch) => setState((s) => ({ ...s, split: { ...(s.split || {}), ...patch } }));
  const photos = useMemo(() => BACKGROUNDS.filter((b) => b.kind === 'photo'), []);
  const setInlineAt = (idx, pos) => {
    const next = [inlineAt[0] || 1, inlineAt[1] || 2];
    next[idx] = Math.max(1, Math.min(titleWords.length - 1, Number(pos) || 1));
    setChrome({ inlineAt: next });
  };
  const setSideImage = (idx, id) => {
    const base = Array.isArray(chFull.sideImages) && chFull.sideImages.length >= 4 ? [...chFull.sideImages] : ['photo-21', 'photo-15', 'photo-33', 'photo-03'];
    base[idx] = id;
    setChrome({ sideImages: base });
  };
  const setStat = (i, patch) => setState((s) => {
    const base = Array.isArray(s.stats) && s.stats.length ? s.stats.map((x) => ({ ...x })) : [{ v: '10 000', l: 'équipes équipées' }, { v: '4,8/5', l: 'de satisfaction' }, { v: '99,9 %', l: 'de disponibilité' }];
    base[i] = { ...base[i], ...patch };
    return { ...s, stats: base };
  });

  const doCopy = async (text, msg) => {
    const ok = await copyText(text);
    toast(ok ? msg : 'Copie impossible. Sélectionne le texte et copie-le à la main.');
  };

  const doSave = () => {
    const nom = (saveName || state.nom || c.brand || 'Mon hero').trim();
    const item = { id: uid('hero'), nom, date: todayISO(), state: { ...state, nom } };
    setSaved((list) => [item, ...list]);
    setSaveName('');
    toast(`Hero enregistré : « ${nom} »`);
  };

  const exportBackgrounds = useMemo(() => {
    const groups = {};
    for (const b of BACKGROUNDS) {
      const k = b.kind === 'photo' ? 'Photos' : b.type;
      (groups[k] = groups[k] || []).push(b);
    }
    return groups;
  }, []);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2>Éditeur de hero</h2>
          <p className="lead">
            {state.nom ? `Modèle : ${state.nom}. ` : ''}Chaque changement s’affiche tout de suite dans l’aperçu et se garde dans ton navigateur.
          </p>
        </div>
      </div>

      <div className="editor-grid">
        {/* ————— Aperçu */}
        <div className="editor-preview">
          <div className="preview-bar">
            <div className="seg" role="group" aria-label="Taille de l'aperçu">
              {DEVICES.map((d) => (
                <button key={d.id} type="button" className={device === d.id ? 'seg-btn on' : 'seg-btn'} onClick={() => setDevice(d.id)} aria-pressed={device === d.id}>
                  {d.label}
                </button>
              ))}
            </div>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setFullOpen(true)}>
              Plein écran
            </button>
          </div>
          <div className="preview-stage">
            <div className="preview-device" style={{ maxWidth: device === '1440' ? '100%' : device === '768' ? '560px' : '390px' }}>
              <HeroFrame html={html} width={dev.width} height={dev.height} debounce={140} lazy={false} title={`Aperçu ${dev.label}`} />
            </div>
          </div>
          <p className="hint">
            Aperçu {dev.width} × {dev.height} px. Le cadre est réduit pour tenir dans l’écran, mais le hero est rendu à sa vraie largeur.
          </p>

          {/* ————— Contraste */}
          <section className="panel" aria-label="Contrôle du contraste WCAG 2.2 AA">
            <div className="panel-head">
              <h3>Contraste WCAG 2.2 AA</h3>
              <span className={allPass ? 'status ok' : 'status ko'}>{allPass ? 'Tout passe' : 'À corriger'}</span>
            </div>
            <ul className="contrast-list">
              {checks.map((r) => (
                <li key={r.id} className={r.pass ? 'contrast-row pass' : 'contrast-row fail'}>
                  <span className="swatch-pair" aria-hidden="true">
                    <i style={{ background: r.bg }} />
                    <i style={{ background: r.fg }} />
                  </span>
                  <span className="contrast-text">
                    <strong>{r.label}</strong>
                    <small>{r.hint}</small>
                  </span>
                  <span className="contrast-ratio">
                    <b>{r.ratioLabel}</b>
                    <em className={r.pass ? 'ok' : 'ko'}>{r.pass ? '✓ OK' : `✗ minimum ${String(r.min).replace('.', ',')} : 1`}</em>
                  </span>
                </li>
              ))}
            </ul>
            {bg.kind === 'photo' ? (
              <p className="hint">
                Sur une photo, le ratio est calculé sur la couleur obtenue après le voile de lisibilité ({pal.nom}) : voile{' '}
                {Math.round(bg.traitement.voile * 100)} %, flou {bg.traitement.flou} px, saturation{' '}
                {Math.round(bg.traitement.saturation * 100)} %.
              </p>
            ) : null}
          </section>

          {/* ————— Export */}
          <section className="panel" aria-label="Export">
            <div className="panel-head">
              <h3>Export</h3>
            </div>
            <div className="btn-row">
              <button type="button" className="btn" onClick={() => doCopy(html, 'HTML/CSS copié dans le presse-papiers.')}>
                Copier le HTML/CSS
              </button>
              <button type="button" className="btn" onClick={() => downloadText(heroFileName(state), html)}>
                Télécharger le HTML
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setFullOpen(true)}>
                Aperçu plein écran
              </button>
            </div>
            <p className="hint">Un seul fichier, un seul bloc : le HTML et le CSS du hero, responsive inclus (390 / 768 / 1440).</p>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowCode((v) => !v)} aria-expanded={showCode}>
              {showCode ? 'Masquer le code' : 'Voir le code'}
            </button>
            {showCode ? (
              <pre className="code" tabIndex={0}>
                {html}
              </pre>
            ) : null}
          </section>

          {/* ————— Prompt IA */}
          <section className="panel" aria-label="Prompt IA">
            <div className="panel-head">
              <h3>Prompt IA</h3>
              <button type="button" className="btn btn-sm" onClick={() => doCopy(prompt, 'Prompt copié. Colle-le dans Claude.')}>
                Copier le prompt
              </button>
            </div>
            <p className="hint">Généré à partir de tes réglages du moment. Colle-le dans Claude pour obtenir 3 titres, 1 hero et une note de 5 lignes.</p>
            <pre className="code code-prompt" tabIndex={0}>
              {prompt}
            </pre>
          </section>

          {/* ————— Mes projets */}
          <section className="panel" aria-label="Mes projets enregistrés">
            <div className="panel-head">
              <h3>Mes projets enregistrés</h3>
              <span className="count-pill">{saved.length}</span>
            </div>
            {saved.length === 0 ? (
              <p className="hint">Aucun hero enregistré. Utilise le bouton « Enregistrer comme projet » dans les réglages.</p>
            ) : (
              <ul className="saved-list">
                {saved.map((h) => (
                  <li key={h.id}>
                    <div>
                      <strong>{h.nom}</strong>
                      <small>{formatDateFR(h.date)}</small>
                    </div>
                    <div className="btn-row">
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => {
                          setState({ ...h.state, nom: h.nom });
                          toast(`Hero chargé : « ${h.nom} »`);
                        }}
                      >
                        Charger
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setSaved((list) => list.filter((x) => x.id !== h.id))}
                      >
                        Supprimer
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* ————— Réglages */}
        <div className="editor-controls">
          <section className="panel">
            <div className="panel-head">
              <h3>Contenu</h3>
            </div>
            <label className="field">
              <span>Nom du produit (marque)</span>
              <input type="text" value={c.brand} onChange={(e) => setContent({ brand: e.target.value })} />
            </label>
            <label className="field">
              <span>Pastille d’annonce (facultatif)</span>
              <input type="text" value={c.badge} onChange={(e) => setContent({ badge: e.target.value })} placeholder="Nouveau · …" />
            </label>
            <label className="field">
              <span>Titre</span>
              <textarea rows={3} value={c.title} onChange={(e) => setContent({ title: e.target.value })} />
              <small className="hint">Vise 8 à 14 mots, avec le résultat pour le client.</small>
            </label>
            <label className="field">
              <span>Sous-titre</span>
              <textarea rows={2} value={c.subtitle} onChange={(e) => setContent({ subtitle: e.target.value })} />
            </label>
            <div className="field-2">
              <label className="field">
                <span>Texte du bouton</span>
                <input type="text" value={c.cta} onChange={(e) => setContent({ cta: e.target.value })} />
              </label>
              <label className="field">
                <span>Texte secondaire (facultatif)</span>
                <input type="text" value={c.secondary} onChange={(e) => setContent({ secondary: e.target.value })} placeholder="Voir une démo" />
              </label>
            </div>
            <label className="field">
              <span>Réducteur de risque</span>
              <input type="text" value={c.risk} onChange={(e) => setContent({ risk: e.target.value })} placeholder="Sans carte bancaire · 14 jours offerts" />
            </label>
            {state.layout === 'form' ? (
              <label className="field">
                <span>Indication du champ de saisie</span>
                <input type="text" value={c.inputPlaceholder} onChange={(e) => setContent({ inputPlaceholder: e.target.value })} />
              </label>
            ) : null}
          </section>

          <section className="panel">
            <div className="panel-head">
              <h3>Bloc de preuve</h3>
            </div>
            <label className="field">
              <span>Type de preuve</span>
              <select value={p.type} onChange={(e) => setProof({ type: e.target.value })}>
                {PROOF_TYPES.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.label}
                  </option>
                ))}
              </select>
            </label>
            {p.type === 'citation' ? (
              <>
                <label className="field">
                  <span>Citation</span>
                  <textarea rows={2} value={p.quote} onChange={(e) => setProof({ quote: e.target.value })} />
                </label>
                <label className="field">
                  <span>Auteur (prénom + rôle)</span>
                  <input type="text" value={p.author} onChange={(e) => setProof({ author: e.target.value })} />
                </label>
              </>
            ) : null}
            {p.type === 'logos' ? (
              <>
                <label className="field">
                  <span>Noms des clients (séparés par des virgules)</span>
                  <input type="text" value={p.logos} onChange={(e) => setProof({ logos: e.target.value })} />
                  <small className="hint">Noms fictifs uniquement, pas de vraies marques.</small>
                </label>
                <label className="field">
                  <span>Petite phrase au-dessus</span>
                  <input type="text" value={p.label} onChange={(e) => setProof({ label: e.target.value })} />
                </label>
              </>
            ) : null}
            {p.type === 'chiffre' || p.type === 'note' ? (
              <div className="field-2">
                <label className="field">
                  <span>{p.type === 'note' ? 'Note (ex. 4,8/5)' : 'Chiffre (ex. 2 400)'}</span>
                  <input type="text" value={p.value} onChange={(e) => setProof({ value: e.target.value })} />
                </label>
                <label className="field">
                  <span>Libellé</span>
                  <input type="text" value={p.label} onChange={(e) => setProof({ label: e.target.value })} />
                </label>
              </div>
            ) : null}
          </section>

          <section className="panel">
            <div className="panel-head">
              <h3>Mise en page</h3>
            </div>
            <div className="field">
              <span>Disposition</span>
              <div className="choice-grid" role="group" aria-label="Disposition">
                {LAYOUTS.map((l) => (
                  <button key={l.id} type="button" className={state.layout === l.id ? 'choice on' : 'choice'} onClick={() => set({ layout: l.id })} aria-pressed={state.layout === l.id}>
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
            <label className="field">
              <span>Visuel</span>
              <select value={state.visual} onChange={(e) => set({ visual: e.target.value })}>
                {VISUALS.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label}
                  </option>
                ))}
              </select>
              <small className="hint">Visuel actuel : {visualLabel(state.visual)}.</small>
            </label>
            <label className="field">
              <span>
                Taille du titre sur desktop : <b>{state.titleSize} px</b> (mobile{' '}
                {state.layout === 'typo' ? Math.min(56, Math.max(34, Math.round(state.titleSize * 0.44))) : Math.min(52, Math.max(30, Math.round(state.titleSize * 0.58)))} px)
              </span>
              <input type="range" min="38" max="110" step="1" value={state.titleSize} onChange={(e) => set({ titleSize: Number(e.target.value) })} />
              <small className="hint">Repère : 56 à 80 px sur bureau, environ 36 px sur mobile pour un hero courant ; jusqu’à 100 px pour une disposition typographique.</small>
            </label>
            <label className="field">
              <span>
                Largeur du contenu : <b>{state.contentWidth} px</b>
              </span>
              <input type="range" min="840" max="1320" step="20" value={state.contentWidth} onChange={(e) => set({ contentWidth: Number(e.target.value) })} />
            </label>
            <p className="hint">Disposition actuelle : {layoutLabel(state.layout)} · preuve : {proofLabel(p.type)}.</p>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h3>Structure du hero</h3>
            </div>
            <label className="field">
              <span>Barre de navigation</span>
              <select value={navType} onChange={(e) => setChrome({ navType: e.target.value })}>
                {NAV_TYPES.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.label}
                  </option>
                ))}
              </select>
              <small className="hint">Quand l’utiliser : {navInfo.quand}</small>
            </label>
            {navType === 'auto' ? (
              <label className="field">
                <span>Menu (style du modèle)</span>
                <select value={ch.menu} onChange={(e) => setChrome({ menu: e.target.value })}>
                  {MENUS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <label className="field">
              <span>Place de la preuve</span>
              <select value={ch.preuve} onChange={(e) => setChrome({ preuve: e.target.value })}>
                {PREUVE_PLACES.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.label}
                  </option>
                ))}
              </select>
              <small className="hint">Place actuelle : {preuveLabel(ch.preuve)}. « Sous le visuel » s’applique aux dispositions divisées.</small>
            </label>
            <label className="field">
              <span>Barre d’annonce (facultatif)</span>
              <input type="text" value={ch.annonce} onChange={(e) => setChrome({ annonce: e.target.value })} placeholder="Nouveau · …" />
            </label>
            <label className="field check-field">
              <span>
                <input type="checkbox" checked={Boolean(ch.compteur)} onChange={(e) => setChrome({ compteur: e.target.checked })} /> Afficher trois compteurs
              </span>
            </label>
            {ch.compteur ? (
              <div className="stats-edit">
                {stats.slice(0, 3).map((s, i) => (
                  <div key={i} className="field-2">
                    <label className="field">
                      <span>Valeur {i + 1}</span>
                      <input type="text" value={s.v} onChange={(e) => setStat(i, { v: e.target.value })} />
                    </label>
                    <label className="field">
                      <span>Libellé {i + 1}</span>
                      <input type="text" value={s.l} onChange={(e) => setStat(i, { l: e.target.value })} />
                    </label>
                  </div>
                ))}
              </div>
            ) : null}
          </section>

          {state.layout === 'split-screen' ? (
            <section className="panel">
              <div className="panel-head">
                <h3>Deuxième moitié (split screen)</h3>
              </div>
              <label className="field">
                <span>Pastille</span>
                <input type="text" value={split.badge} onChange={(e) => setSplit({ badge: e.target.value })} placeholder="Pour les lecteurs" />
              </label>
              <label className="field">
                <span>Titre du second public</span>
                <textarea rows={2} value={split.title} onChange={(e) => setSplit({ title: e.target.value })} />
              </label>
              <label className="field">
                <span>Sous-titre du second public</span>
                <textarea rows={2} value={split.subtitle} onChange={(e) => setSplit({ subtitle: e.target.value })} />
              </label>
              <label className="field">
                <span>Bouton du second public</span>
                <input type="text" value={split.cta} onChange={(e) => setSplit({ cta: e.target.value })} />
              </label>
              <label className="field">
                <span>Réducteur de risque du second public</span>
                <input type="text" value={split.risk} onChange={(e) => setSplit({ risk: e.target.value })} />
              </label>
            </section>
          ) : null}

          {state.layout === 'interactif' ? (
            <section className="panel">
              <div className="panel-head">
                <h3>Calculateur interactif</h3>
              </div>
              <p className="hint">Le curseur et le résultat fonctionnent dans l’aperçu et dans l’export HTML seul (sans librairie).</p>
              <label className="field">
                <span>Libellé du curseur</span>
                <input type="text" value={calc.label} onChange={(e) => setCalc({ label: e.target.value })} />
              </label>
              <div className="field-3">
                <label className="field">
                  <span>Minimum</span>
                  <input type="number" value={calc.min} onChange={(e) => setCalc({ min: Number(e.target.value) })} />
                </label>
                <label className="field">
                  <span>Maximum</span>
                  <input type="number" value={calc.max} onChange={(e) => setCalc({ max: Number(e.target.value) })} />
                </label>
                <label className="field">
                  <span>Pas</span>
                  <input type="number" value={calc.step} onChange={(e) => setCalc({ step: Number(e.target.value) })} />
                </label>
              </div>
              <div className="field-2">
                <label className="field">
                  <span>Valeur de départ</span>
                  <input type="number" value={calc.value} onChange={(e) => setCalc({ value: Number(e.target.value) })} />
                </label>
                <label className="field">
                  <span>Multiplicateur (résultat = valeur × …)</span>
                  <input type="number" step="0.001" value={calc.factor} onChange={(e) => setCalc({ factor: Number(e.target.value) })} />
                </label>
              </div>
              <label className="field">
                <span>Libellé du résultat</span>
                <input type="text" value={calc.resultLabel} onChange={(e) => setCalc({ resultLabel: e.target.value })} />
              </label>
              <div className="field-2">
                <label className="field">
                  <span>Préfixe du résultat</span>
                  <input type="text" value={calc.resultPrefix} onChange={(e) => setCalc({ resultPrefix: e.target.value })} placeholder="≈ " />
                </label>
                <label className="field">
                  <span>Suffixe du résultat</span>
                  <input type="text" value={calc.resultSuffix} onChange={(e) => setCalc({ resultSuffix: e.target.value })} placeholder=" €" />
                </label>
              </div>
              <label className="field">
                <span>Note sous le résultat</span>
                <input type="text" value={calc.note} onChange={(e) => setCalc({ note: e.target.value })} placeholder="Estimation indicative…" />
              </label>
            </section>
          ) : null}

          {state.layout === 'video' ? (
            <section className="panel">
              <div className="panel-head">
                <h3>Vidéo</h3>
              </div>
              <label className="field">
                <span>Image d’aperçu (poster)</span>
                <select value={chFull.videoPoster || 'photo-22'} onChange={(e) => setChrome({ videoPoster: e.target.value })}>
                  {photos.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.nom}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Adresse du fichier vidéo (facultatif, .mp4)</span>
                <input type="text" value={chFull.videoUrl || ''} onChange={(e) => setChrome({ videoUrl: e.target.value })} placeholder="https://…/demo.mp4" />
                <small className="hint">Laisse vide pour un bouton de démonstration avec le poster, sans fichier externe : rien ne charge en dehors de l’image.</small>
              </label>
            </section>
          ) : null}

          {state.layout === 'image-hauteur' ? (
            <section className="panel">
              <div className="panel-head">
                <h3>Image pleine hauteur</h3>
              </div>
              <label className="field">
                <span>Photo de droite</span>
                <select value={chFull.image || 'photo-02'} onChange={(e) => setChrome({ image: e.target.value })}>
                  {photos.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.nom}
                    </option>
                  ))}
                </select>
              </label>
            </section>
          ) : null}

          {state.layout === 'titre-images' ? (
            <section className="panel">
              <div className="panel-head">
                <h3>Images dans le titre</h3>
              </div>
              <p className="hint">Deux mots du titre sont remplacés par une capsule (marque) et une vignette (interface). Le texte d’origine reste lu par les lecteurs d’écran.</p>
              <div className="field-2">
                <label className="field">
                  <span>Mot remplacé par la capsule</span>
                  <select value={inlineAt[0] || 1} onChange={(e) => setInlineAt(0, e.target.value)}>
                    {titleWords.map((w, i) => (
                      <option key={i} value={i} disabled={i === 0 || i === titleWords.length - 1}>
                        {i + 1}. {w}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Mot remplacé par la vignette</span>
                  <select value={inlineAt[1] || 2} onChange={(e) => setInlineAt(1, e.target.value)}>
                    {titleWords.map((w, i) => (
                      <option key={i} value={i} disabled={i === 0 || i === titleWords.length - 1}>
                        {i + 1}. {w}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </section>
          ) : null}

          {state.layout === 'centre-images' ? (
            <section className="panel">
              <div className="panel-head">
                <h3>Images qui encadrent le texte</h3>
              </div>
              {[0, 1, 2, 3].map((i) => {
                const cur = Array.isArray(chFull.sideImages) && chFull.sideImages[i] ? chFull.sideImages[i] : ['photo-21', 'photo-15', 'photo-33', 'photo-03'][i];
                return (
                  <label key={i} className="field">
                    <span>{i < 2 ? `Image gauche ${i + 1}` : `Image droite ${i - 1}`}</span>
                    <select value={cur} onChange={(e) => setSideImage(i, e.target.value)}>
                      {photos.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.nom}
                        </option>
                      ))}
                    </select>
                  </label>
                );
              })}
            </section>
          ) : null}

          <section className="panel">
            <div className="panel-head">
              <h3>Style</h3>
            </div>
            <label className="field">
              <span>Paire de polices Google</span>
              <select value={state.fontId} onChange={(e) => set({ fontId: applyFont(state, fontPair(e.target.value)).fontId })}>
                {FONT_PAIRS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.nom} — {f.genre}
                  </option>
                ))}
              </select>
              <small className="hint">{pair.pour}</small>
            </label>
            <label className="field">
              <span>Palette</span>
              <select
                value={state.paletteId}
                onChange={(e) => {
                  const next = applyPalette(state, paletteById(e.target.value));
                  setState(next);
                }}
              >
                {!state.paletteId ? <option value="">Palette personnalisée</option> : null}
                {PALETTES.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.nom} — {x.categorie}
                  </option>
                ))}
              </select>
            </label>
            <div className="color-grid">
              {COLOR_FIELDS.map((f) => (
                <label key={f.key} className="color-field">
                  <span>{f.label}</span>
                  <span className="color-row">
                    <input type="color" value={state.colors[f.key]} onChange={(e) => setColors({ [f.key]: e.target.value })} aria-label={f.label} />
                    <code>{state.colors[f.key]}</code>
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h3>Fond</h3>
            </div>
            <label className="field">
              <span>Fond du hero ({BACKGROUNDS.length} fonds)</span>
              <select
                value={state.bgId}
                onChange={(e) => {
                  const b = backgroundById(e.target.value);
                  setState((s) => applyBackground(s, b));
                }}
              >
                {Object.entries(exportBackgrounds).map(([group, list]) => (
                  <optgroup key={group} label={group}>
                    {list.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.nom} ({b.tone})
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <small className="hint">
                {bg.nom} · {bg.type} · {bg.tone} · source : {bg.source}
              </small>
            </label>
            <p className="hint">Tous les fonds, polices et palettes s’appliquent aussi en un clic depuis leurs bibliothèques.</p>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h3>Enregistrer comme projet</h3>
            </div>
            <label className="field">
              <span>Nom du projet</span>
              <input type="text" value={saveName} onChange={(e) => setSaveName(e.target.value)} placeholder={state.nom || c.brand || 'Mon hero'} />
            </label>
            <button type="button" className="btn btn-block" onClick={doSave}>
              Enregistrer ce hero
            </button>
          </section>
        </div>
      </div>

      {fullOpen ? (
        <div className="modal" role="dialog" aria-modal="true" aria-label="Aperçu plein écran du hero">
          <div className="modal-bar">
            <strong>Aperçu plein écran · {c.brand}</strong>
            <button type="button" className="btn btn-sm" onClick={() => setFullOpen(false)}>
              Fermer
            </button>
          </div>
          <iframe className="modal-frame" title="Aperçu plein écran" srcDoc={html} sandbox="allow-same-origin allow-scripts" />
        </div>
      ) : null}
    </div>
  );
}
