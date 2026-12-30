/* how this page's tokens line up with the shared tweak palettes.
   The bezel (--seam, --key-face, the empty and counted marks, the digits) is built from the palette too; the light on a lip and the
   shade in a well are plain light and shade, and follow the mode by themselves. */
window.TWEAK_PAGE = {
  key: 'gimorra-console-keycap',
  modes: ['dark', 'light'], /* the page ships both, through light-dark() tokens */
  /* no data-theme yet means the page is following the system, and it keeps following until a mode is picked */
  getMode: () => { const t = document.documentElement.getAttribute('data-theme'); return t === 'dark' || t === 'light' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; },
  setMode: m => { const r = document.documentElement; if (!r.hasAttribute('data-theme') && m === window.TWEAK_PAGE.getMode()) return; r.setAttribute('data-theme', m); try { localStorage.setItem('gk-theme', m); } catch (e) {} },
  spacer: false, /* the page leaves room for the dock itself, in the sidebar and in the view */
  sans: '--sans', mono: '--mono', scale: { r: ['--r-panel', '--r-well', '--r-ctl'] },
  chrome: { bg: 'var(--bg-raised)', fg: 'var(--text-1)', dim: 'var(--text-dim)', line: 'var(--border-2)', hover: 'var(--bg-hover)', accent: 'var(--accent-fg)' },
  accentOwn: { light: '#366e32', dark: '#78d670' },
  /* the page's own colours in palette order (app surf raised inset hover line line2 text text2 dim green red yellow blue magenta warn); used for glass */
  own: {
    dark: '101011 131314 1a1a1b 0a0a0b 1d1d1e 222223 3d3d3a f5f5f3 b5b5b2 92928e 78d670 f0524a f5c542 60a5fa ec6bb4 fb923c',
    light: 'ebeae6 efeeea fbfaf8 dfded9 e4e3de cbcac3 b9b8b1 1b1b19 50504c 5b5b56 2c7a29 c8302c a16207 2563c9 ad3d8d c2560f',
  },
  map: (p, mix) => { const ink = mix(p.text, 78, p.mode === 'light' ? '#10140f' : '#ffffff'); return { /* some palettes keep their text soft: a step darker or lighter reads in the wells too */
    '--bg-app': p.app, '--bg-card': p.surf, '--bg-raised': p.glass ? mix(p.solid, 94, p.text) : p.raised, '--bg-inset': p.inset, '--bg-hover': p.hover,
    '--border-1': p.line, '--border-2': p.line2, '--text-1': ink, '--text-2': mix(p.text2, 36, ink), '--text-dim': mix(p.text2, 50, ink), '--red-ink': mix(p.red, 55, ink), '--green-ink': p.mode === 'light' ? mix(p.green, 32, ink) : p.green, /* labels sit in wells as well as on cards, so both greys stay near the body colour */
    '--green': p.green, '--red': p.red, '--yellow': p.yellow, '--blue': p.blue, '--orange': p.warn, '--cyan': mix(p.blue, 50, p.green),
    '--seam': p.line2, '--key-face': `linear-gradient(${mix(p.solid, 90, p.mode === 'light' ? '#fff' : p.text)}, ${p.mode === 'light' ? mix(p.solid, 98, p.text) : mix(p.solid, 95, p.text)})`,
    '--mark-off': mix(p.text, 18, p.solid), '--mark-on': mix(p.text, 58, p.solid),
    '--digit': ink, '--digit-hot': p.primary,
  }; },
  /* the logo is green like the page's marks: it takes the theme's green through --mark, which follows --green by itself.
     The accent drives the plus key, the pressed marks, the lit wires and the focus ring, through --accent-fg, -fill and -soft. The label on it is dark or light, whichever reads */
  accent: (c, mix, mode) => {
    const lin = c.slice(1).match(/../g).map(h => { const v = parseInt(h, 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }), y = .2126 * lin[0] + .7152 * lin[1] + .0722 * lin[2];
    return { '--accent': c, '--on-accent': y > (mode === 'light' ? .24 : .18) ? '#10140f' : '#ffffff' };
  },
  gutter: { own: 'full-width', css: 'html[data-tw-gutter="boxed"] .app{max-width:1240px;margin-inline:auto;box-shadow:0 0 0 1px var(--seam)}' },
  glass: '.tip, .toast, dialog', /* only boxes that float over other content */
};
