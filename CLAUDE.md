# RSM332 valuation project — HIMS SELL pitch prep

## What this is
Group 13's RSM332 (Capital Market Theory, Rotman, Fall 2026) valuation project on Hims & Hers Health (NYSE: HIMS).
Model, written report and slide deck are submitted. Remaining deliverable: a 7-minute Zoom pitch plus 7-minute Q&A
in the 30 Nov – 5 Dec 2026 window (slot: fill in). Any member can be asked about any part of the analysis.

This folder holds the preparation website (static, in `docs/`, intended for GitHub Pages) for the five members.

## The pitch in brief
SELL, target $11.72 vs $17.55 (17 Nov 2026 close), 33.2% downside. FCFE DCF, CAPM cost of equity 16.125%,
terminal value = average of Gordon growth (2.5%) and a 16.09× exit multiple; comps as a cross-check.
Thesis: HIMS acquires customers well but must keep paying to hold them (marketing held at 39.2% of revenue).

## Team and model ownership
| Member | Model part built | Slides presented | Q&A section tags |
|---|---|---|---|
| Lydia | Historical data | 3, 9 | history |
| Gareth | Revenue forecast | 2, 5 | revenue |
| Alexander | Operating model and FCFE forecast | 1, 4 | opmodel |
| Alis | Cost of equity and DCF valuation | 6 | coe, dcf |
| Bryson (user) | Comparables and sensitivity | 7, 8, 10 | comps, sens |
Everyone must be able to answer on every section. Full names are on the model cover page (which names are Lydia and
Alis: fill in); keep them out of this repo, which is meant to be public.

## Where things are
- `project-work/` — submitted model (.xlsx), written report (.pdf), slide deck (.pdf). Source of truth for numbers.
- `lectures/` — Lecture 1–10 slides. `project-resources/` — project guideline with rubrics, past sample reports.
- `reference/` — distilled notes for all of the above. Start at `reference/README.md`; do not re-read the PDFs or
  the workbook unless a reference file is missing something.
- Website spec: `reference/website-proposal.md`.
- `docs/` — the site: one page (`index.html`), plain HTML/CSS/vanilla JS, no build step, opens from `file://`.
  Pick a name, then five numbered steps in a sidebar: Understand, See it, Say it, Practise, Look up. State is in the
  URL hash (`#bryson/see`). Each step shows one thing at a time, chosen from a list beside it (list + detail).
  Section code is in `docs/assets/app.js`, styles in `app.css` (type, spacing and radius scales are stated at the top;
  keep to them), helpers in `site.js`, `charts.js`, `model.js`; content in `docs/data/*.js` as `window.X = …`.
- `docs/data/qa.js` is generated: edit `reference/qa-bank.md`, then run `node tools/build-qa.js`.
- `docs/data/sheets.js` is generated: workbook excerpts shown on member pages, built by `node tools/build-sheets.js`
  from `reference/raw/xlsx_*.tsv` (ranges, labels and highlights are in the `SPEC` at the top of that script).
- `docs/assets/model.js` is the JS port of `reference/model_replica.py`; `node tools/test-model.js` checks the six prices.
- Terms in `docs/data/glossary.js` (plus the aliases in each entry's 4th element) are auto-underlined in answers with a
  hover/tap definition; to explain a new word, add a glossary entry.
- The "My part" sections are visual-first for a stand-in with no course background: five-step pipeline strip, plain-English
  sentence, four shared basics, from-zero idea cards (`docs/data/ideas.js`, paraphrased from the lectures with slide
  refs), charts, step flow, tables. Charts are configs in `docs/data/members.js` rendered by `docs/assets/charts.js`
  (inline SVG, no library). Keep text short.
- Local preview: `.claude/launch.json` config `prep-site` (python http.server on `docs/`).

## Working rules for this project
- Numbers shown on the site must match `reference/key-numbers.md`; new what-if figures come from
  `reference/model_replica.py`, not from estimation.
- Site answers follow the rubric's format: conclusion first, one or two sentences of support, no hedging filler.
- Every explanation and Q&A answer gives a concrete reason with a number (from the model, the filings or a lecture
  slide), never a bare assertion; assume the reader has no finance background.
- Depth is conceptual, plain English. The members want to present and defend, not master the lectures.
- Do not publish lecture text, the guideline, sample reports or student numbers. Paraphrase and cite slide numbers.
- Anything marked OPEN in `reference/weak-points.md` section E is unknown; do not invent it (for example the source
  of beta 2.50).

## Status
- Reference set complete and verified against the workbook (replica matches $11.72 / $25.91 / $4.14 / $8.63 / $9.27 / $6.86).
- Website: built in `docs/` and checked in the browser at desktop and phone width (106 Q&A cards, calculator self-test passes).
- Design rules agreed with the user: one page; one primary thing per screen; show little at once (no always-on
  side panels, few tags, few boxes); big type; use the laptop width with list-and-detail rather than long scrolling.
  No talk-track, hand-off or team-rehearsal sections, no explanatory filler or footer.
- The team has not yet reviewed the weak-point defences (`docs/data/weakpoints.js`, shown as "proposed") or the open items.
- Published: public repo `leekycauldron/p-169caa8101` (remote `origin`, branch `main`), GitHub Pages from `/docs` at
  https://leekycauldron.github.io/p-169caa8101/ . Push to `main` to update the live site. Privacy option (a): noindex,
  unguessable name; take the repo down after the presentation. `.gitignore` excludes `lectures/`,
  `project-resources/`, `reference/raw/` and `project-work/`.
