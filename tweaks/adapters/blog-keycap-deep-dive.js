/* how this page's tokens line up with the shared tweak palettes */
window.TWEAK_PAGE = {
  key: 'blog-keycap-deep-dive',
  modes: ['light', 'dark'], /* the page ships both, through light-dark() tokens */
  /* no data-theme yet means the page is following the system, like every blog template */
  getMode: () => { const t = document.documentElement.getAttribute('data-theme'); return t === 'dark' || t === 'light' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; },
  /* the scheme is shared by the blog templates (artikit-blog-theme); until someone picks one, the page keeps following the system */
  setMode: m => { const r = document.documentElement; if (!r.hasAttribute('data-theme') && m === window.TWEAK_PAGE.getMode()) return; r.setAttribute('data-theme', m); try { localStorage.setItem('artikit-blog-theme', m); } catch (e) {} },
  sans: '--sans', mono: '--mono', scale: { r: ['--r-panel', '--r-well', '--r-ctl'] },
  chrome: { bg: 'var(--bg-raised)', fg: 'var(--text-1)', dim: 'var(--text-dim)', line: 'var(--border-2)', hover: 'var(--bg-hover)', accent: 'var(--accent-fg)' },
  accentOwn: { light: '#3d8038', dark: '#78d670' },
  /* the page's own colours in palette order (app surf raised inset hover line line2 text text2 dim green red yellow blue magenta warn); used for glass */
  own: {
    light: 'ebeae6 efeeea fbfaf8 dfded9 e4e3de cbcac3 b9b8b1 1b1b19 50504c 5b5b56 2c7a29 c8302c a16207 2563c9 ad3d8d c2560f',
    dark: '101011 131314 1a1a1b 0a0a0b 1d1d1e 222223 3d3d3a f5f5f3 b5b5b2 92928e 78d670 f0524a f5c542 60a5fa ec6bb4 fb923c',
  },
  /* the bezel is made from the palette: the seam is its stronger line and a key is its raised surface, lit from above. The lip, the glint and the drop are light and shade, so they follow the mode alone */
  map: (p, mix) => {
    const light = p.mode === 'light', ink = mix(p.text, 64, light ? '#0c0c0b' : '#fbfaf8'); /* the text is a step firmer than the palette's, because the captions sit in tinted wells */
    return {
      '--bg-app': p.app, '--bg-card': p.surf, '--bg-raised': p.glass ? p.solid : p.raised, '--bg-inset': p.inset, '--bg-hover': p.hover,
      '--border-1': p.line, '--border-2': p.line2, '--seam': p.line2, '--text-1': ink, '--text-2': mix(p.text2, 60, ink), '--text-dim': mix(p.text2, 64, ink),
      '--key-face': light ? `linear-gradient(${p.raised},${mix(p.raised, 60, p.solid)})` : `linear-gradient(${mix(p.text, 13, p.solid)},${mix(p.text, 8, p.solid)})`,
      '--green': p.green, '--mark': p.green, '--red': p.red, '--yellow': p.yellow, '--orange': p.warn, '--blue': p.blue,
      '--mark-off': mix(p.text, 18, p.solid), '--mark-on': mix(p.text, 55, p.solid), '--digit': p.text, '--digit-hot': p.green,
    };
  },
  /* the accent is the picked option, the band, the wires, the links and the ring. Text on the band is ink or paper, whichever reads better on that hue */
  accent: (c, mix, mode) => {
    const lum = c.match(/[0-9a-f]{2}/gi).map(h => parseInt(h, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
    return { '--accent': c, '--accent-fg': mode === 'light' ? mix(c, 62, 'var(--text-1)') : mix(c, 88, 'var(--text-1)'), '--accent-fill': c, '--on-accent': lum > .19 ? '#080a07' : '#fbfaf8' };
  },
  /* full width: the page and its wide figures grow to the contents list, which moves to the window's edge; the text column keeps its measure */
  gutter: { own: 'boxed', css: 'html[data-tw-gutter="full-width"]{--pw:100vw}@media(min-width:1300px){html[data-tw-gutter="full-width"]{--pw:calc(100vw - 2*(var(--rail) + 56px))}}' },
  glass: '.callout, .tip, .toc', /* the boxes that float over the page */
};
