/* how this page's tokens line up with the shared tweak palettes */
window.TWEAK_PAGE = {
  key: 'blog-research-note',
  modes: ['light', 'dark'], /* the page ships its own palette for both */
  /* no data-theme yet means the page is following the system, like every blog template */
  getMode: () => { const t = document.documentElement.getAttribute('data-theme'); return t === 'dark' || t === 'light' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; },
  /* the scheme is shared by the blog templates (artikit-blog-theme); until someone picks one, the page keeps following the system */
  setMode: m => { const r = document.documentElement; if (!r.hasAttribute('data-theme') && m === window.TWEAK_PAGE.getMode()) return; r.setAttribute('data-theme', m); try { localStorage.setItem('artikit-blog-theme', m); } catch (e) {} },
  /* the title and the serif prose both read --tw-sans first, so a picked font sets the whole text; the mono one is the page's own. rem sizes follow --tw-fs through the root font size */
  sans: '--tw-sans', mono: '--font-outlier',
  scale: {
    d: ['--space-3xs', '--space-2xs', '--space-xs', '--space-sm', '--space-md', '--space-lg', '--space-xl', '--space-2xl', '--space-3xl', '--space-4xl', '--space-para', '--space-head', '--space-figure', '--gutter'],
    r: ['--radius-plate', '--radius-panel', '--radius-chip', '--radius-pill'],
  },
  chrome: { bg: 'var(--color-paper-2)', fg: 'var(--color-ink)', dim: 'var(--color-muted)', line: 'var(--color-rule)', hover: 'var(--color-paper-3)', accent: 'var(--color-accent)' },
  accentOwn: { light: '#b95330', dark: '#e68c6e' },
  /* the page's own colours in palette order (app surf raised inset hover line line2 text text2 dim green red yellow blue magenta warn); used for glass */
  own: {
    light: 'faf9f5 f2f0e8 f2f0e8 e8e6dc e8e6dc d9d7cb c9c6b8 141412 3d3d3a 5e5d59 1aaf7a c53a3a a37414 2978d6 e596aa eb6834',
    dark: '181715 21201e 21201e 2b2a27 2b2a27 3b3a36 4a4944 f5f4ee d0cec5 a3a199 1a9e70 e0616d e3c078 3987e5 d48499 d95926',
  },
  /* the figures repaint through their classes: series 1 to 3 take the theme's orange, blue and green, the picture plate its blue, green and magenta */
  map: (p, mix) => ({
    '--color-paper': p.app, '--color-paper-2': p.surf, '--color-paper-3': p.hover,
    '--color-ink': p.text, '--color-ink-2': p.text2, '--color-muted': mix(p.text2, 70, p.dim), '--color-rule': p.line,
    '--color-series-1': p.warn, '--color-series-2': p.blue, '--color-series-3': p.green,
    '--color-field': mix(p.blue, 62, p.solid), '--color-field-2': mix(p.green, 70, p.solid), '--color-field-3': mix(p.magenta, 62, p.solid),
    '--color-field-ink': p.mode === 'light' ? p.text : p.solid,
  }),
  /* the accent marks links, footnote numbers, the selection and the focus ring */
  accent: c => ({ '--color-accent': c, '--color-focus': c }),
  /* full width: the bar, the rail and the footer go to the window's edges and the wide figures grow; the text column keeps its measure */
  gutter: { own: 'boxed', css: 'html[data-tw-gutter="full-width"]{--container:none;--measure-wide:min(68rem,100%)}@media (min-width:72rem){html[data-tw-gutter="full-width"]{--measure-wide:min(68rem,calc(100% - 2 * var(--rail) - 2 * var(--space-xl)))}}' },
  glass: '.tip', /* the chart readout floats over the figures */
};
