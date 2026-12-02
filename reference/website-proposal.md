# Prep website — proposal and build spec

Status: built in `docs/` to this spec; not published, and not yet agreed by the team. Privacy option (a) chosen.

## Goal
Get five people ready for a 7-minute Zoom pitch and a 7-minute Q&A in which any member can be asked about any part.
Target depth is conceptual: explain each step in plain English, know the key numbers cold, and answer
"where did it come from, why is it reasonable, what if it changed" in two sentences. Not exam mastery.

What the rubric rewards, and therefore what the site trains:
- Unscripted, natural delivery inside 7 minutes (presentation skills 30%).
- Answers that state the conclusion first and support it in a sentence or two; brevity; honesty about limits.
- Every member defending parts they did not build (individual Q&A 15%); answers spread across members (group Q&A 15%).

## Audience and constraints
- Five users: Lydia, Gareth, Alexander, Alis, Bryson. Mostly on laptops, some phone use while commuting.
- Presentation window 30 Nov – 5 Dec 2026; exact slot unknown (open item). Build the smallest useful version first.
- GitHub Pages: static files only, no server. Free accounts need a public repo for Pages.

## Structure

### 1. Home
- The pitch in three sentences, the six headline numbers, the format (7 + 7, any member, conclusion first).
- "Pick your name" → goes to that member's page and remembers the choice (localStorage).
- Team readiness strip: for each member, how many Q&A cards they have marked confident (local to each browser only).

### 2. Member pages (one per person, same template)
| Block | Content | Source |
|---|---|---|
| Your part in one sentence | What you built and what it proves for the thesis | model-walkthrough.md §1–5 |
| Your slide(s) and time budget | Which slides, seconds available, what must land | model-walkthrough.md deck table (speaker split is an open item) |
| Talk track | 4–6 beats as short cues, not a script (rubric penalises reading) | to be drafted with each member |
| Hand-off line | The sentence that passes to the next speaker | to be drafted |
| How it works | Plain-English walk through your sheet, step by step | model-walkthrough.md |
| Concepts you need | 4–8 concept cards: one-line definition, why it matters here, lecture slide reference | lecture-map.md |
| Numbers to know cold | 8–12 numbers with tap-to-reveal | key-numbers.md |
| Questions on your part | Filtered Q&A cards for your section, weak points first | qa-bank.md, weak-points.md |
| Your cross-training set | Core questions from the other four sections | qa-bank.md |

Section tags per member: Lydia `history`; Gareth `revenue`; Alexander `opmodel`; Alis `coe`, `dcf`; Bryson `comps`, `sens`.
Everyone also gets `thesis`, `risks`, `concepts`.

### 3. Shared Q&A (the main page)
- All cards from qa-bank.md. Filter by section and level (core, follow-up, curveball); text search.
- Card front: the question. Back: the answer to say, a "More" line, and the reference.
- Drill mode: random card, 30-second countdown, reveal, self-mark (got it / shaky / missed). Shaky and missed cards
  come back sooner. Progress stored in localStorage per chosen name.
- "Not my part" toggle: only cards outside your own section. This is the mode that matters most for the individual
  Q&A mark.
- Team rehearsal mode for a Zoom call: 7-minute timer; each draw shows a question plus a randomly chosen member's
  name, weighted so everyone gets at least one and nobody gets their own section twice in a row.

### 4. Hard questions
- The 20 weak points from weak-points.md as cards: the fact, the agreed defence, the number that backs it.
- Marked "everyone gives the same answer". Open items show as a visible checklist until the team settles them.

### 5. Numbers
- One-page cheat sheet (headline, forecast table, cost of equity, terminal value bridge, comps, scenarios).
- Flash mode: label shown, number hidden.

### 6. What-if calculator
- JavaScript port of `reference/model_replica.py` (about 80 lines; it reproduces the workbook exactly).
- Sliders: beta, market risk premium, risk-free rate, terminal growth, exit multiple, terminal-value weighting,
  marketing % from 2028, efficiency gain, debt/EBITDA target, growth multiplier, case selector.
