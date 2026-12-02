# Model walkthrough — how each number is produced

Workbook: `project-work/RSM332_HIMS_DCF_Model copy (1).xlsx`. Values and formulas for every cell are in
`reference/raw/xlsx_<Sheet>.tsv`. Numbers are in [key-numbers.md](key-numbers.md); this file explains the mechanics
and the stated reasoning, ordered by who owns each part.

Flow: Historical sheets → `Assumptions & Inputs` (ratios, 3 cases) + `Revenue Assumptions` (growth, 3 cases)
→ `Operating Model & Other` (dollar forecast, debt) → `DCF - FCFE` (FCFE, discounting, terminal value, price,
sensitivity) → `Comps` / `Comps Data` → `Football Field`.
Case switch: `DCF - FCFE`!D5 (1 Base, 2 Bull, 3 Bear) feeds `Assumptions & Inputs`!D3 and every `CHOOSE()`.
`NWC Assumptions` is a hidden template sheet and `DCF - FCFF` is an unused template cross-check.

## 1. Historical data — Lydia
Sheets: `Historical Income Statement` (rows 5–20), `Balance Sheet` (rows 6–53, balance check row 53 "Ok!"),
`Selected Other Financials` (D&A, CAPEX, PP&E, NWC). FY2021–FY2025, hard-coded from 10-Ks (source cited on the
revenue sheet: 2025 Form 10-K, SEC accession 0001773751-26-000022).

- HIMS's own income-statement lines are mapped onto the template's rows: Marketing → "SG&A", Technology &
  Development → "R&D", Operations & Support + G&A → "Other OpEx". When the report says "marketing at 39.2% of
  revenue" it is the template's SG&A row.
- NWC = inventories + prepaid & other current assets − accounts payable − accrued liabilities − deferred revenue.
  It is negative and growing more negative: customers pay up front (deferred revenue 127.2) and suppliers are paid
  later, so growth releases cash rather than absorbing it.
- Debt definition (`Operating Model & Other`!D24:H29): convertible notes + operating-lease liabilities + current and
  long-term earn-out liabilities. Earn-outs and leases are treated as debt.
- What the history shows, in one line each:
  - Revenue grew 8.6× in four years (271.9 → 2,347.6) but growth is decelerating (94% → 59%).
  - Gross margin peaked at 82.0% in 2023 and fell to 73.8% in 2025, then 61.6% in 9M 2026 (GLP-1 and international mix).
  - Marketing fell from ~51% to 39.2% of revenue: the operating leverage the bulls point to.
  - Operating income turned positive in 2024 (61.9) and 2025 (105.6), then negative again in 2026 (9M: −241.7).
  - 2024 net income (126.0) exceeds pre-tax income (71.7) because of a 54.3 income-tax benefit.
  - 2025 was a step-change in the balance sheet: debt 9.5 → 1,219.4, CAPEX 52.8 → 242.6, goodwill and intangibles up ~320.

## 2. Revenue forecast — Gareth
Sheet: `Revenue Assumptions`. Built by geography (US vs rest of world) because the two grow at very different rates.

- 2026: not a forecast of growth but a bridge to guidance. Full-year revenue = midpoint of company guidance
  (3,130–3,150 → 3,140). Q4 = 3,140 − 9M actual 2,251.7 = 888.3, inside the Q4 guide of 875–895 (check cell I95 = TRUE).
  Q4 is split US/RoW at the Q3 mix (73.8% US).
- 2027 onward, base: US 18% → 15% → 12% → 9%; RoW 40% → 30% → 20% → 15%. Hard-coded analyst judgement with stated
  anchors (cells C69:C74):
  - US 18% sits below Q3 2026 US growth of 21%.
  - RoW 40%: annualised Q3 RoW revenue (233.3 × 4 = 933) is already ~38% above the 2026 estimate (675.6).
  - Growth fades as the base gets bigger and as competition, pricing and treatment availability bite.
  - No future acquisitions are added. RoW growth includes assumed currency effects.
- Result: 5,779.4 in 2030 vs management's $6.5B target (11% below). Consolidated growth 33.8% → 10.7%.
- Bull/bear change only the growth rates (table in key-numbers.md) plus 2026 at guide high (3,146) / guide low (3,130).
- RoW grows 404% in 2026 (134.0 → 675.6). The files do not say how much is acquired vs organic; the report links
  international expansion to the Eucalyptus acquisition. Team to confirm the split before quoting it.
