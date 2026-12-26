import { useMemo, useState } from 'react';
import { formatDateFR, todayISO, uid } from '../lib/storage.js';

const TAGS = ['idée', 'titre', 'preuve', 'à tester', 'client'];

const RULES = [
  { id: 'titre', label: 'Titre entre 4 et 14 mots' },
  { id: 'resultat', label: 'Le titre nomme le résultat pour le client, pas le produit' },
  { id: 'bouton', label: 'Un seul bouton principal, 44 px minimum' },
  { id: 'preuve', label: 'Preuve placée près du bouton' },
  { id: 'contraste', label: 'Contraste AA vérifié (4,5:1 texte, 3:1 grand texte)' },
  { id: 'mobile', label: 'Mobile 390 px vérifié : titre, sous-titre et bouton visibles sans défiler' },
  { id: 'vrai', label: 'Preuve vraie : aucun nom fictif dans la preuve, aucun logo copié' },
  { id: 'fond', label: 'Un seul effet de fond, discret' },
];

const BRIEF_FIELDS = [
  { key: 'visiteur', label: 'Visiteur', placeholder: 'Qui arrive sur la page ? (métier, taille, niveau)' },
  { key: 'doute', label: 'Doute', placeholder: 'Quelle est sa première hésitation ?' },
  { key: 'promesse', label: 'Promesse', placeholder: 'Quel résultat lui promet le titre ?' },
  { key: 'preuve', label: 'Preuve existante', placeholder: 'Chiffre, avis, citation ou logos réels' },
  { key: 'bouton', label: 'Bouton', placeholder: 'Ce qu’il obtient en cliquant (4 mots max)' },
];

