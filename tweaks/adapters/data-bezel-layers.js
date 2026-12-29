/* how this page's tokens line up with the shared tweak palettes */
window.TWEAK_PAGE = {
  key: 'data-bezel-layers',
  modes: ['light', 'dark'], /* the page ships both, through light-dark() tokens, light first */
  /* the page is light until someone picks dark; it does not follow the system */
  getMode: () => document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
  /* the three Bezel pages share one stored scheme */
  setMode: m => { document.documentElement.setAttribute('data-theme', m); try { localStorage.setItem('bezel-theme', m); } catch (e) {} },
  sans: '--sans', mono: '--mono', scale: { r: ['--r-panel', '--r-ctl', '--r-tag', '--r-mark'] },
  chrome: { bg: 'var(--bg-raised)', fg: 'var(--text-1)', dim: 'var(--text-dim)', line: 'var(--border-2)', hover: 'var(--bg-hover)', accent: 'var(--accent-fg)' },
  accentOwn: { light: '#2c7a29', dark: '#78d670' },
  /* the page's own colours in palette order (app surf raised inset hover line line2 text text2 dim green red yellow blue magenta warn); used for glass */
  own: {
    light: 'ebeae6 efeeea fbfaf8 dfded9 e4e3de cbcac3 b9b8b1 1b1b19 50504c 5f5f5a 2c7a29 c8302c 8a6207 2563c9 ad3d8d d9822b',
    dark: '101011 131314 1a1a1b 0a0a0b 202021 262627 3d3d3a f5f5f3 b5b5b2 94948f 78d670 f0524a f5c542 60a5fa c98da4 d68a30',
  },
  map: (p, mix) => ({
    '--bg-app': p.app, '--bg-terminal': p.surf, '--bg-raised': p.raised, '--bg-inset': p.inset, '--bg-hover': p.hover,
    '--border-1': p.line, '--border-2': p.line2, '--text-1': p.text, '--text-2': p.text2, '--text-dim': mix(p.text2, 72, p.dim), /* the page's dim is label text, so it sits nearer the body colour than a palette's faintest step */
    /* the bezel follows the theme: the seam a card is cut out by, and the lit and shaded ends of a key */
    '--seam': p.mode === 'light' ? p.line2 : mix(p.solid, 34, '#000'), '--key-hi': p.raised, '--key-lo': p.mode === 'light' ? mix(p.solid, 60, p.raised) : p.hover,
    /* the semantic hues follow the theme; the severity and verdict colours (--s-*, --v-*) keep the values that were checked as sets */
    '--green': p.green, '--red': p.red, '--yellow': p.yellow, '--blue': p.blue,
  }),
  /* in light the accent is a dark step already, so a fill carries light type; in dark it is a bright one and carries ink */
  accent: (c, mix, mode) => mode === 'light'
    ? { '--accent': c, '--accent-fg': mix(c, 80, '#101010'), '--accent-fill': mix(c, 86, '#101010'), '--on-accent': '#fbfaf8' }
    : { '--accent': c, '--on-accent': '#0f1f0d' },
  /* full width: the sheet runs to the window's edges and the panes grow with it */
  gutter: { own: 'boxed', css: 'html[data-tw-gutter="full-width"] .wrap{max-width:none}' },
  glass: '.tip, .rt-menu', /* only boxes that float over other content */
};
