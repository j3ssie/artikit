# Artikit

Standalone HTML sample pages to use as starting points for new UI: landing pages, dashboards, data pages, canvas pages, blog templates, docs pages, slide decks and a terminal design system. Each page is one self-contained file with its CSS and JavaScript inline and sample data only. There is no build step and nothing to install.

Live at [artikit.vigolium.com](https://artikit.vigolium.com).

## Pages

Every page is in [`pages/`](pages/). The file name starts with the kind of page.

| Kind | Prefix | Pages |
| --- | --- | --- |
| Landing | `landing-page-` | Gimorra · Copperplate, Gimorra · Keycap, Gimorra · Verdicts, Gimorra · Stage, Coding agents |
| Dashboard | `dashboard-` | Gimorra · Console, Gimorra · Console · Copperplate, Gimorra · Console · Activity, Gimorra · Console · Schematic, Gimorra · Console · Keycap, Vigolium · Workbench, Vigolium · Triage, Delivery analytics |
| Data | `data-` | Observability, Model Data, Prompt analytics, Evals, Analysis workbench, Vigolium · Charts, Vigolium · Text charts, Copperplate · Runs, Surface · Isometric, Console · Activity, Keycap · Coverage, Bezel · Layers |
| Canvas | `canvas-` | Gimorra · Architecture, Vigolium · Scan lifecycle, Gimorra · Workflows, Status filter · Component tree |
| Blog | `blog-` | Release post, Research note, Terminal playbook, Workbench post, Docs guide, Panel feature, Keycap deep dive, Bezel brief |
| Docs | `docs-` | Gimorra · Report |
| Slides | `slides-` | Vigolium · Charts · Slides, Console · Activity · Slides, Gimorra · Copperplate · Slides, Gimorra · Bezel · Slides, Vigolium · Workbench · Slides |
| Terminal | `terminal-` | Terminal Design System, Terminal Design System · Field Notes |

[`llms.txt`](llms.txt) has the full list with a description, size and preview image for each page.
[`index.json`](index.json) is the same catalogue as JSON, for picking a page from a program.

## Use a page

Open `index.html` in a browser to browse the catalogue, or open any file in `pages/` directly. No server is needed.

To reuse a page, copy its HTML file and adapt it. Colours, fonts and radii are CSS custom properties declared in `:root` near the top of the page's `<style>` block.

To write a document with a blog template, replace what is inside `<article class="post">`. An HTML comment above the page's `<style>` lists the blocks and their class names.

Every page opens with a second comment, right after the doctype: the design guardrails, a list of patterns that make a page look generated (purple gradients, glass panels, eyebrow labels, accent-coloured headline words, centred pill-badge heroes, stock copy, em dashes and so on). Keep them out of what you build from a page. The same list is the Design guardrails section of [`llms.txt`](llms.txt). It is kept in `make-guardrails.py`: change the list there and run `python3 make-guardrails.py` to rewrite it everywhere.

Things a copied page still depends on:

- Most pages load web fonts from Google Fonts and fall back to system fonts without them.
- The Gimorra and Vigolium pages load a logo from `../assets/`. Copy the logo too, or replace it. The Keycap pages carry the Gimorra mark inline and load only their tab icon from there.
- The Gimorra · Architecture canvas page loads React, React Flow, htm and marked from esm.sh, so it needs a network connection. The other canvas pages have no dependencies.
- The two terminal pages are bundled apps of about 2.3 MB each. Open them in a browser instead of reading the source.

All names, numbers and install commands in the pages are invented sample content. The blog templates, apart from Bezel brief, are the exception: their text describes the templates themselves and their numbers were measured. The Workbench post explains the text charts page, and its figures plot that page's sample data.

## Layout

```
index.html          the chooser: grid and list views, filter by kind
llms.txt            the same catalogue as plain text, for agents
index.json          the same catalogue as JSON, written by make-index.py
pages/              the sample pages, one HTML file each
assets/             logos used by the Gimorra and Vigolium pages
thumbs/             720×450 preview per page, plus make-thumbs.mjs
tweaks/             shared tweak dock and one adapter per page, plus inject.py
public/             the copy that gets deployed
make-index.py       writes index.json from the THEMES array in index.html
make-guardrails.py  writes the design guardrails into every page and llms.txt
wrangler.jsonc      Cloudflare Worker config
```

## Add a page

1. Put the file in `pages/`, named with one of the prefixes above.
2. Add an entry to the `THEMES` array in `index.html` and a line to `llms.txt`.
   `THEMES` is what `index.json` is built from, so a new page needs nothing else there.
3. Capture its preview. This needs Playwright and a local Chrome:

   ```sh
   node thumbs/make-thumbs.mjs data-evals.html            # dark scheme
   node thumbs/make-thumbs.mjs data-evals.html@light      # light scheme
   ```

4. Run `python3 make-guardrails.py` to give the page the guardrails comment, then `python3 make-index.py` to rewrite `index.json`.
5. Copy everything to `public/` (see Deploy).

## Tweak dock

The data pages, the slide decks, the Gimorra · Console · Copperplate, · Activity, · Schematic and · Keycap dashboards, the Gimorra · Report docs page and the blog templates carry a floating tweak dock with the same controls as the terminal design system's config bar, plus a gutter switch between a boxed and a full-width layout. It is built from `tweaks/module.html`, the token sets in `tweaks/themes.json` and one adapter per page in `tweaks/adapters/`. After editing any of those, inject the block again:

```sh
python3 tweaks/inject.py                                                        # every page that has an adapter
python3 tweaks/inject.py pages/data-evals.html tweaks/adapters/data-evals.js    # one page
```

The script replaces the previous block, so it is safe to run more than once.

Each theme in `themes.json` is seventeen colours: the sixteen palette roles, then the primary the theme is known by. The primary is the theme's accent until the accent control picks another. An adapter's `map(p, mix)` turns a palette into the page's tokens and `accent(c, mix, mode, p, tokens)` does the same for an accent colour; `p` and `tokens` are that palette and what `map` returned for it, or `null` while the page's own colours are in force. Its `gutter` gives the layout the page ships (`own`) and the CSS for the other one. An optional `density` lists the page's own density levels in menu order; the Copperplate console uses it to add `tight` below `compact`.

## Slide decks

The `slides-` pages are 1280×720 decks scaled to the window, one per source theme, each telling the story of its source page's sample data. They share `deck(stage, options)`, the same function and `.slot`/`.slide` layout rules in each page's script and CSS: change it in one deck and copy it to the others. Arrow keys, Space and Page Up/Down turn slides; `G` opens the overview, `N` the speaker notes (`<aside class="notes">` in each slide), `F` full screen; `#/3` opens the third slide; printing gives one slide a page. Each deck has its own tweak dock adapter.

## Records table

Every data page has one table with a search box, a row of switches, choosers, sortable columns and pages. It is drawn by `recordsTable(root, options)`, which is the same function in each page's script: change it in one page and copy it to the others. It writes markup with `rt-*` classes only, so each page styles it in its own CSS and can lend it controls it already has through `options.cls`.

## Deploy

The site is a Cloudflare Worker that serves `public/` as static assets. `public/` is a plain copy of the working files, so refresh it before deploying:

```sh
cp index.html llms.txt index.json public/
cp pages/*.html public/pages/
cp assets/* public/assets/
cp thumbs/*.png public/thumbs/
npx wrangler deploy
```

## Author

Crafted by [@j3ssie](https://github.com/j3ssie). Gimorra and Vigolium are the author's own products.
