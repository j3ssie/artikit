# Changelog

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
