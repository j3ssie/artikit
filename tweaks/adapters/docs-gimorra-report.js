/* how this page's tokens line up with the shared tweak palettes */
window.TWEAK_PAGE = {
  key: 'gimorra-report',
  modes: ['light', 'dark'], /* the page ships its own palette for both */
  getMode: () => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  setMode: m => { document.documentElement.dataset.theme = m; try { localStorage.setItem('gr-theme', m); } catch (e) {} },
  sans: '--sans', mono: '--mono',
  chrome: { bg: 'var(--card)', fg: 'var(--ink)', dim: 'var(--soft)', line: 'var(--wash-2)', hover: 'var(--wash-2)', accent: 'var(--accent)' },
  accentOwn: { light: '#5a60fe', dark: '#959aff' },
  /* the page's own colours in palette order (app surf raised inset hover line line2 text text2 dim green red yellow blue magenta warn); used for glass */
  own: {
    light: 'f5f5f4 ffffff ffffff efefed e9e9e7 e4e4e2 d6d6d3 181d16 5d615b a3a5a1 2f8a3a c4321c a07400 5a60fe a6667a ca4c04',
    dark: '10120f 1a1c19 1f211e 0c0d0b 262825 252724 333531 ececea 9d9f9a 5f625d 78d670 f0694f d6ae3c 959aff d39aad f0894a',
  },
  map: (p, mix) => {
    const light = p.mode === 'light';
    return {
      '--bg': p.app, '--card': p.surf, '--ink': p.text, '--soft': p.text2, '--faint': mix(p.text2, 55, p.dim),
      '--wash': mix(p.text, light ? 5 : 6), '--wash-2': mix(p.text, light ? 8 : 10), '--line': mix(p.text, light ? 9 : 8),
      '--btn': p.text, '--btn-ink': p.solid,
      '--t-cmd': p.warn, '--t-op': p.magenta,
      '--sev-critical': p.red, '--sev-high': p.warn, '--sev-medium': p.yellow, '--sev-low': p.blue, '--sev-info': mix(p.text2, 70, p.dim),
    };
  },
  /* the accent marks focus, selection, the current section and the flags in code; buttons stay ink */
  accent: c => ({ '--accent': c, '--t-flag': c }),
  gutter: { own: 'boxed', css: '@media (min-width:1180px){html[data-tw-gutter="full-width"] main{width:auto;max-width:none;margin:0 calc(var(--edge) + 8px) 0 calc(var(--edge) + var(--side-w) + 32px)}}@media (max-width:1179px){html[data-tw-gutter="full-width"] main{width:auto}}' },
  glass: '.nav, .pop', /* boxes that float over other content */
};
