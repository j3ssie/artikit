/* how this page's tokens line up with the shared tweak palettes */
window.TWEAK_PAGE = {
  key: 'blog-panel-feature',
  modes: ['light', 'dark'], /* the page ships its own palette for both */
  /* no data-theme means the page follows the system, and the blogs share one stored scheme */
  getMode: () => { const t = document.documentElement.getAttribute('data-theme'); return t === 'dark' || t === 'light' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; },
  setMode: m => {
    const root = document.documentElement;
    if (!root.hasAttribute('data-theme') && m === window.TWEAK_PAGE.getMode()) return; /* still following the system: leave it so */
    root.setAttribute('data-theme', m); try { localStorage.setItem('artikit-blog-theme', m); } catch (e) {}
  },
  sans: '--tw-sans', mono: '--font-mono',
  scale: { d: ['--gap', '--pad', '--pad-s', '--space-2xs', '--space-xs', '--space-sm', '--space-md', '--space-lg', '--space-xl', '--space-2xl'], r: ['--r-tile', '--r-box', '--r-chip', '--r-pill'] },
  chrome: { bg: 'var(--menu)', fg: 'var(--ink)', dim: 'var(--ink-2)', line: 'var(--rule)', hover: 'var(--tile-2)', accent: 'var(--accent)' },
  accentOwn: { light: '#4b55d6', dark: '#8f9bff' },
  /* the page's own colours in palette order (app surf raised inset hover line line2 text text2 dim green red yellow blue magenta warn); used for glass.
     Light: app is the grey panel, surf the white ground. Dark: app is the ground, surf the panel */
  own: {
    light: 'f1f1ef ffffff ffffff ebebe8 e6e6e3 e0e0dc d0d0cc 181a17 646562 8d8e8a 2f8a4a c8402e a87a12 4b55d6 b0469a c8612a',
    dark: '0b0c0b 1a1b19 232422 121311 262724 2c2d2a 3a3b37 ecece9 9fa09b 6c6d69 6fcf8e f0735e e0b85a 8f9bff e08ad0 f09a5c',
  },
  map: (p, mix) => {
    const light = p.mode === 'light';
    /* the dark panels stay dark in a light theme: they are drawn from the theme's ink */
    const deep = light ? mix(p.text, 92, '#000') : p.inset, deepInk = light ? p.solid : p.text;
    const lift = c => light ? mix(c, 58, p.solid) : c; /* code colours sit on the dark panels in both modes */
    const g = (c, pct) => mix(c, pct, light ? p.solid : p.app);
    return {
      '--ground': p.glass ? mix(p.solid, light ? 60 : 70) : light ? p.solid : p.app,
      '--tile': light && !p.glass ? p.app : p.surf, '--tile-2': p.hover, '--menu': p.glass ? p.solid : p.raised,
      '--ink': p.text, '--ink-2': p.text2, '--ink-3': mix(p.text2, 55, p.dim), '--rule': p.line,
      '--deep': deep, '--deep-2': mix(deepInk, 7, deep), '--deep-ink': deepInk, '--deep-ink-2': mix(deepInk, 62, deep), '--deep-rule': mix(deepInk, 13, deep),
      '--t-cmd': lift(p.warn), '--t-flag': lift(p.blue), '--t-str': lift(p.green), '--t-num': lift(p.yellow),
      '--g1': g(p.blue, light ? 42 : 48), '--g2': g(p.magenta, light ? 34 : 40), '--g3': g(p.red, light ? 30 : 38), '--g4': g(p.warn, light ? 46 : 46),
    };
  },
  /* the accent marks focus, the picked theme, the pill dots and the hero mark; buttons stay ink */
  accent: (c, mix, mode, p) => ({ '--accent': c, '--focus': c, '--accent-ink': mode === 'light' ? '#ffffff' : (p ? p.app : '#0b0c0b') }),
  /* the panels span the window like the reference; boxed centres them */
  gutter: { own: 'full-width', css: 'html[data-tw-gutter="boxed"] :is(.bar-in,.post,.foot-in){max-width:1240px;margin-inline:auto}html[data-tw-gutter="boxed"] .bar-in,html[data-tw-gutter="boxed"] .foot-in{padding-inline:calc(var(--pad) + var(--gap))}' },
  glass: '.bar', /* the only box that floats over other content */
};
