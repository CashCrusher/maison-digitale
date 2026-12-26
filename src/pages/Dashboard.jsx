import { useMemo, useRef, useState } from 'react';
import { formatDateFR, todayISO, uid } from '../lib/storage.js';

export const STATUTS = ['à faire', 'brief', 'V1', 'envoyé', 'payé', 'terminé'];
const STATUS_CLASS = {
  'à faire': 'st-todo',
  brief: 'st-brief',
  V1: 'st-v1',
  envoyé: 'st-sent',
  payé: 'st-paid',
  terminé: 'st-done',
};

function emptyClient() {
  return { saas: '', lien: '', statut: 'à faire', prix: '', date: todayISO() };
}

function emptyRefonte() {
  return { saas: '', avant: '', apres: '', note: '', date: todayISO() };
}

function ReadImage({ label, onPick, onClear, value }) {
  const ref = useRef(null);
  return (
    <div className="field">
      <span>{label}</span>
      {value ? (
        <div className="img-preview">
          <img src={value} alt={`Capture ${label}`} />
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClear}>
            Retirer
          </button>
        </div>
      ) : (
        <div className="inline-row">
          <input type="url" value={value} onChange={(e) => onPick(e.target.value)} placeholder="Colle une URL d’image" aria-label={`URL de l’image ${label}`} />
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => ref.current && ref.current.click()}>
            Choisir un fichier
          </button>
          <input
            ref={ref}
            type="file"
            accept="image/*"
            className="visually-hidden"
            onChange={(e) => {
              const file = e.target.files && e.target.files[0];
              if (!file) return;
              if (file.size > 1.5 * 1024 * 1024) {
                onPick('__too_big__');
                e.target.value = '';
                return;
              }
              const reader = new FileReader();
              reader.onload = () => onPick(String(reader.result));
              reader.readAsDataURL(file);
              e.target.value = '';
            }}
          />
        </div>
      )}
    </div>
  );
}

