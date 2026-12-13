/* how this page's tokens line up with the shared tweak palettes */
window.TWEAK_PAGE = (() => {
  /* the page's own colours in palette order (app surf raised inset hover line line2 text text2 dim green red yellow blue magenta warn) */
  const own = {
    light: 'f5f5f4 ffffff ffffff efefed e9e9e7 e4e4e2 d6d6d3 181d16 515550 8d8f8a 2f8a3a c4321c a07400 5157fd 9d5a6f c04704',
    dark: '10120f 1a1c19 1f211e 0c0d0b 262825 252724 333531 ececea aeafad 60615f 78d670 f0694f d6ae3c 959aff d39aad f0894a',
  };
  return {
    key: 'report-findings',
    modes: ['dark', 'light'], /* the page ships both, on data-theme */
    getMode: () => document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
    setMode: m => {
      document.documentElement.setAttribute('data-theme', m);
      try { localStorage.setItem('artikit-report-scheme', m); } catch (e) {}
    },
    sans: '--sans', mono: '--mono',
    chrome: { bg: 'var(--card)', fg: 'var(--ink)', dim: 'var(--soft)', line: 'var(--wash-2)', hover: 'var(--wash-2)', accent: 'var(--accent)' },
    accentOwn: { light: '#5157fd', dark: '#959aff' },
    own,
    /* `own` holds the page's :root composited over its own background, because map() runs on it
       whenever the page's own theme is picked with glass on. text2 is --soft and dim is the input
       --faint is mixed from, not --faint itself.
       the severities are the page's series: they carry the summary, every chart and the records table,
       so a theme's five hues take their places in the same order the report ranks them */
    map: (p, mix) => {
      const light = p.mode === 'light';
      return {
        '--bg': p.app, '--card': p.surf, '--ink': p.text,
        '--soft': p.text2, '--faint': mix(p.text2, 55, p.dim),
        '--wash': mix(p.text, light ? 5 : 6), '--wash-2': mix(p.text, light ? 8 : 10),
        '--line': mix(p.text, light ? 9 : 8), '--grid-line': mix(p.text, light ? 11 : 11),
        '--btn': p.text, '--btn-ink': p.solid,
        '--sev-critical': p.red, '--sev-high': p.warn, '--sev-medium': p.yellow,
        '--sev-low': p.blue, '--sev-info': mix(p.text2, 62, p.dim),
      };
    },
    /* the accent marks focus, selection, the records meter and the confirmed tag; severity keeps its own hues */
    accent: c => ({ '--accent': c }),
    gutter: { own: 'full-width', css: 'html[data-tw-gutter="boxed"]{--wrap:1080px}' },
    glass: '.rt-menu', /* only the chooser floats over other content */
  };
})();
