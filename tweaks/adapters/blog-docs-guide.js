/* how this page's tokens line up with the shared tweak palettes */
window.TWEAK_PAGE = {
  key: 'blog-docs-guide',
  modes: ['light', 'dark'], /* the page ships its own palette for both */
  /* no data-theme yet means the page is following the system, like the other blog templates */
  getMode: () => { const t = document.documentElement.getAttribute('data-theme'); return t === 'dark' || t === 'light' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; },
  /* the scheme is shared by every blog template; a page still following the system is left following it */
  setMode: m => {
    const root = document.documentElement;
    if (!root.hasAttribute('data-theme') && m === window.TWEAK_PAGE.getMode()) return;
    root.setAttribute('data-theme', m); try { localStorage.setItem('artikit-blog-theme', m); } catch (e) {}
  },
  /* every sans stack reads var(--tw-sans, own stack); a mono pick replaces --font-mono and --tw-sans, so the whole page goes mono */
  sans: '--tw-sans', mono: '--font-mono',
  scale: { d: ['--sp-1', '--sp-2', '--sp-3', '--sp-4', '--sp-5', '--sp-6', '--sp-7', '--sp-8', '--edge'], r: ['--r-chip', '--r-box'] },
  chrome: { bg: 'var(--pop)', fg: 'var(--ink)', dim: 'var(--muted)', line: 'var(--rule-2)', hover: 'var(--chip)', accent: 'var(--accent)' },
  accentOwn: { light: '#161616', dark: '#ececec' }, /* the page's own marks are ink: the [-] box, the contents bar, the current tab */
  /* the page's own colours in palette order (app surf raised inset hover line line2 text text2 dim green red yellow blue magenta warn); used for glass */
  own: {
    light: 'fbfbfb ffffff ffffff f3f3f3 ececec e2e2e2 d2d2d2 161616 5c5c5c 9e9e9e 2f8a3a c4321c a07400 2f6fe4 a6407a c2620e',
    dark: '0f0f0f 151515 1a1a1a 1d1d1d 242424 262626 343434 ececec a3a3a3 5e5e5e 6fcf6a f0694f d6ae3c 6f9ef1 d39aad f0894a',
  },
  map: (p, mix) => ({
    '--paper': p.app, '--paper-2': p.surf, '--chip': p.inset, '--hover': p.hover,
    '--rule': p.line, '--rule-2': p.line2,
    '--ink': p.text, '--ink-2': p.text2, '--muted': mix(p.text2, 72, p.dim), '--faint': p.dim,
    '--bar': p.glass ? mix(p.solid, 58) : p.app, '--pop': p.glass ? mix(p.solid, 84) : p.surf,
    '--tip': p.green, '--warn': p.warn,
  }),
  /* the accent marks the current page's [-], the contents bar, the current tab, focus and selection; links and buttons stay ink */
  accent: (c, mix) => ({ '--accent': c, '--focus': c, '--accent-wash': mix(c, 22) }),
  /* boxed is the page's own 1440px frame; full width lets the frame and the article column run to the window, the prose keeps its measure */
  gutter: { own: 'boxed', css: 'html[data-tw-gutter="full-width"] :is(.top-in,.shell){max-width:none}html[data-tw-gutter="full-width"] .post{max-width:none}' },
  glass: '.top, .side.open, .search-dlg', /* boxes that float over other content */
};
