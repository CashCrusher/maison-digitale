// Décors vectoriels (fonds « en design ») et maquettes produit (fonds « image de produit »).
// Le HTML de décor est posé dans .bg-decor, derrière le contenu du hero (z-index 0).
// Toutes les couleurs viennent des variables CSS du hero (--bg, --surface, --ink, --line, --accent).

export const DECOR_CSS = `
  .bg-decor { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
  .bg-decor svg { position: absolute; display: block; overflow: visible; }
  .bg-decor .d-br { right: -4%; bottom: -6%; width: min(56%, 640px); height: auto; }
  .bg-decor .d-bl { left: -6%; bottom: -8%; width: min(50%, 560px); height: auto; }
  .bg-decor .d-tr { right: -4%; top: -4%; width: min(44%, 480px); height: auto; }
  .bg-decor .d-tl { left: -4%; top: -6%; width: min(44%, 480px); height: auto; }
  .bg-decor .d-b { left: 50%; bottom: -2%; width: min(94%, 980px); height: auto; transform: translateX(-50%); }
  .bg-decor .d-full { inset: 0; width: 100%; height: 100%; }

  /* ————— Maquettes produit ————— */
  .bg-decor .p { position: absolute; box-sizing: border-box; font-family: var(--body); color: var(--ink); line-height: 1.2; }
  .bg-decor .p * { box-sizing: border-box; }
  .bg-decor .p-br { right: 3%; bottom: 6%; }
  .bg-decor .p-tr { right: 4%; top: 9%; }
  .bg-decor .p-bl { left: 3%; bottom: 7%; }
  .bg-decor .p-b { left: 50%; bottom: 5%; transform: translateX(-50%); }
  .bg-decor .p-r { right: 2%; top: 50%; transform: translateY(-50%); }

  .bg-decor .p-frame { width: min(440px, 40vw); border-radius: 16px; overflow: hidden; background: var(--surface); border: 1px solid var(--line); box-shadow: 0 30px 60px -30px rgba(0,0,0,.45); opacity: .82; }
  .bg-decor .p-bar { display: flex; align-items: center; gap: 6px; padding: 10px 14px; border-bottom: 1px solid var(--line); }
  .bg-decor .p-bar i { width: 9px; height: 9px; border-radius: 50%; background: var(--line); display: block; }
  .bg-decor .p-bar em { margin-left: 8px; font-style: normal; font-size: 11px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .bg-decor .p-frame .p-body { display: grid; grid-template-columns: 28% 1fr; min-height: 190px; }
  .bg-decor .p-side { display: flex; flex-direction: column; gap: 7px; padding: 14px 12px; border-right: 1px solid var(--line); }
  .bg-decor .p-side i { display: block; height: 8px; border-radius: 99px; background: var(--line); }
  .bg-decor .p-side i:first-child { background: var(--accent); width: 72%; }
  .bg-decor .p-side i:nth-child(2) { width: 88%; }
  .bg-decor .p-side i:nth-child(3) { width: 60%; }
  .bg-decor .p-side i:nth-child(4) { width: 76%; }
  .bg-decor .p-main { display: flex; flex-direction: column; gap: 12px; padding: 16px 18px; }
  .bg-decor .p-kpi { display: flex; align-items: baseline; gap: 8px; }
  .bg-decor .p-kpi b { font-family: var(--heading); font-weight: var(--h-weight); font-size: 26px; letter-spacing: -.02em; }
  .bg-decor .p-kpi span { font-size: 11px; color: var(--muted); }
  .bg-decor .p-bars { display: flex; align-items: flex-end; gap: 7px; height: 74px; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--line); }
  .bg-decor .p-bars i { flex: 1; display: block; border-radius: 4px 4px 2px 2px; background: var(--line); }
  .bg-decor .p-bars i.hi { background: var(--accent); }
  .bg-decor .p-rows { display: flex; flex-direction: column; gap: 8px; }
  .bg-decor .p-rows i { display: block; height: 7px; border-radius: 99px; background: var(--line); }
  .bg-decor .p-rows i:nth-child(1) { width: 86%; }
  .bg-decor .p-rows i:nth-child(2) { width: 64%; }
  .bg-decor .p-rows i:nth-child(3) { width: 74%; }

  .bg-decor .p-card { width: 230px; padding: 18px 20px; border-radius: 18px; background: var(--surface); border: 1px solid var(--line); box-shadow: 0 34px 60px -32px rgba(0,0,0,.5); opacity: .9; }
  .bg-decor .p-card small { display: block; margin-bottom: 6px; font-size: 11px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
  .bg-decor .p-card b { display: block; font-family: var(--heading); font-weight: var(--h-weight); font-size: 34px; line-height: 1; letter-spacing: -.03em; }
  .bg-decor .p-card .p-spark { display: flex; align-items: flex-end; gap: 4px; height: 34px; margin-top: 12px; }
  .bg-decor .p-card .p-spark i { flex: 1; display: block; border-radius: 3px; background: var(--line); }
  .bg-decor .p-card .p-spark i.hi { background: var(--accent); }
  .bg-decor .p-card .p-tag { display: inline-block; margin-top: 12px; padding: 4px 10px; border-radius: 99px; border: 1px solid var(--line); font-size: 11px; font-weight: 600; color: var(--muted); }

  .bg-decor .p-glass { width: 300px; padding: 22px; border-radius: 22px; background: linear-gradient(135deg, rgba(255,255,255,.20), rgba(255,255,255,.05)); border: 1px solid rgba(255,255,255,.22); box-shadow: 0 30px 60px -30px rgba(0,0,0,.5); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); opacity: .82; }
  .bg-decor[data-tone="clair"] .p-glass { background: linear-gradient(135deg, rgba(255,255,255,.9), rgba(255,255,255,.4)); border-color: rgba(20,24,40,.10); }
  .bg-decor .p-glass .p-dots { display: flex; gap: 6px; margin-bottom: 14px; }
  .bg-decor .p-glass .p-dots i { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); opacity: .8; display: block; }
  .bg-decor .p-glass .p-dots i:nth-child(2) { opacity: .5; }
  .bg-decor .p-glass .p-dots i:nth-child(3) { opacity: .3; }
  .bg-decor .p-glass b { display: block; margin-bottom: 12px; font-family: var(--heading); font-weight: var(--h-weight); font-size: 19px; letter-spacing: -.01em; }
  .bg-decor .p-glass i.p-line { display: block; height: 8px; margin-bottom: 9px; border-radius: 99px; background: var(--line); }
  .bg-decor .p-glass i.p-line:nth-of-type(2) { width: 78%; }
  .bg-decor .p-glass i.p-line:nth-of-type(3) { width: 56%; }
  .bg-decor .p-glass .p-cta { display: inline-block; margin-top: 8px; padding: 9px 16px; border-radius: 10px; background: var(--accent); color: var(--accent-ink); font-size: 12px; font-weight: 600; }

  .bg-decor .p-phone { width: 186px; height: 366px; padding: 12px 12px 16px; border-radius: 34px; background: #12151b; border: 1px solid rgba(255,255,255,.12); box-shadow: 0 34px 60px -30px rgba(0,0,0,.6); opacity: .92; }
  .bg-decor .p-phone .p-notch { width: 64px; height: 16px; margin: 0 auto 14px; border-radius: 99px; background: #05070a; }
  .bg-decor .p-phone .p-screen { height: 100%; border-radius: 22px; background: var(--bg); padding: 14px; overflow: hidden; }
  .bg-decor .p-phone .p-screen small { display: block; font-size: 10px; color: var(--muted); margin-bottom: 4px; }
  .bg-decor .p-phone .p-screen b { display: block; font-family: var(--heading); font-weight: var(--h-weight); font-size: 24px; letter-spacing: -.02em; margin-bottom: 12px; }
  .bg-decor .p-phone .p-tile { height: 64px; margin-bottom: 10px; border-radius: 12px; background: var(--surface); border: 1px solid var(--line); }
  .bg-decor .p-phone .p-tile.hi { background: var(--accent); border-color: transparent; height: 86px; }
  .bg-decor .p-phone .p-tile.short { width: 62%; }

  .bg-decor .p-collage { width: 320px; height: 250px; opacity: .85; }
  .bg-decor .p-collage .p-c { position: absolute; width: 190px; padding: 16px; border-radius: 16px; background: var(--surface); border: 1px solid var(--line); box-shadow: 0 24px 50px -26px rgba(0,0,0,.5); }
  .bg-decor .p-collage .p-c b { display: block; font-family: var(--heading); font-weight: var(--h-weight); font-size: 24px; letter-spacing: -.02em; margin: 6px 0; }
  .bg-decor .p-collage .p-c small { display: block; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); }
  .bg-decor .p-collage .p-c i { display: block; height: 7px; border-radius: 99px; background: var(--line); margin-top: 6px; }
  .bg-decor .p-collage .p-c i.short { width: 58%; }
  .bg-decor .p-collage .p-c1 { left: 0; top: 30px; transform: rotate(-5deg); }
  .bg-decor .p-collage .p-c2 { right: 0; top: 0; transform: rotate(4deg); }
  .bg-decor .p-collage .p-c3 { left: 64px; bottom: 0; transform: rotate(-1deg); background: var(--accent); color: var(--accent-ink); border-color: transparent; }
  .bg-decor .p-collage .p-c3 small, .bg-decor .p-collage .p-c3 i { color: currentColor; background: currentColor; opacity: .85; }
  .bg-decor .p-collage .p-c3 b { color: var(--accent-ink); }

  .bg-decor .p-code { width: min(420px, 38vw); border-radius: 14px; overflow: hidden; background: #0e1116; border: 1px solid rgba(255,255,255,.10); box-shadow: 0 30px 60px -30px rgba(0,0,0,.6); opacity: .78; }
  [data-tone="clair"] .bg-decor .p-code { background: #14171d; }
  .bg-decor .p-code .p-bar { border-bottom-color: rgba(255,255,255,.08); }
  .bg-decor .p-code .p-bar i { background: rgba(255,255,255,.18); }
  .bg-decor .p-code .p-bar em { color: rgba(255,255,255,.55); }
  .bg-decor .p-code .p-lines { display: flex; flex-direction: column; gap: 9px; padding: 16px 18px 20px; }
  .bg-decor .p-code .p-lines i { display: block; height: 8px; border-radius: 99px; background: rgba(255,255,255,.12); }
  .bg-decor .p-code .p-lines i:nth-child(1) { width: 42%; background: var(--accent); opacity: .8; }
  .bg-decor .p-code .p-lines i:nth-child(2) { width: 68%; }
  .bg-decor .p-code .p-lines i:nth-child(3) { width: 54%; margin-left: 16px; }
  .bg-decor .p-code .p-lines i:nth-child(4) { width: 74%; margin-left: 16px; }
  .bg-decor .p-code .p-lines i:nth-child(5) { width: 34%; }
  .bg-decor .p-code .p-lines i:nth-child(6) { width: 60%; }

  .bg-decor .p-receipt { width: 200px; padding: 18px 16px 22px; border-radius: 8px 8px 14px 14px; background: var(--surface); border: 1px solid var(--line); box-shadow: 0 26px 50px -28px rgba(0,0,0,.45); transform: rotate(-3deg); opacity: .82; }
  .bg-decor .p-receipt .p-rhead { height: 10px; width: 52%; margin: 0 auto 14px; border-radius: 99px; background: var(--ink); opacity: .8; }
  .bg-decor .p-receipt .p-rline { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 9px; }
  .bg-decor .p-receipt .p-rline i { display: block; height: 7px; border-radius: 99px; background: var(--line); flex: 1; }
  .bg-decor .p-receipt .p-rline i:last-child { flex: 0 0 34px; background: var(--ink); opacity: .35; }
  .bg-decor .p-receipt .p-rtotal { margin-top: 14px; padding-top: 12px; border-top: 1px dashed var(--line); display: flex; justify-content: space-between; align-items: baseline; }
  .bg-decor .p-receipt .p-rtotal b { font-family: var(--heading); font-weight: var(--h-weight); font-size: 22px; letter-spacing: -.02em; }
  .bg-decor .p-receipt .p-rtotal span { font-size: 10px; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); }

  .bg-decor .p-cal { width: min(380px, 36vw); padding: 18px; border-radius: 16px; background: var(--surface); border: 1px solid var(--line); box-shadow: 0 30px 60px -30px rgba(0,0,0,.45); opacity: .82; }
  .bg-decor .p-cal .p-cbar { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
  .bg-decor .p-cal .p-cbar b { font-size: 13px; font-weight: 600; }
  .bg-decor .p-cal .p-cbar span { font-size: 11px; color: var(--muted); }
  .bg-decor .p-cal .p-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; }
  .bg-decor .p-cal .p-grid i { display: block; aspect-ratio: 1; border-radius: 6px; background: var(--line); opacity: .55; }
  .bg-decor .p-cal .p-grid i.on { background: var(--accent); opacity: .9; }
  .bg-decor .p-cal .p-grid i.soft { background: var(--accent); opacity: .28; }

  @media (max-width: 860px) {
    .bg-decor .d-br, .bg-decor .d-bl, .bg-decor .d-tr, .bg-decor .d-tl { width: 72%; }
    .bg-decor .p-frame, .bg-decor .p-code, .bg-decor .p-cal { width: 74vw; right: -12%; bottom: -2%; opacity: .5; }
    .bg-decor .p-card { width: 190px; right: -10%; top: 4%; opacity: .55; }
    .bg-decor .p-glass { width: 230px; right: -14%; top: 6%; opacity: .5; }
    .bg-decor .p-phone { transform: scale(.8); transform-origin: right bottom; right: -8%; bottom: -4%; opacity: .55; }
    .bg-decor .p-collage { transform: scale(.8); transform-origin: right bottom; right: -8%; bottom: 0; opacity: .5; }
    .bg-decor .p-receipt { transform: rotate(-3deg) scale(.85); transform-origin: right bottom; right: -6%; bottom: 0; opacity: .5; }
  }
`;

export const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
