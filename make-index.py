#!/usr/bin/env python3
"""Write index.json from the THEMES array in index.html.

index.html is the catalogue's source of truth; this adds what a program needs and
cannot read from the page: the file's real size, its preview, the colour schemes it
ships and whether it carries a tweak dock.

    python3 make-index.py            # write index.json and public/index.json
    python3 make-index.py --check    # exit 1 if index.json is out of date
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SITE = "https://artikit.vigolium.com"

# one THEMES entry per line: {file:'…',name:'…',kind:'…',desc:'…',tags:[…],sw:[…]}
ENTRY = re.compile(
    r"\{file:'(?P<file>[^']+)',"
    r"name:'(?P<name>[^']+)',"
    r"kind:'(?P<kind>[^']+)',"
    r"desc:'(?P<desc>(?:[^'\\]|\\.)*)',"
    r"tags:\[(?P<tags>[^\]]*)\],"
    r"sw:\[(?P<sw>[^\]]*)\]\}"
)
QUOTED = re.compile(r"'((?:[^'\\]|\\.)*)'")


def unescape(s):
    return s.replace("\\'", "'").replace("\\\\", "\\")


def schemes(tags):
    """The colour schemes a page ships, read from the tag that names them.

    The tags say it four ways. 'dark + light' names both and the default first.
    'dark first' also ships both, defaulting to the one it names. 'dark only'
    ships one. A bare or adjectival mention ('dark', 'warm dark') is read as one,
    because it describes the palette rather than a second scheme.

    Returns the schemes in order, the first being the page's default.
    """
    for t in tags:
        low = t.lower()
        has_dark, has_light = "dark" in low, "light" in low
        if has_dark and has_light:
            return ["dark", "light"] if low.index("dark") < low.index("light") else ["light", "dark"]
        if has_dark:
            return ["dark", "light"] if "first" in low else ["dark"]
        if has_light:
            return ["light", "dark"] if "first" in low else ["light"]
    return []


def build():
    html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    block = re.search(r"const THEMES=\[(.*?)\n\];", html, re.S)
    if not block:
        sys.exit("make-index: could not find the THEMES array in index.html")

    pages, kinds = [], []
    for m in ENTRY.finditer(block.group(1)):
        name = m.group("file")
        path = "pages/" + name
        full = os.path.join(ROOT, path)
        if not os.path.exists(full):
            sys.exit("make-index: %s is listed in index.html but missing" % path)
        tags = [unescape(t) for t in QUOTED.findall(m.group("tags"))]
        thumb = "thumbs/" + name[:-5] + ".png"
        adapter = "tweaks/adapters/" + name[:-5] + ".js"
        kind = m.group("kind")
        if kind not in kinds:
            kinds.append(kind)
        pages.append({
            "id": name[:-5],
            "name": unescape(m.group("name")),
            "kind": kind,
            "description": unescape(m.group("desc")),
            "tags": tags,
            "schemes": schemes(tags),
            "swatches": [unescape(c) for c in QUOTED.findall(m.group("sw"))],
            "path": path,
            "url": SITE + "/" + path,
            "thumb": thumb if os.path.exists(os.path.join(ROOT, thumb)) else None,
            "bytes": os.path.getsize(full),
            "tweakDock": os.path.exists(os.path.join(ROOT, adapter)),
        })

    expected = len(re.findall(r"\n \{file:'", block.group(1)))
    if len(pages) != expected:
        sys.exit("make-index: parsed %d of %d THEMES entries" % (len(pages), expected))

    return {
        "name": "Artikit",
        "description": "Standalone HTML sample pages to use as starting points for new UI. "
                       "Each page is one self-contained file with its CSS and JavaScript inline "
                       "and sample data only.",
        "url": SITE,
        "count": len(pages),
        "kinds": kinds,
        "pages": pages,
    }


def main():
    data = build()
    text = json.dumps(data, indent=2, ensure_ascii=False) + "\n"
    out = os.path.join(ROOT, "index.json")

    if "--check" in sys.argv:
        current = open(out, encoding="utf-8").read() if os.path.exists(out) else ""
        if current != text:
            sys.exit("index.json is out of date: run python3 make-index.py")
        print("index.json is up to date (%d pages)" % data["count"])
        return

    open(out, "w", encoding="utf-8").write(text)
    pub = os.path.join(ROOT, "public", "index.json")
    if os.path.isdir(os.path.dirname(pub)):
        open(pub, "w", encoding="utf-8").write(text)
    print("wrote index.json and public/index.json (%d pages, %d kinds)"
          % (data["count"], len(data["kinds"])))


if __name__ == "__main__":
    main()