export default function Brainstorm({ store, setStore, toast }) {
  const [noteTitre, setNoteTitre] = useState('');
  const [noteCorps, setNoteCorps] = useState('');
  const [noteTag, setNoteTag] = useState(TAGS[0]);
  const [q, setQ] = useState('');
  const [filterTag, setFilterTag] = useState('');
  const [newSpace, setNewSpace] = useState('');

  const spaces = store.spaces || [];
  const space = spaces.find((s) => s.id === store.currentId) || spaces[0];

  const updateSpace = (patch) => {
    setStore((st) => ({
      ...st,
      spaces: st.spaces.map((s) => (s.id === space.id ? { ...s, ...patch } : s)),
    }));
  };

  const notes = useMemo(() => {
    const qn = q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return (space.notes || []).filter((n) => {
      if (filterTag && n.tag !== filterTag) return false;
      if (!qn) return true;
      const hay = [n.titre, n.corps, n.tag].join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return hay.includes(qn);
    });
  }, [space.notes, q, filterTag]);

  const addNote = () => {
    if (!noteTitre.trim() && !noteCorps.trim()) return;
    const note = {
      id: uid('note'),
      titre: noteTitre.trim() || '(sans titre)',
      corps: noteCorps.trim(),
      tag: noteTag,
      date: todayISO(),
    };
    updateSpace({ notes: [note, ...(space.notes || [])] });
    setNoteTitre('');
    setNoteCorps('');
    toast('Note ajoutée.');
  };

  const deleteNote = (id) => updateSpace({ notes: (space.notes || []).filter((n) => n.id !== id) });

  const setBrief = (key, val) => updateSpace({ brief: { ...(space.brief || {}), [key]: val } });
  const toggleRule = (id) => updateSpace({ checks: { ...(space.checks || {}), [id]: !(space.checks || {})[id] } });

  const createSpace = () => {
    const nom = newSpace.trim();
    if (!nom) return;
    const id = uid('space');
    setStore((st) => ({
      ...st,
      currentId: id,
      spaces: [...st.spaces, { id, nom, notes: [], brief: {}, checks: {} }],
    }));
    setNewSpace('');
    toast(`Projet créé : « ${nom} »`);
  };

  const deleteSpace = () => {
    if (spaces.length <= 1) return;
    setStore((st) => {
      const rest = st.spaces.filter((s) => s.id !== space.id);
      return { ...st, spaces: rest, currentId: rest[0].id };
    });
  };

  const checkedCount = RULES.filter((r) => (space.checks || {})[r.id]).length;
  const brief = space.brief || {};

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2>Post-it de brainstorm</h2>
          <p className="lead">Tes notes courtes et le brief de hero en 5 champs, projet par projet. Tout reste dans ton navigateur.</p>
        </div>
      </div>

      <section className="panel">
        <div className="panel-head">
          <h3>Projet</h3>
          <span className="count-pill">{spaces.length} projet{spaces.length > 1 ? 's' : ''}</span>
        </div>
        <div className="field-2">
          <label className="field">
            <span>Espace de travail</span>
            <select
              value={space.id}
              onChange={(e) => {
                const id = e.target.value;
                setStore((st) => ({ ...st, currentId: id }));
              }}
            >
              {spaces.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nom} ({(s.notes || []).length} note{(s.notes || []).length > 1 ? 's' : ''})
                </option>
              ))}
            </select>
          </label>
          <div className="field">
            <span>Nouveau projet</span>
            <div className="inline-row">
              <input type="text" value={newSpace} onChange={(e) => setNewSpace(e.target.value)} placeholder="Nom du projet" aria-label="Nom du nouveau projet" />
              <button type="button" className="btn btn-sm" onClick={createSpace}>
                Créer
              </button>
            </div>
          </div>
        </div>
        {spaces.length > 1 ? (
          <button type="button" className="btn btn-ghost btn-sm" onClick={deleteSpace}>
            Supprimer cet espace
          </button>
        ) : null}
      </section>

      <div className="two-col">
        <section className="panel">
          <div className="panel-head">
            <h3>Note rapide</h3>
          </div>
          <label className="field">
            <span>Titre</span>
            <input type="text" value={noteTitre} onChange={(e) => setNoteTitre(e.target.value)} placeholder="Idée de titre, preuve à trouver…" />
          </label>
          <label className="field">
            <span>Corps</span>
            <textarea rows={3} value={noteCorps} onChange={(e) => setNoteCorps(e.target.value)} placeholder="Trois lignes suffisent." />
          </label>
          <div className="field-2">
            <label className="field">
              <span>Étiquette</span>
              <select value={noteTag} onChange={(e) => setNoteTag(e.target.value)}>
                {TAGS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <div className="field">
              <span>&nbsp;</span>
              <button type="button" className="btn btn-block" onClick={addNote}>
                Ajouter la note
              </button>
            </div>
          </div>

          <div className="note-tools">
            <label className="field">
              <span>Rechercher dans les notes</span>
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="mot-clé" />
            </label>
            <label className="field">
              <span>Étiquette</span>
              <select value={filterTag} onChange={(e) => setFilterTag(e.target.value)}>
                <option value="">Toutes</option>
                {TAGS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {notes.length === 0 ? (
            <p className="hint">Aucune note pour l’instant{space.notes && space.notes.length ? ' avec ces filtres' : ''}.</p>
          ) : (
            <ul className="note-list">
              {notes.map((n) => (
                <li key={n.id} className={`note note-${TAGS.indexOf(n.tag)}`}>
                  <div className="note-head">
                    <span className="note-tag">{n.tag}</span>
                    <small>{formatDateFR(n.date)}</small>
                  </div>
                  <strong>{n.titre}</strong>
                  {n.corps ? <p>{n.corps}</p> : null}
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => deleteNote(n.id)}>
                    Supprimer
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel">
          <div className="panel-head">
            <h3>Brief de hero en 5 champs</h3>
          </div>
          {BRIEF_FIELDS.map((f) => (
            <label key={f.key} className="field">
              <span>{f.label}</span>
              <textarea rows={2} value={brief[f.key] || ''} onChange={(e) => setBrief(f.key, e.target.value)} placeholder={f.placeholder} />
            </label>
          ))}

          <div className="panel-head rules-head">
            <h3>Règles apprises</h3>
            <span className={checkedCount === RULES.length ? 'status ok' : 'status'}>
              {checkedCount} / {RULES.length}
            </span>
          </div>
          <ul className="check-list">
            {RULES.map((r) => {
              const on = Boolean((space.checks || {})[r.id]);
              return (
                <li key={r.id}>
                  <label className={on ? 'check-item on' : 'check-item'}>
                    <input type="checkbox" checked={on} onChange={() => toggleRule(r.id)} />
                    <span>{r.label}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
