#!/usr/bin/env python3
"""inject.py [<page.html> <adapter.js>]: put the tweaks block (adapter + shared module) right before </head>, replacing a previous one.
With no arguments it does this for every adapter in adapters/, into the page of the same name in ../pages/."""
import sys, json, re, os, glob
here = os.path.dirname(os.path.abspath(__file__))

def read(path):
    with open(path) as f:
        return f.read()

mod = read(os.path.join(here, 'module.html')).strip()
assert mod.count('__THEMES__') == 1
mod = mod.replace('__THEMES__', json.dumps(json.loads(read(os.path.join(here, 'themes.json'))), indent=1))  # JSON is a valid JS literal

def inject(page, adapter):
    block = '<!-- tweaks:start -->\n<script>\n' + read(adapter).strip() + '\n</script>\n' + mod + '\n<!-- tweaks:end -->\n'
    orig = read(page)
    s, n = re.subn(r'<!-- tweaks:start -->.*?<!-- tweaks:end -->\n', '', orig, flags=re.S)
    assert s.count('</head>') == 1, 'expected one </head> in ' + page
    out = s.replace('</head>', block + '</head>')
    if out == orig:
        print('unchanged', os.path.relpath(page))
        return
    with open(page, 'w') as f:
        f.write(out)
    print(('replaced' if n else 'inserted'), 'tweaks block in', os.path.relpath(page), '(%d bytes)' % len(block))

if len(sys.argv) == 3:
    inject(sys.argv[1], sys.argv[2])
else:
    for adapter in sorted(glob.glob(os.path.join(here, 'adapters', '*.js'))):
        inject(os.path.join(here, '..', 'pages', os.path.basename(adapter)[:-3] + '.html'), adapter)
