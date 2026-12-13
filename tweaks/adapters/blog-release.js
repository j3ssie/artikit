/* how this page's tokens line up with the shared tweak palettes */
window.TWEAK_PAGE = {
  key: 'blog-release',
  modes: ['light', 'dark'], /* the page ships its own palette for both */
  /* no data-theme yet means the page is following the system, like every blog template */
  getMode: () => { const t = document.documentElement.getAttribute('data-theme'); return t === 'dark' || t === 'light' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; },
  /* the scheme is shared by the blog templates (artikit-blog-theme); until someone picks one, the page keeps following the system */
  setMode: m => { const r = document.documentElement; if (!r.hasAttribute('data-theme') && m === window.TWEAK_PAGE.getMode()) return; r.setAttribute('data-theme', m); try { localStorage.setItem('artikit-blog-theme', m); } catch (e) {} },
  /* the sans tokens read --tw-sans first; the mono one is the page's own. rem sizes follow --tw-fs through the root font size */
  sans: '--tw-sans', mono: '--font-outlier',
  scale: {
    d: ['--space-3xs', '--space-2xs', '--space-xs', '--space-sm', '--space-md', '--space-lg', '--space-xl', '--space-2xl', '--space-3xl', '--space-4xl', '--space-para', '--space-head', '--space-subhead', '--space-figure', '--gutter'],
    r: ['--radius-box', '--radius-chip', '--radius-pill'],
  },
  chrome: { bg: 'var(--color-paper-2)', fg: 'var(--color-ink)', dim: 'var(--color-muted)', line: 'var(--color-rule)', hover: 'var(--color-paper-3)', accent: 'var(--color-accent)' },
  accentOwn: { light: '#0064d2', dark: '#59a9ff' },
  /* the page's own colours in palette order (app surf raised inset hover line line2 text text2 dim green red yellow blue magenta warn); used for glass */
  own: {
    light: 'fafafa fefefe fefefe f1f1f1 f1f1f1 e4e4e4 a8a8a8 171717 4d4d4d 666666 188038 c5221f a86a00 0064d2 b8207e c26401',
    dark: '0a0a0a 141414 141414 1d1d1d 1d1d1d 2c2c2c 5e5e5e ededed a8a8a8 8f8f8f 78d670 e0616d e3c078 59a9ff ec6bb4 e2953f',
  },
  map: (p, mix) => ({
    '--color-paper': p.app, '--color-paper-2': p.surf, '--color-paper-3': p.hover,
    '--color-ink': p.text, '--color-ink-2': p.text2, '--color-muted': mix(p.text2, 70, p.dim),
    '--color-mark': mix(p.text2, 40, p.dim), '--color-rule': p.line,
  }),
  /* the accent is the link hover, the selection and the focus ring; the one button stays ink */
  accent: c => ({ '--color-accent': c, '--color-focus': c }),
  /* full width: the bar, the rail and the footer go to the window's edges and the wide blocks grow; the text column keeps its measure */
  gutter: { own: 'boxed', css: 'html[data-tw-gutter="full-width"]{--container:none;--measure-wide:min(64rem,100%)}@media (min-width:82.5rem){html[data-tw-gutter="full-width"]{--measure-wide:min(64rem,calc(100% - 2 * var(--rail) - 2 * var(--space-xl)))}}' },
};
