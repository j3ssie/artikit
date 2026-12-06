/* how this page's tokens line up with the shared tweak palettes.
   The page ships a dark palette only, so every light theme comes from map(). The charts and the pipeline
   paint with the same tokens, so a theme reaches the charts and the wires too. */
window.TWEAK_PAGE = {
  key: 'gimorra-console-schematic',
  modes: ['dark'],
  getMode: () => 'dark',
  setMode: () => {},
  sans: '--sans', mono: '--mono', scale: { r: ['--r', '--r-sm'] },
  chrome: { bg: 'var(--node)', fg: 'var(--ink)', dim: 'var(--dim)', line: 'var(--line-2)', hover: 'var(--hover)', accent: 'var(--accent)' },
  accentOwn: { dark: '#f0643c' },
  /* the page's own colours in palette order (app surf raised inset hover line line2 text text2 dim green red yellow blue magenta warn); used for glass */
  own: { dark: '0a0a0a 121212 171717 0d0d0d 1e1e1e 222222 323232 ececec b0b0b0 6c6c6c 7cc47f e5544b c9b660 7f8fe0 c77db0 e0a040' },
  map: (p, mix) => ({
    '--bg': p.app, '--panel': p.surf, '--node': p.raised, '--inset': p.inset, '--hover': p.hover,
    '--line': p.line, '--line-2': p.line2, '--ink': p.text, '--ink-2': p.text2, '--mute': mix(p.text2, 70, p.dim), '--dim': p.dim,
    '--dots': p.line2,
    '--cream': mix(p.yellow, 55, p.text),
    /* wires and node dots follow the theme's hues; the severity ramp keeps the colours that were picked as a set */
    '--wy': p.yellow, '--wb': p.blue, '--wg': p.green, '--red': p.red, '--amber': p.warn,
  }),
  /* the accent is the thing in focus: proven findings, the busiest line, the output node and the ƒ marks */
  accent: c => ({ '--accent': c }),
  gutter: { own: 'full-width', css: 'html[data-tw-gutter="boxed"] :is(.top,.view){max-width:1680px;margin-inline:auto}' },
  glass: '.tip, .toast', /* only boxes that float over other content */
};
