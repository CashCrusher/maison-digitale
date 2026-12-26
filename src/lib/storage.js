import { useEffect, useState } from 'react';

export function useLocalState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw != null) return mergeSafe(initial, JSON.parse(raw));
      return initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // stockage plein ou bloqué : on garde l'état en mémoire
    }
  }, [key, value]);
  return [value, setValue];
}

function mergeSafe(initial, saved) {
  if (Array.isArray(initial)) return Array.isArray(saved) ? saved : initial;
  if (initial && typeof initial === 'object' && saved && typeof saved === 'object' && !Array.isArray(saved)) {
    const out = { ...initial, ...saved };
    for (const k of Object.keys(initial)) {
      if (initial[k] && typeof initial[k] === 'object' && !Array.isArray(initial[k])) {
        if (k in saved) out[k] = mergeSafe(initial[k], saved[k]);
      }
    }
    return out;
  }
  return saved !== undefined ? saved : initial;
}

export function uid(prefix = 'id') {
  return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
}

export function todayISO() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function formatDateFR(iso) {
  if (!iso) return '';
  const d = new Date(iso + (iso.length === 10 ? 'T12:00:00' : ''));
  if (isNaN(d)) return iso;
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
}

export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // on tente l'ancienne méthode
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function downloadText(filename, text, mime = 'text/html;charset=utf-8') {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
