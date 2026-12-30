# Changelog

## 2026-12-30

- Every Gimorra page now carries the new logo, the faceted green hexagon from the gimorra organization. `assets/gimorra-logo.png` is that file as it is published, 460px square, and replaces the blue tile on fourteen pages; the four Keycap pages load it too, so `gimorra-mark.svg` is gone.
- The square frames, rounded corners and icon shadows made for the blue tile are gone from the pages that had them. On Gimorra · Console · Copperplate the hover sheen is cut to the hexagon.
- The digit drawings on five pages (three Keycap, two Bezel) now draw the new logo facet by facet, light facets brightest, and stand upright.
- Add the Keycap theme on four pages: warm paper or graphite, cards cut out by an engraved seam, controls as raised keys, charts in sunken wells, one green accent, DM Sans with Geist Mono. The pages share one `:root` block and the same card, key, well and switch rules.
- Gimorra · Keycap landing page: a dense one-pager with a four-step ring, one flaw with its proof, a flow chart drawn from a table, wait-time bars and a roadmap.
- Gimorra · Console · Keycap dashboard: Overview, a scan that runs live, Findings with Confirm, Reject and Reopen, and a wire map of how a scan works. New scan opens on `N` and search on Ctrl K.
- Keycap · Coverage data page: seven layers as an isometric stack that filters the page, a tile map with callouts, an attack matrix, a slope chart, a Gantt and the shared `recordsTable`.
- Keycap deep dive blog template: a system picture whose parts open callouts, option cards, a parts table, a timed flow, a chart, a risks table and a contents rail.
- Three of the Keycap pages draw the Gimorra logo as a field of moving digits.
- The console, data and blog pages carry the tweak dock, each with its own adapter. All four are listed in the gallery index, README, `llms.txt` and `index.json`.

## 2026-12-29

- Add three pages in one new theme, Bezel: warm grey paper or graphite, panes cut by a hairline seam with a lit lip, small raised keys, tags pressed into their row, DM Sans with Geist Mono, and one green accent. They carry the Gimorra logo, tell one invented twelve-week story with matching totals, link to each other and share a stored scheme (`bezel-theme`), light first.
- Bezel · Layers (`data-bezel-layers.html`): a stack of six layers that filters the page, a replay flow, flaw classes, weekly severity columns, open flaws by age, a heat grid, fix times on a log scale, every service as a key, a run hour by hour, and the shared `recordsTable` as the log.
- Bezel brief (`blog-bezel-brief.html`): a dense article template with a swirl drawn in digits, a contents rail, figure panes, a four-step loop and code wells. Unlike the other blog templates, its story and numbers are invented, and `README.md` and `llms.txt` say so.
- Gimorra · Bezel · Slides (`slides-gimorra-bezel.html`): fourteen slides on the shared `deck()` engine, with notes, overview and print.
- Each has a tweak dock adapter and a thumbnail, and is listed in the gallery index, `llms.txt` and `index.json`.

## 2026-12-10

- Add Report · Findings data page: the Gimorra · Report theme — warm near-black or paper, Geist, 18px cards — carried onto a wide data page, with the report's five severity tokens standing in as the chart series. A quarter of a sample estate reads as a five-up summary with a share bar, then twelve chart forms: stacked weeks, a verdict donut, ranked classes, a severity-against-asset heat grid, a reported-against-proven butterfly, a diverging change-by-class chart, an open-backlog line against the window it owes, days-to-fix box plots on a square-root axis, per-severity window meters, a CVSS scatter, a coverage waffle and a sparkline per team, all scoped by a range switch. Every figure carries a screen-reader table of the same numbers; the records table is the shared `recordsTable`. Comes with its own tweak dock adapter and thumbnail.
- List it in the gallery index, `llms.txt` and `index.json`.
- Report · Findings carries the shared `recordsTable` verbatim, as every other data page does. Its first cut was a rewrite that had drifted from the common copy: no rows-per-page chooser, no per-option counts, numeric columns sorting smallest-first, and no keyboard in the filter menu at all — so a `listbox` was advertised that only a mouse could open.
- Its chart text roles are classes rather than inline `style=`, so the dock's size control reaches them; before, the 13px row labels stayed put while the 11px axis numerals grew past them. The summary card's spacing moved into its rule for the same reason, the nav's scheme button now drives the dock instead of writing `data-theme` behind its back, and `.sr` carries its own `display:block` so the hidden tables need no wrapper.
- One pass over the records fills every per-day series the page draws: the backlog and per-team sparklines were each scanning the whole set once per day, 486,000 predicate evaluations at the half-year range. The date formatter is built once instead of per call, and the labels it writes are stored with the record.