export default function Dashboard({ store, setStore, toast }) {
  const [client, setClient] = useState(emptyClient());
  const [refonte, setRefonte] = useState(emptyRefonte());
  const clients = store.clients || [];
  const refontes = store.refontes || [];

  const counters = useMemo(() => {
    const now = new Date();
    const prefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const enCours = clients.filter((c) => ['à faire', 'brief', 'V1'].includes(c.statut)).length;
    const envoyes = clients.filter((c) => ['envoyé', 'payé', 'terminé'].includes(c.statut) && String(c.date || '').startsWith(prefix)).length;
    const montant = clients.reduce((sum, c) => sum + (Number(c.prix) || 0), 0);
    return { enCours, envoyes, montant };
  }, [clients]);

  const recentRefontes = useMemo(
    () => [...refontes].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || String(b.id).localeCompare(String(a.id))).slice(0, 5),
    [refontes]
  );

  const addClient = () => {
    if (!client.saas.trim()) {
      toast('Donne au moins le nom du SaaS.');
      return;
    }
    const item = { ...client, id: uid('client'), saas: client.saas.trim(), prix: client.prix === '' ? 0 : Number(client.prix) || 0 };
    setStore((st) => ({ ...st, clients: [item, ...(st.clients || [])] }));
    setClient(emptyClient());
    toast('Projet client ajouté.');
  };

  const updateClient = (id, patch) => setStore((st) => ({ ...st, clients: st.clients.map((c) => (c.id === id ? { ...c, ...patch } : c)) }));
  const removeClient = (id) => setStore((st) => ({ ...st, clients: st.clients.filter((c) => c.id !== id) }));

  const setRefImg = (key, value) => {
    if (value === '__too_big__') {
      toast('Image trop lourde (max 1,5 Mo). Utilise plutôt une URL.');
      return;
    }
    setRefonte((r) => ({ ...r, [key]: value }));
  };

  const addRefonte = () => {
    if (!refonte.saas.trim()) {
      toast('Donne au moins le nom du SaaS refondu.');
      return;
    }
    const item = { ...refonte, id: uid('refonte'), saas: refonte.saas.trim(), date: todayISO() };
    setStore((st) => ({ ...st, refontes: [item, ...(st.refontes || [])] }));
    setRefonte(emptyRefonte());
    toast('Refonte ajoutée.');
  };

  const removeRefonte = (id) => setStore((st) => ({ ...st, refontes: st.refontes.filter((r) => r.id !== id) }));

  const setImg = (key, value) => setRefImg(key, value);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2>Tableau de bord Maison Digitale</h2>
          <p className="lead">Version simple, sans compte, sans clé API et sans intégration. Tout est saisi à la main et gardé dans ton navigateur.</p>
        </div>
      </div>

      <div className="stats">
        <div className="stat">
          <small>Projets en cours</small>
          <strong>{counters.enCours}</strong>
          <span>statuts à faire, brief ou V1</span>
        </div>
        <div className="stat">
          <small>Envoyés ce mois</small>
          <strong>{counters.envoyes}</strong>
          <span>envoyé, payé ou terminé, datés de ce mois</span>
        </div>
        <div className="stat">
          <small>Montant noté</small>
          <strong>{counters.montant.toLocaleString('fr-FR')} €</strong>
          <span>somme des prix de tous les projets</span>
        </div>
      </div>

      <section className="panel">
        <div className="panel-head">
          <h3>Projets clients</h3>
          <span className="count-pill">{clients.length}</span>
        </div>
        <div className="form-grid">
          <label className="field">
            <span>SaaS / client</span>
            <input type="text" value={client.saas} onChange={(e) => setClient({ ...client, saas: e.target.value })} placeholder="Nom du SaaS" />
          </label>
          <label className="field">
            <span>Lien</span>
            <input type="url" value={client.lien} onChange={(e) => setClient({ ...client, lien: e.target.value })} placeholder="https://…" />
          </label>
          <label className="field">
            <span>Statut</span>
            <select value={client.statut} onChange={(e) => setClient({ ...client, statut: e.target.value })}>
              {STATUTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Prix (€)</span>
            <input type="number" min="0" step="10" value={client.prix} onChange={(e) => setClient({ ...client, prix: e.target.value })} placeholder="490" />
          </label>
          <label className="field">
            <span>Date</span>
            <input type="date" value={client.date} onChange={(e) => setClient({ ...client, date: e.target.value })} />
          </label>
          <div className="field">
            <span>&nbsp;</span>
            <button type="button" className="btn btn-block" onClick={addClient}>
              Ajouter le projet
            </button>
          </div>
        </div>

        {clients.length === 0 ? (
          <p className="hint">Aucun projet client pour l’instant. Ajoute ton premier SaaS ci-dessus.</p>
        ) : (
          <ul className="client-list">
            {clients.map((c) => (
              <li key={c.id} className="client-item">
                <div className="client-main">
                  <strong>{c.saas}</strong>
                  <div className="client-meta">
                    {c.lien ? (
                      <a href={c.lien} target="_blank" rel="noreferrer noopener">
                        {c.lien.replace(/^https?:\/\//, '').slice(0, 34)}
                      </a>
                    ) : (
                      <span>sans lien</span>
                    )}
                    <span>{formatDateFR(c.date)}</span>
                    <span>{Number(c.prix || 0).toLocaleString('fr-FR')} €</span>
                  </div>
                </div>
                <div className="client-actions">
                  <select className={`status-select ${STATUS_CLASS[c.statut] || ''}`} value={c.statut} onChange={(e) => updateClient(c.id, { statut: e.target.value })} aria-label={`Statut de ${c.saas}`}>
                    {STATUTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => removeClient(c.id)}>
                    Supprimer
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel">
        <div className="panel-head">
          <h3>Les 5 refontes récentes</h3>
          <span className="count-pill">{refontes.length} au total</span>
        </div>
        <div className="form-grid">
          <label className="field">
            <span>SaaS refondu</span>
            <input type="text" value={refonte.saas} onChange={(e) => setRefonte({ ...refonte, saas: e.target.value })} placeholder="Nom du SaaS" />
          </label>
          <label className="field">
            <span>Note (1 ligne)</span>
            <input type="text" value={refonte.note} onChange={(e) => setRefonte({ ...refonte, note: e.target.value })} placeholder="Ce qui a changé, et pourquoi" />
          </label>
        </div>
        <div className="form-grid">
          <ReadImage label="Capture avant (URL ou fichier)" value={refonte.avant} onPick={(v) => setImg('avant', v)} onClear={() => setImg('avant', '')} />
          <ReadImage label="Capture après (URL ou fichier)" value={refonte.apres} onPick={(v) => setImg('apres', v)} onClear={() => setImg('apres', '')} />
        </div>
        <button type="button" className="btn" onClick={addRefonte}>
          Ajouter la refonte
        </button>
        <p className="hint">Le tableau affiche les 5 plus récentes. Une capture importée est gardée dans ce navigateur (1,5 Mo maximum).</p>

        {recentRefontes.length === 0 ? (
          <p className="hint">Aucune refonte enregistrée pour l’instant.</p>
        ) : (
          <div className="refontes">
            {recentRefontes.map((r) => (
              <article key={r.id} className="refonte">
                <div className="refonte-head">
                  <strong>{r.saas}</strong>
                  <small>{formatDateFR(r.date)}</small>
                </div>
                {r.note ? <p className="refonte-note">{r.note}</p> : null}
                <div className="ba-grid">
                  <figure className={r.avant ? '' : 'ba-empty'}>
                    <figcaption>Avant</figcaption>
                    {r.avant ? <img src={r.avant} alt={`Avant · ${r.saas}`} loading="lazy" /> : <span>Aucune capture</span>}
                  </figure>
                  <figure className={r.apres ? '' : 'ba-empty'}>
                    <figcaption>Après</figcaption>
                    {r.apres ? <img src={r.apres} alt={`Après · ${r.saas}`} loading="lazy" /> : <span>Aucune capture</span>}
                  </figure>
                </div>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => removeRefonte(r.id)}>
                  Supprimer
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
