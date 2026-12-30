/* how this page's tokens line up with the shared tweak palettes.
   Keycap draws its seams, lips and key faces from a few tokens; a theme gives each of them the nearest colour it has. */
window.TWEAK_PAGE = {
  key: 'keycap-coverage',
  modes: ['light', 'dark'], /* the page ships both, through light-dark() tokens */
  /* no data-theme yet means the page is following the system */
  getMode: () => { const t = document.documentElement.getAttribute('data-theme'); return t === 'dark' || t === 'light' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; },
  setMode: m => { const r = document.documentElement; if (!r.hasAttribute('data-theme') && m === window.TWEAK_PAGE.getMode()) return; r.setAttribute('data-theme', m); try { localStorage.setItem('gk-theme', m); } catch (e) {} },
  sans: '--sans', mono: '--mono', scale: { r: ['--r-panel', '--r-well', '--r-ctl'] },
  chrome: { bg: 'var(--bg-raised)', fg: 'var(--text-1)', dim: 'var(--text-dim)', line: 'var(--border-2)', hover: 'var(--bg-hover)', accent: 'var(--accent-fg)' },
  accentOwn: { light: '#366e32', dark: '#78d670' },
  /* the page's own colours in palette order (app surf raised inset hover line line2 text text2 dim green red yellow blue magenta warn); used for glass */
  own: {
    light: 'ebeae6 efeeea fbfaf8 dfded9 e4e3de cbcac3 b9b8b1 1b1b19 50504c 5b5b56 2c7a29 c8302c a16207 2563c9 ad3d8d c2560f',
    dark: '101011 131314 1a1a1b 0a0a0b 1d1d1e 222223 3d3d3a f5f5f3 b5b5b2 92928e 78d670 f0524a f5c542 60a5fa ec6bb4 fb923c',
  },
  map: (p, mix) => {
    const light = p.mode === 'light', key = p.glass ? p.solid : p.raised; /* a key stays solid on glass, so its face never shows what is behind it */
    /* labels sit on wells and tinted keys, so they stay near the body colour, and the text is taken a step further from the ground */
    const ink = light ? mix(p.text, 72, '#0f0f0e') : mix(p.text, 74, '#fafaf7');
    return {
      '--bg-app': p.app, '--bg-card': p.surf, '--bg-raised': key, '--bg-inset': p.inset, '--bg-hover': p.hover,
      '--border-1': p.line, '--border-2': p.line2, '--text-1': ink, '--text-2': mix(ink, light ? 60 : 30, p.text2), '--text-dim': mix(p.text2, light ? 50 : 70, ink),
      '--green': p.green, '--red': p.red, '--yellow': p.yellow, /* the logo follows --green by itself */
      /* the bezel: the seam is the theme's stronger rule, the light on a lip is its text colour in dark and its surface in light */
      '--seam': p.line2, '--lip': light ? mix(key, 90) : mix(p.text, 9), '--glint': light ? mix(key, 50) : mix(p.text, 3),
      '--key-face': `linear-gradient(${light ? key : mix(p.text, 7, key)}, ${light ? mix(p.text, 5, key) : key})`,
      '--mark-off': mix(p.text2, 30, p.solid), '--mark-on': mix(p.text2, 78, p.solid),
      '--digit': p.text, '--digit-hot': p.primary,
    };
  },
  /* the accent is the pressed slab, the coverage lines and the focus ring, through --accent-fg, -fill and -soft */
  accent: (c, mix, mode, p, tokens) => ({ '--accent': c, ...(tokens ? { '--digit-hot': c } : null) }),
  gutter: { own: 'boxed', css: 'html[data-tw-gutter="full-width"] .page{grid-template-columns:minmax(0,1fr) 184px}@media(max-width:1199px){html[data-tw-gutter="full-width"] .page{grid-template-columns:minmax(0,1fr)}}' },
  glass: '.tip, .rt-menu, .nv.open .nv-l', /* only boxes that float over other content */
};
