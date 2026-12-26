import { useEffect, useRef, useState } from 'react';

// Affiche un hero (document HTML complet) dans un cadre de largeur réelle, réduit à l'échelle du conteneur.
const HIDE_SCROLL = '<style>html{scrollbar-width:none;-ms-overflow-style:none}html::-webkit-scrollbar{display:none;width:0;height:0}</style>';

function withHiddenScroll(html) {
  return String(html).includes('</head>') ? String(html).replace('</head>', HIDE_SCROLL + '\n</head>') : html;
}

export default function HeroFrame({ html, width = 390, height = 844, debounce = 0, title = 'Aperçu du hero', lazy = true, hideScroll = true }) {
  const outerRef = useRef(null);
  const [boxW, setBoxW] = useState(0);
  const finalHtml = hideScroll ? withHiddenScroll(html) : html;
  const [src, setSrc] = useState(finalHtml);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    setBoxW(el.clientWidth);
    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver((entries) => {
        const w = entries[0].contentRect.width;
        setBoxW((prev) => (Math.abs(prev - w) > 0.5 ? w : prev));
      });
      ro.observe(el);
    }
    return () => ro && ro.disconnect();
  }, []);

  useEffect(() => {
    if (!debounce) {
      setSrc(finalHtml);
      return;
    }
    const t = setTimeout(() => setSrc(finalHtml), debounce);
    return () => clearTimeout(t);
  }, [finalHtml, debounce]);

  const scale = boxW ? Math.min(1, boxW / width) : 0;
  const outerStyle = scale ? { height: Math.round(height * scale) } : { aspectRatio: `${width} / ${height}` };

  return (
    <div ref={outerRef} className="hero-frame" style={outerStyle}>
      <div
        className="hero-frame-inner"
        style={{
          width,
          height,
          transform: `scale(${scale || 1})`,
          visibility: scale ? 'visible' : 'hidden',
        }}
      >
        <iframe title={title} srcDoc={src} sandbox="allow-same-origin allow-scripts" loading={lazy ? 'lazy' : 'eager'} tabIndex={-1} />
      </div>
    </div>
  );
}
