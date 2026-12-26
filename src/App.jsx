import { useCallback, useEffect, useRef, useState } from 'react';
import Dashboard from './pages/Dashboard.jsx';
import Brainstorm from './pages/Brainstorm.jsx';
import Editor from './pages/Editor.jsx';
import Fonts from './pages/Fonts.jsx';
import Gallery from './pages/Gallery.jsx';
import Palettes from './pages/Palettes.jsx';
import Backgrounds from './pages/Backgrounds.jsx';
import { TEMPLATES, templateToState } from './data/templates.js';
import { BACKGROUNDS, CSS_BACKGROUND_COUNT, DESIGN_COUNT, PRODUCT_COUNT, PHOTO_COUNT } from './data/backgrounds.js';
import { FONT_PAIRS } from './data/fonts.js';
import { PALETTES } from './data/palettes.js';
import { useLocalState } from './lib/storage.js';

const TABS = [
  { id: 'gallery', label: 'Galerie' },
  { id: 'editor', label: 'Éditeur' },
  { id: 'backgrounds', label: 'Fonds' },
  { id: 'fonts', label: 'Polices' },
  { id: 'palettes', label: 'Palettes' },
  { id: 'brainstorm', label: 'Brainstorm' },
  { id: 'dashboard', label: 'Tableau de bord' },
];

const COUNTS = {
  gallery: TEMPLATES.length,
  backgrounds: BACKGROUNDS.length,
  fonts: FONT_PAIRS.length,
  palettes: PALETTES.length,
};

const INITIAL_EDITOR = (() => {
  const s = templateToState(TEMPLATES[0]);
  return s;
})();

const INITIAL_BRAINSTORM = {
  currentId: 'space-1',
  spaces: [{ id: 'space-1', nom: 'Mon premier projet', notes: [], brief: {}, checks: {} }],
};

const INITIAL_DASHBOARD = { clients: [], refontes: [] };

export default function App() {
  const [tab, setTab] = useState('gallery');
  const [editorState, setEditorState] = useLocalState('md.hero.v1', INITIAL_EDITOR);
  const [savedHeroes, setSavedHeroes] = useLocalState('md.heroes.v1', []);
  const [brainstorm, setBrainstorm] = useLocalState('md.brainstorm.v1', INITIAL_BRAINSTORM);
  const [dashboard, setDashboard] = useLocalState('md.dashboard.v1', INITIAL_DASHBOARD);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimer = useRef(null);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(''), 3200);
  }, []);

  useEffect(() => () => toastTimer.current && clearTimeout(toastTimer.current), []);

  const openEditor = (tplState) => {
    setEditorState({ ...tplState });
    setTab('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectTab = (id) => {
    setTab(id);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="app">
      <header className="top">
        <div className="top-inner">
          <div className="top-title">
            <span className="logo" aria-hidden="true" />
            <div>
              <strong>Maison Digitale</strong>
              <small>Studio de hero sections</small>
            </div>
          </div>
          <nav className="tabs" aria-label="Sections du studio">
            {TABS.map((t) => (
              <button key={t.id} type="button" className={tab === t.id ? 'tab on' : 'tab'} onClick={() => selectTab(t.id)} aria-current={tab === t.id ? 'page' : undefined}>
                {t.label}
                {COUNTS[t.id] != null ? <span>{COUNTS[t.id]}</span> : null}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {tab === 'gallery' ? <Gallery onOpenEditor={openEditor} /> : null}
        {tab === 'editor' ? <Editor state={editorState} setState={setEditorState} saved={savedHeroes} setSaved={setSavedHeroes} toast={toast} /> : null}
        {tab === 'backgrounds' ? <Backgrounds state={editorState} setState={setEditorState} toast={toast} /> : null}
        {tab === 'fonts' ? <Fonts state={editorState} setState={setEditorState} toast={toast} /> : null}
        {tab === 'palettes' ? <Palettes state={editorState} setState={setEditorState} toast={toast} /> : null}
        {tab === 'brainstorm' ? <Brainstorm store={brainstorm} setStore={setBrainstorm} toast={toast} /> : null}
        {tab === 'dashboard' ? <Dashboard store={dashboard} setStore={setDashboard} toast={toast} /> : null}
      </main>

      <footer className="foot">
        <span>
          {TEMPLATES.length} modèles ancrés sur de vrais SaaS · {BACKGROUNDS.length} fonds ({CSS_BACKGROUND_COUNT} CSS dont {DESIGN_COUNT} en design et {PRODUCT_COUNT} images de produit, + {PHOTO_COUNT} photos) · {FONT_PAIRS.length} paires de polices · {PALETTES.length} palettes
        </span>
        <span>Sans compte, sans clé API. Tout est sauvegardé dans ce navigateur.</span>
      </footer>

      {toastMsg ? (
        <div className="toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      ) : null}
    </div>
  );
}