- Growth multiplier `DCF - FCFE`!D12 scales every year's growth rate; 0.7 is the "growth 30% lower" stress test.
- Lecture fit: revenue is the one growing line forecast directly; everything else is a ratio of it (L7 s41–42).
  Growth from the investment thesis and guidance is method 2 of "ways of estimating g" (L7 s23).

## 3. Operating model and FCFE — Alexander
Sheets: `Assumptions & Inputs` (ratios), `Operating Model & Other` (dollars, debt), `DCF - FCFE` rows 19–32.

Cost ratios (base case, `Assumptions & Inputs` rows 25–28, rationale note at O27):
- 2026 = actual 9M 2026 ratios (Q3 8-K).
- 2027 = average of 2025 and 2026 ("halfway recovery").
- 2028–2030 = 2025 ratios. Earlier years are not used because 2021–22 were a young company building scale.
- Exception: Other OpEx falls 1 percentage point a year from 2028 (D36 "annual cost efficiency gain") → 22.8%, 21.8%, 20.8%.
- Marketing therefore returns to 39.2% and stays there. This is the thesis expressed as a number: HIMS has to keep
  paying to hold its customers.
- Net effect: EBITDA margin −9.2% (2026) → 9.2% (2030), vs 6.8% in 2025.

Other ratios:
- Tax 21% flat (US statutory), applied to EBIT including loss years, so 2026–27 show a tax credit (−70.8, −25.2).
- D&A, CAPEX and NWC as % of revenue = rolling average of the prior five years (each forecast year is fed into the
  next year's average). CAPEX drifts up from 4.0% to 5.9% because 2025's 10.3% stays in the window; D&A is ~1.5–1.7%.
- NWC stays negative (−5% to −6% of revenue), so the change in NWC adds cash every year.

Debt and interest (`Operating Model & Other` rows 23–34):
- Debt/EBITDA glides in a straight line from 7.62× (2025) to a target of 1.0× in 2030 (`DCF - FCFE`!D10).
- Debt = EBITDA × that year's multiple. If EBITDA is negative (2026, 2027) debt is held flat at 1,219.4.
- Net borrowing = change in debt: 0, 0, −50.0, −187.4, −451.2. The company is modelled as repaying ~690 of debt.
- Interest = debt × rate. Base rate 3.06% (five-year average 0.06% + 3 points); bear +7 points; bull just the average.
  The low historical rate reflects convertible notes.

FCFE build (`DCF - FCFE`, matches L6 s20–23):
```
Revenue − COGS − operating expenses = EBIT;  EBITDA = EBIT + D&A
NOPAT = EBIT − taxes
Unlevered FCF (FCFF) = NOPAT + D&A − change in NWC − CAPEX
FCFE = Unlevered FCF − interest × (1 − tax) + net borrowing
```
FCFE is negative in four of five years. 2026–27: operating losses plus CAPEX. 2029–30: unlevered FCF is positive
(~110–120) but debt repayment (−187, −451) takes more than the business generates. Only 2028 is positive (+26.0).

## 4. Cost of equity and DCF valuation — Alis
Sheets: `WACC & Cost of Equity Build Up`, `DCF - FCFE` rows 33–69.

- Cost of equity = CAPM (L9 s7): 5.10% + 2.50 × 4.41% = 16.125%. Used because FCFE belongs to shareholders only, so it
  is discounted at the required return on equity, not WACC (L6 s39, s44; project guideline Step 3).
- Discounting: year-end convention, 2026 = period 1 … 2030 = period 5. Factor = 1/(1.16125)^t.
- Two terminal values, both equity values at end-2030, averaged 50/50:
  1. Gordon growth (L6 s25): terminal-year FCFE ÷ (r − g) with g = 2.5%. The terminal-year FCFE is normalised, not just
     2030 FCFE × 1.025: it is (NOPAT − ΔNWC − after-tax interest + g × target Debt/EBITDA × EBITDA) × (1 + g). That means
     (a) CAPEX is assumed equal to D&A in steady state, so both drop out, and (b) net borrowing is no longer a repayment
     but debt growing at g with EBITDA (debt stays at 1.0× EBITDA). TV 2,659.4 → PV 1,259.4.
  2. Exit multiple (L7 s28): 16.09× × EBITDA of 544.1 (2030 × 1.025) = 8,754.6 → PV 4,145.8. 16.09× is the peer median
     of market cap ÷ adj. EBITDA, an equity multiple, so the result is already an equity value.
- Equity value = PV of FCFE (−668.7) + average PV of TV (2,702.6) + cash and investments (712.2) = 2,746.1.
  Adding cash follows L6 s33/s36: FCFE values operating equity; non-operating cash and marketable securities are added.
- Price = 2,746.1 ÷ 234.398 = $11.72 vs $17.55 → −33.2%.

## 5. Comparables and sensitivity — Bryson
Sheets: `Comps Data` (raw inputs + sources), `Comps` (multiples, implied prices), `Football Field`,
`DCF - FCFE` rows 71–99.

Comps:
- Peers: LifeMD, Teladoc, Hinge Health, Omada Health, GoodRx, each with a one-line reason (`Comps`!N8:N12).
- Inputs: price at 17 Nov 2026 close (Yahoo Finance) × shares from each company's latest 10-Q / 8-K = market cap.
  EV = market cap + total debt + other claims − cash & investments. LTM = FY2025 + 9M 2026 − 9M 2025.
  GoodRx's data stops at 30 June 2026 (note at `Comps Data`!J16).
- Multiples: EV/Revenue and EV/EBITDA (enterprise multiples, capital-structure neutral) and Price/Sales (equity
  multiple, used instead of P/E because earnings are negative — L7 s10 says P/S is the one to use then).
- Statistics: min, 25th percentile, median, 75th percentile, max. Median and interquartile range are used because the
  peer set is small and Hinge Health is an outlier (L7 s12: medians because one outlier wrecks the mean).
- Implied price: EV multiple × HIMS LTM metric → EV → subtract debt and other claims, add cash → ÷ shares (the
  EV-to-equity bridge, L6 s34). P/S × LTM revenue ÷ shares directly.
- Reading: on revenue multiples HIMS looks roughly fairly priced (median implies $15.59 and $18.45 vs $17.55). On
  EV/EBITDA it trades at 21.72× vs 12.62× (72.2% premium; median implies $7.71). The market is paying a peer-like
  price for each dollar of sales but a large premium for each dollar of profit, i.e. it is assuming margins will
  expand. That is exactly the assumption the thesis disputes.
- Comps are the cross-check; the FCFE DCF sets the target (project guideline; L7 s7).
- The `Comps` sheet also supplies two model inputs: exit multiple (P17) and peer average debt/capital (O20, WACC only).

Sensitivity and scenarios:
- Two Excel data tables: cost of equity ±1pt × terminal growth ±1pt, and cost of equity × exit multiple ±2 turns.
  (Data tables: cached values only, they are not ordinary formulas.)
- Required stress tests (project guideline, Risks section): growth 30% lower, discount rate 30% higher, both.
- Scenario table re-runs the whole model under case 1/2/3.
- Football field puts comps ranges, DCF ranges and the 52-week range on one chart (L6 s32, L7 s13).
- Reading: every sensitivity and stress result is below the market price; only the full bull case is above it.

## Deck (10 slides) → model owner
PDF order of `project-work/HIMS — SELL Owning the Customer or Renting Demand (1).pdf`:
| # | Slide | Content | Closest model owner | Speaker |
|---|---|---|---|---|
| 1 | Recommendation | SELL, $11.72 vs $17.55, key statistics | all | Alexander |
| 2 | Industry Overview | tailwinds / headwinds | all | Gareth |
| 3 | Company Information | business model, time to $100M, revenue per subscriber | Lydia (history) | Lydia |
| 4 | Investment Thesis | +49% revenue, gross margin 82% → 74%, marketing 39.2%, 2030E margin 9.2% | Lydia / Alexander | Alexander |
| 5 | Forecast | $5.78B by 2030 vs $6.5B; growth and EBITDA margin by year | Gareth (+ Alexander for margin) | Gareth |
| 6 | Valuation | FCFE table, cost of equity, terminal value, equity value | Alexander / Alis | Alis |
| 7 | Comparable Valuation | 72.2% premium, football field | Bryson | Bryson |
| 8 | Scenario & Sensitivity | bear / base / bull, stress tests | Bryson | Bryson |
| 9 | Risks | upside and downside risks, what would change our mind | all | Lydia |
| 10 | Conclusion | restated recommendation | all | Bryson |
Speakers were agreed by the team (told to us by Bryson, 1 Dec 2026). The footer page numbers in the PDF
run 2, 4, 3, 6, 7, 8, 9, 10, 11, 12 (out of order, skipping 1 and 5).