- Add `index.json`: the catalogue as JSON, one object per page with `id`, `name`, `kind`, `description`, `tags`, `schemes` (the page's default first), `swatches`, `path`, `url`, `thumb`, `bytes` and `tweakDock`, so a page can be picked from code without scraping `index.html`. `make-index.py` writes it from the `THEMES` array in `index.html`, which stays the one place a page is described; `python3 make-index.py --check` fails if the file is stale.
- The skip link now moves focus to the landmark instead of setting the hash. On the fourteen pages whose router listens for `hashchange`, clicking it had been navigating to a view that does not exist, so a keyboard user on Findings landed on the Dashboard, scrolled to the top, with the finding drawer closed — and focus never moved at all. It is now verified by clicking it on all 33 pages that carry one.
- The tweak dock's own palette (`TWEAK_PAGE.own`) carried the pre-fix colours on eight pages, so picking `surface: glass` while the page's own theme was selected put the failing contrast back. The palettes now match the tokens they mirror.
- The Workbench post's success green was corrected on its own page but not on the three others that ship the same palette line; all four now carry it.
- The Architecture canvas gains the `*-ink` token family its sibling Copperplate pages already use, so a hue used as text is deepened once rather than per selector. That closes the `.tag`, `.tok-*`, `.pc b` and legend labels that were still painting raw hues at 4.0–4.2:1, and its popover headings join the 11px floor.
- An `aria-hidden` had landed inside a CSS data URI on the Model data page, which broke the `background-image` it belonged to and took the page's grain layer with it.

- Every page passes 4.5:1 text contrast in both schemes, measured in the browser rather than from the source. The muted and dim text tokens step up in the Gimorra consoles (Activity, Schematic, Copperplate), the Gimorra report, Console · Activity, Surface · Isometric, Evals, Analysis workbench, Component tree, Model data, the Vigolium charts and text charts and the Workbench and Docs guide posts; the report's command, flag and operator colours and the Workbench post's success green move to the threshold; the Stage page's numbered pins take a deeper red; the Isometric page's waiting ink and the labels on its status fills carry the text instead of a 72% fade; and the Dashboard's step card runs its gradient towards the accent's dark end so white type sits on it at 4.5:1.
- Keyboard: every page but the decks opens with a skip link to its main content, in the page's own ink on its own ground. The decks start at the stage, so they have nothing to skip.
- Landmarks and headings: Console · Activity, Gimorra · Console · Activity and Surface · Isometric gained a `<main>`; the Schematic console gained an `h1` that follows its view. Card headers, pane titles, the New scan steps, audit-trail days and the findings contents move to the level their view actually sits at, so no page skips a heading level in any view.
- 208 decorative inline SVGs across fifteen pages are `aria-hidden`, so a screen reader reads the label beside an icon instead of the icon.
- Browser surfaces: the caret follows the accent on every page with an input, the Component tree, Surface · Isometric and both Vigolium chart pages theme text selection, the Component tree themes its scrollbars, and the Docs guide, Architecture, Schematic, Isometric and Coding agents tables take tabular numerals.
- Motion: the Gimorra console's logo drops its two animated halos, its mode pill its zero-offset glow, and the Copperplate console's waiting dot and callout dot stop pulsing. The Architecture canvas marks a key node with a steady ring instead of a 2.4s pulse and answers `prefers-reduced-motion`.
- Tweak dock: the chooser's caret is drawn as a chevron instead of two gradient wedges, its pressed segment is full-contrast type on an accent-tinted chip with an accent ring, its idle labels sit at 88% and its menu group labels at 11px.
- Type at the floor: the Copperplate pages' KPI deltas and card hints, the Vigolium charts' table headers, status pills and tooltip titles, the Architecture canvas's node badges and step numbers, the Workbench's dropdown caret and the Schematic console's panel footnotes all clear 11px. Body copy in the Gimorra report moves to 16px and balances its last line.
- The eyebrows above the band titles are gone from the Copperplate landing page and the Copperplate console, and the Panel feature post drops the icon tile above its headline: each heading carries its own section now.
- Panel feature: the dock drawn inside the phone mock showed the current mode twice. It now shows `dark light` with the live one lit, and its caption sits on a solid surface.
- Every page declares a favicon, so opening one no longer asks the server for a file that is not there: an inline four-square Artikit mark that follows the scheme, except on the Gimorra and Vigolium pages, which keep their product logo. Nothing new to copy alongside a page.
- `llms.txt` carried three stale sizes (the Copperplate console, the Vigolium triage dashboard and the Analysis workbench); all three now match the files. Thumbnails are regenerated from the current pages.
- Accuracy of the audit itself: twenty-one verified detector exceptions are recorded in `.impeccable/config.json` with the reason each one is not a defect — screen-reader-only data tables behind charts, meter tracks drawn in shade characters, figure mounts read as cards, a three-dot icon drawn with box-shadows, and the terminal and console worlds whose one-size monospace type and phosphor glow are the subject's own.

## 2026-12-09

- Every blog template carries the tweak dock (mode, theme, surface, font, size, corners, density, gutter, accent), each with its own adapter. The page's scheme switch and the dock's mode are one control, the scheme stays shared across the blogs (`artikit-blog-theme`) and follows the system until it is picked. A font from the dock replaces every sans face through `--tw-sans`, and rem sizes follow the size control through the root font size. The Workbench post takes mono fonts only.
- Terminal playbook: the meta row and the key bar shrink instead of overflowing at x-large and on phones.
- Add Docs guide blog template: a docs-site layout with a sidebar of `[ ]` pages, mono tabs and headings, a contents rail with scrollspy, ⌘K search, tabbed code with copy, a pager and Copy as Markdown. Its text is a guide to the tweak dock.
- Add Panel feature blog template: a feature story in rounded panels on white, with a split hero and a drawn window that steps through themes, dark statement panels, a theme menu, steps beside a live console and notes. Its text introduces the tweak dock.
- List both in the gallery index, README and llms.txt, and refresh the blog thumbnails.

## 2026-12-06

- Slide decks on phones: the control bar spans the bottom edge, raised above the tweaks chip so no button sits under it, with the counter on one line. The Vigolium · Charts deck shows icons only and the Workbench deck's bracket labels keep 11px and fit a 320px screen by giving up their gaps. The full screen button is left out where the browser cannot put a page in full screen (iPhone).
- The deck engine moves the control bar, the progress line and the notes back out of the stage when a slide is left unclosed, so they no longer end up scaled and hidden inside the last slide.
- Slide decks pass 4.5:1 text contrast on every slide in both schemes: the dim and muted text tokens step up in Console · Activity, Vigolium · Charts and Vigolium · Workbench, Copperplate's chart axis numbers use the label colour, the Charts deck's code and up/down colours get their own light-mode values, and the Workbench's light-mode series marks hold 3:1. Title headings balance their lines.

## 2026-12-05

- Add Gimorra · Console · Schematic dashboard: the Gimorra · Console sample in a behind-the-scenes film-rig look (near-black panels, spaced mono labels, one red-orange accent, dotted cream guides). Its Charts view is a board of fourteen chart types: stat tiles with sparklines, stacked columns, a verdict ring, a punch card, a spend treemap, a proven-versus-not butterfly, labelled spend lines, ranked bars, a severity-to-verdict flow, a waffle, a CVSS scatter, a heat grid, a radar, gauges and a jobs square wave. Pipeline draws each engagement's jobs as a node graph; Findings and Engagements keep the console's data with a proof inspector, triage and the parked decisions. Comes with its own tweak dock adapter and thumbnail.
- List it in the gallery index, README and llms.txt.

## 2026-12-04

- Add a Docs kind with Gimorra · Report: the soylent-source sample engagement written up as a final report in a documentation layout (fixed contents sidebar, search dialog, white cards, findings that open to tabbed replay commands, print to PDF), with its thumbnail.
- Gimorra · Report gets a sticky top nav (product links, GitHub, a scheme button, Open console), a previous/next pager, a site footer and the tweak dock with its own adapter. The dock owns the mode; the sidebar's scheme switch is gone.
- Gimorra · Report: the nav tabs, now with icons, switch between Overview, Engagements, Findings, Reports and CLI views inside the page, so the theme and tweak settings carry across. Each view has its own sidebar; the Findings view filters by engagement, severity and text.
- Gimorra · Report: views change with motion instead of a hard swap: the old view fades out, the new one rises in block by block, the active tab's pill slides to the new tab, the sidebar and findings table fade, and the scheme button crossfades. Reduced motion keeps the instant swap.
- List it in the gallery index, README and llms.txt.

## 2026-11-29

- Gimorra · Console · Copperplate follows the console's latest changes: Settings is now a panel the gear opens over any page, with Appearance and Gateway tabs. Appearance has a palette grid, accent, page surface (flat, dots, glow), card style (raised, outline, flat), font, corners, density and a reset. The Targets page gets a filter, and the logo gets a glass sheen on hover. Old `#settings` links open the panel.

## 2026-11-25

- Add Gimorra · Console · Activity dashboard: the Gimorra · Console sample data in the Console · Activity theme, with its own tweak dock adapter and thumbnail.
- List it in the gallery index, README and llms.txt.
- Add a Slides kind with four decks, one per theme: Vigolium · Charts, Console · Activity, Gimorra · Copperplate and Vigolium · Workbench. They share one deck engine (keys, overview, notes, full screen, #/n addresses, print) and each has its own tweak dock adapter and thumbnail.

## 2026-11-23

- Add Surface · Isometric data page: isometric server racks per target, agent and budget strips, finding tables.
- Add Console · Activity data page: model gateway console with spend, latency and usage charts and a request log.
- Add Status filter · Component tree canvas page: collapsible preview-card tree on a dot-grid canvas.
- Add tweak dock adapters for the two new data pages.
- Add thumbnails for the three new pages.
- List the new pages in the gallery index, README and llms.txt.
