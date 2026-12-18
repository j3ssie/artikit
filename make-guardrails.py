#!/usr/bin/env python3
"""make-guardrails.py: write the design guardrails into every page and into llms.txt.

The list below is the one source. Each HTML file in pages/ and index.html gets it as a
comment right after the doctype, so a page copied on its own still carries it; llms.txt
gets it as its "Design guardrails" section. Running it again replaces what it wrote.

    python3 make-guardrails.py            # pages/*.html, index.html and llms.txt
    python3 make-guardrails.py --check    # exit 1 if any file is out of date
"""
import glob
import os
import re
import sys

INTRO = (
    "Artikit pages are starting points. When you build from one, keep its system and keep "
    "out the patterns below: they are the defaults that make a page look generated. Any one "
    "of them can be a fair choice on its own; several together make a page that could belong "
    "to any product. Where a sample page still shows one, do not carry it forward."
)

RULES = [
    ("Colour and effects", [
        "No purple, violet or indigo gradient fading into blue or pink, and no gradient text.",
        "No coloured glow around boxes or buttons, no glassmorphism (blur over a translucent panel), no glowing blobs or soft orbs in the background, no grain over a gradient.",
        "No cursor-following beams. No sections that fade or slide in as you scroll. No buttons that fade on hover: show a state change, not a dissolve.",
        "Every colour comes from a token in :root. No pure black or white literals, no framework stock swatch (Tailwind indigo-500, violet-600 and the like).",
    ]),
    ("Type", [
        "Not Inter, Geist or the system font as the only typeface, and never Inter at a heavy weight as the display face.",
        "One face per headline: no second font mixed in, no italic serif accent word, no Space Grotesk paired with Instrument Serif.",
        "No small uppercase, letter-spaced label above a heading (the eyebrow). Labels, table heads, tags and nav links use the body face, a step smaller, sentence case, untracked.",
        "A heading is one colour and one weight: no word or phrase picked out in the accent colour, in bold or on a highlight.",
        "Text sizes on a scale with clear steps, not sizes that are almost the same. One ink and two greys at most, not a different grey per element. Text at 4.5:1 contrast or better, in dark mode too.",
    ]),
    ("Layout", [
        "No centred hero of pill badge, headline, subheading and two buttons. No small pill or \"New\" badge above the headline. No giant hero taller than its screen.",
        "No row of three or four matching feature cards with an icon on top, no grid of identical cards or identical three-column bento boxes, no card inside a card, no row of big stat numbers.",
        "Not everything centred. Not the stock order of hero, three cards, logos, pricing, FAQ and footer.",
        "Dark mode is a decision the page makes, not an always-on template default.",
    ]),
    ("Components and icons", [
        "No untouched shadcn styling and colours, and not the stack of Next.js, Tailwind, shadcn and a purple gradient.",
        "Not Lucide as the only icon set at its defaults. No icon in a coloured square on every card. No emoji as icons, in the nav or in headings. No sparkle, lightning or brain icons.",
        "No pill-shaped buttons and pills everywhere, and not the same rounded corners on everything.",
        "No coloured card borders that mean nothing, no chips that do nothing, no decorative lines, dots or status dots.",
        "No drawn browser bar or window with traffic-light dots: show a real screenshot.",
    ]),
    ("Copy and content", [
        "No vague buzzwords: unlock the power of, supercharge, seamless, robust, empower, elevate, effortless, unleash, next-generation, world-class, best-in-class.",
        "No hero that says \"the AI-native platform for X\". Say what the product does, in its own nouns.",
        "No stock second action beside the main one (Learn more, Get started, Book a demo). Name what the button does: Install, Get an API key, Read the docs.",
        "No em dashes or en dashes in copy, no meta strings joined with middle dots, no arrows glued to link text, no \"not X, Y\" cadence more than once a page.",
        "No placeholder claims such as \"Trusted by 10,000+ teams\", and no invented metrics, testimonials or logo walls.",
        "Keep copy on cards and navigation short: one idea per screen, about 80 words in a 900px window.",
        "Show original photos or real product screenshots, and give every page an image for link previews (og:image).",
    ]),
    ("Spacing", [
        "Every padding, margin and gap comes from one spacing scale (4px steps). No one-off values.",
    ]),
    ("Motion and access", [
        "Animate transform and opacity only: never width, height, top or left, and never transition: all. Every animation has a prefers-reduced-motion fallback, and the content is visible with scripting off.",
        "Every control has a :focus-visible ring that appears instantly.",
    ]),
]

HEAD = "Artikit design guardrails"
ROOT = os.path.dirname(os.path.abspath(__file__))


def html_block():
    lines = [f"<!-- {HEAD}", "", INTRO, ""]
    for title, items in RULES:
        lines.append(title)
        lines += [f"- {item}" for item in items]
        lines.append("")
    lines.append("Kept in make-guardrails.py; run it again after changing the list. -->")
    block = "\n".join(lines)
    if "--" in block[4:-3]:
        raise SystemExit("make-guardrails: a rule contains '--', which an HTML comment cannot hold")
    return block


def llms_section():
    lines = ["## Design guardrails", "", INTRO + " Every page carries this list as an HTML comment right after its doctype.", ""]
    for title, items in RULES:
        lines.append(f"{title}:")
        lines.append("")
        lines += [f"- {item}" for item in items]
        lines.append("")
    return "\n".join(lines)


HTML_BLOCK = html_block() + "\n"
HTML_RE = re.compile(r"<!-- " + re.escape(HEAD) + r".*?-->\n?", re.S)
DOCTYPE_RE = re.compile(r"\A(\ufeff?<!doctype html[^>]*>\n?)", re.I)


LLMS_RE = re.compile(r"^## Design guardrails\n.*?(?=^## |\Z)", re.M | re.S)


def with_html(src):
    block = HTML_BLOCK
    out, n = HTML_RE.subn(lambda m: block, src, count=1)
    if n:
        return out
    m = DOCTYPE_RE.match(src)
    if not m:
        raise ValueError("no doctype on the first line")
    return m.group(1) + block + src[m.end():]


def with_llms(src):
    section = llms_section()
    out, n = LLMS_RE.subn(lambda m: section + "\n", src, count=1)
    if n:
        return out
    first = src.find("\n## ")
    if first < 0:
        raise ValueError("llms.txt has no ## section to go before")
    return src[:first + 1] + section + "\n" + src[first + 1:]


def main():
    check = "--check" in sys.argv[1:]
    targets = sorted(glob.glob(os.path.join(ROOT, "pages", "*.html"))) + [os.path.join(ROOT, "index.html")]
    jobs = [(p, with_html) for p in targets] + [(os.path.join(ROOT, "llms.txt"), with_llms)]
    stale = []
    for path, fn in jobs:
        with open(path, encoding="utf-8", newline="") as f:
            src = f.read()
        out = fn(src)
        if out != src:
            stale.append(os.path.relpath(path, ROOT))
            if not check:
                with open(path, "w", encoding="utf-8", newline="") as f:
                    f.write(out)
    verb = "out of date" if check else "updated"
    print(f"make-guardrails: {len(stale)} of {len(jobs)} files {verb}")
    for p in stale:
        print("  " + p)
    if check and stale:
        sys.exit(1)


if __name__ == "__main__":
    main()
