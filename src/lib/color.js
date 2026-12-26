// Outils couleur : conversion, contraste WCAG 2.2.
export function normalizeHex(hex) {
  let h = String(hex || '').trim().replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
  return '#' + h.toLowerCase();
}

export function hexToRgb(hex) {
  const n = normalizeHex(hex);
  if (!n) return { r: 0, g: 0, b: 0 };
  return {
    r: parseInt(n.slice(1, 3), 16),
    g: parseInt(n.slice(3, 5), 16),
    b: parseInt(n.slice(5, 7), 16),
  };
}

export function rgbToHex(r, g, b) {
  const c = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return '#' + c(r) + c(g) + c(b);
}

export function mixHex(a, b, weightA) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  const w = Math.max(0, Math.min(1, weightA));
  return rgbToHex(A.r * w + B.r * (1 - w), A.g * w + B.g * (1 - w), A.b * w + B.b * (1 - w));
}

export function rgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function channel(v) {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function luminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

export function ratioText(a, b) {
  const r = contrast(a, b);
  return r.toFixed(2).replace('.', ',') + ' : 1';
}

export function readableOn(bg) {
  return contrast('#ffffff', bg) >= contrast('#111318', bg) ? '#ffffff' : '#111318';
}

// Choix d'une encre lisible sur un fond (texte courant >= 4.5:1).
export function pickInk(bg, preferred = []) {
  const candidates = [...preferred, '#14161a', '#f5f6fa'];
  let best = null;
  for (const c of candidates) {
    const v = contrast(c, bg);
    if (v >= 4.5 && (!best || v > best.v)) best = { color: c, v };
  }
  return best ? best.color : contrast('#ffffff', bg) >= contrast('#111318', bg) ? '#ffffff' : '#111318';
}
