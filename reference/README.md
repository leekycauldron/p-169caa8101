# Reference index

Distilled from every file in `lectures/`, `project-work/` and `project-resources/` so later sessions do not need to
re-open the PDFs or the workbook. Read only the file the task needs.

| File | Use it for |
|---|---|
| [key-numbers.md](key-numbers.md) | Every figure in the pitch with its workbook cell; forecast table; comps table; what-if results |
| [model-walkthrough.md](model-walkthrough.md) | How each sheet works and why, ordered by member; deck slide → owner map |
| [lecture-map.md](lecture-map.md) | Which lecture slides matter, per concept, and where each appears in our work; project rules and rubric |
| [qa-bank.md](qa-bank.md) | 106 Q&A cards in a parseable format, tagged by section and level |
| [weak-points.md](weak-points.md) | 20 likely attacks with proposed defences and numbers; open items only the team can settle |
| [website-proposal.md](website-proposal.md) | Site structure, features, tech approach, privacy decisions, build order |
| `model_replica.py` | Python replica of the FCFE model; reproduces all six published prices; run for new what-ifs |
| `slides.py` | Print lecture slides compactly: `python slides.py raw/Lecture7_2026.txt 9 13` |
| `raw/*.txt` | Full text of every PDF (form feed = page break; UTF-8) |
| `raw/xlsx_<Sheet>.tsv` | Every workbook cell: `cell <tab> cached value <tab> formula` |

Notes
- Run the scripts from inside `reference/` with `PYTHONIOENCODING=utf-8` on Windows.
- `raw/RSM332 Valuation Project Sample Reports.txt` is 857 KB of past-year reports: grep it, do not read it whole.
- If the workbook, report or deck is replaced, re-run the extraction (pdftotext `-enc UTF-8 -layout`; openpyxl dump)
  and re-check the constants at the top of `model_replica.py`.
- Sheets with no content dump (`Assumptions & Support >>>`, `Valuation >>>`, `Historical Data >>>`) are divider tabs.
  `NWC Assumptions` (hidden) and `DCF - FCFF` are unused template sheets.