- Output: target price, upside/downside vs $17.55, FCFE by year, a line saying whether it is still a SELL.
- Purpose: graders will ask "how would your conclusion change if X were different". Playing with it builds the
  intuition faster than memorising a table. Include a test that the default state returns $11.72, $25.91 and $4.14.

### 7. Glossary
- About 30 terms (FCFE, FCFF, NOPAT, EBITDA, NWC, CAPM, beta, market risk premium, terminal value, Gordon growth,
  exit multiple, EV, LTM, football field, alpha, …), one line each plus "in our model this is …".

## Ideas beyond the original brief (recommended)
1. What-if calculator (section 6). Highest value for "what if" questions.
2. "Not my part" drill and team rehearsal mode (section 3). The brief asked for a shared Q&A view; the rubric makes
   cross-section drilling the thing most worth optimising.
3. A separate Hard questions page so the team aligns on one defence per weak point, including open items only the
   team can settle (source of beta, etc.).
4. Answer format enforced in the content: every answer leads with the conclusion and fits in roughly 15 seconds.
5. A 30-second and a 2-minute version of the whole pitch on Home, so anyone can cover for a teammate with connection
   problems on Zoom.

## Technical approach
- Plain HTML, CSS and vanilla JavaScript. No framework and no build step: fastest to ship, nothing to break on Pages.
- Folder `docs/` at the repo root, published with Pages "deploy from branch → /docs".
  ```
  docs/index.html            home
  docs/member.html?who=…     member page (one template, five data entries)
  docs/qa.html               shared Q&A + drill + rehearsal
  docs/hard.html             weak points and open items
  docs/numbers.html          cheat sheet + flash mode
  docs/whatif.html           calculator
  docs/glossary.html
  docs/assets/site.css, site.js, model.js
  docs/data/qa.js, members.js, numbers.js, concepts.js, weakpoints.js, glossary.js
  ```
- Content lives in `docs/data/*.js` as plain objects (`window.QA = [...]`) so it loads from `file://` as well as Pages
  and can be edited without touching layout. Generate `qa.js` from `reference/qa-bank.md` with a small script
  (the `### ID | section | level` / **Q** / **A** / **More** / **Ref** format is regular) so the markdown stays the source.
- State (chosen member, card marks) in localStorage. Nothing is sent anywhere; progress is per device.
- Mobile-first layout, large tap targets, light and dark themes, print stylesheet for the cheat sheet.
- Add `<meta name="robots" content="noindex">` to every page.

## Privacy and integrity (decide before publishing)
- A public Pages site exposes the team's weak points and rehearsed answers to anyone with the link, including other
  groups and graders. Options: (a) unguessable repo name + noindex and accept the risk; (b) leave weak-points content
  out of the published site and share it as a local file; (c) GitHub Pro/Team private Pages. Recommendation: (a) with
  first names only, and take the site down after the presentation.
- Never publish: student numbers, the lecture PDFs or their text, the sample reports, the project guideline PDF.
  The site paraphrases concepts and cites slide numbers only. `.gitignore` should exclude `lectures/`,
  `project-resources/` and `reference/raw/` unless the repo is private.
- Course AI policy: using AI to prepare is allowed; each member must still be able to explain every number, and AI
  use on graded deliverables is documented in the report appendix. The site is a study aid, not a deliverable.
  Answers on the site are drafts until the member who owns that section has checked them against the model.

## Build order
1. Data files generated from the reference markdown; shared Q&A page with filters and flip cards.
2. Member pages (template + five data entries) with numbers, concepts, section questions.
3. Hard questions page and Numbers page.
4. Drill mode, "not my part", rehearsal mode.
5. What-if calculator with self-test.
6. Glossary, polish, publish.
Steps 1–3 are a usable site on their own.

## Inputs still needed from the team
See weak-points.md section E. For the site specifically: the presentation slot,
which roster names Lydia and Alis correspond to (only if full names are shown; default is first names), and each
member's own talk-track beats.
