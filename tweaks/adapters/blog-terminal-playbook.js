/* how this page's tokens line up with the shared tweak palettes */
window.TWEAK_PAGE = {
  key: 'blog-terminal-playbook',
  modes: ['light', 'dark'], /* the page ships its own palette for both */
  /* no data-theme yet means the page is following the system, like every blog template */
  getMode: () => { const t = document.documentElement.getAttribute('data-theme'); return t === 'dark' || t === 'light' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; },
  /* the scheme is shared by the blog templates (artikit-blog-theme); until someone picks one, the page keeps following the system. The [T] key and the dock are one switch */
  setMode: m => { const r = document.documentElement; if (!r.hasAttribute('data-theme') && m === window.TWEAK_PAGE.getMode()) return; r.setAttribute('data-theme', m); try { localStorage.setItem('artikit-blog-theme', m); } catch (e) {} },
  /* the sans tokens read --tw-sans first; the mono one (headings, labels, figures) is the page's own. rem sizes follow --tw-fs through the root font size */
  sans: '--tw-sans', mono: '--font-outlier',
  scale: {
    d: ['--space-3xs', '--space-2xs', '--space-xs', '--space-sm', '--space-md', '--space-lg', '--space-xl', '--space-2xl', '--space-3xl', '--space-4xl', '--space-para', '--space-sec', '--space-sub', '--space-box', '--space-hero', '--gutter'],
  }, /* no radii: the boxes are square hairlines by design, so corners leaves them alone */
  chrome: { bg: 'var(--color-paper-2)', fg: 'var(--color-ink)', dim: 'var(--color-muted)', line: 'var(--color-rule)', hover: 'color-mix(in oklab, var(--color-ink) 7%, transparent)', accent: 'var(--color-accent-text)' },
  accentOwn: { light: '#c45e39', dark: '#d47452' },
  /* the page's own colours in palette order (app surf raised inset hover line line2 text text2 dim green red yellow blue magenta warn); used for glass */
  own: {
    light: 'faf9f5 f1efe8 f1efe8 f1efe8 e8e6df dedcd5 c9c7bf 141412 4d4c46 6a6961 3d8b3d c53a3a a37414 3565c0 ad3d8d c45e39',
    dark: '131311 1c1c19 1c1c19 1c1c19 262622 2f2e2a 3d3c37 f3f2ed c3c1ba 9a9890 78d670 e0616d e3c078 6f9ef1 ec6bb4 d47452',
  },
  map: (p, mix) => ({
    '--color-paper': p.app, '--color-paper-2': p.surf,
    '--color-ink': p.text, '--color-ink-2': p.text2, '--color-muted': mix(p.text2, 70, p.dim), '--color-faint': p.dim, '--color-rule': p.line,
  }),
  /* the accent fills the pixel tile and marks the figures' values, links and the focus ring */
  accent: (c, mix, mode, p) => ({ '--color-accent': c, '--color-accent-text': c, '--color-focus': c, '--color-accent-ink': p ? p.solid : null }),
  /* full width: the nav, the rail and the text move out to the window's edges; the text keeps its measure */
  gutter: { own: 'boxed', css: 'html[data-tw-gutter="full-width"]{--container:none}' },
  glass: '.nav', /* the sticky key bar */
};
